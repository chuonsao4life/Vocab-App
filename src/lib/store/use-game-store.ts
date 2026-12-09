import { create } from "zustand";
import { persist } from "zustand/middleware";
import { soundFX } from "@/lib/audio";

export interface CardItem {
  id: string;
  deckId: string;
  word: string;
  phoneticIpa: string;
  meaning: string;
  partOfSpeech?: string;
  cefrLevel?: string;
  exampleEn?: string;
  exampleVi?: string;
  imageUrl?: string;
  srsLevel: number;
  lastReviewedAt?: string;
  nextReviewDate: string;
}

export type GameMode =
  | "flashcard"
  | "quiz"
  | "matching"
  | "typing"
  | "listening"
  | "mixed"
  | "crossword";

interface GameSessionState {
  mode: GameMode;
  questions: CardItem[];
  currentIndex: number;
  correctCount: number;
  wrongCount: number;
  combo: number;
  maxCombo: number;
  sessionCoins: number;
  isFinished: boolean;
  lives: number; // Dành cho Game Nối từ (Khởi đầu 5 lives)
  timeRemaining: number; // Đếm ngược 30s cho Quiz / Matching
  hintsUsed: number;
  srsLevelChanges: Record<string, { from: number; to: number }>;
  wrongCards: CardItem[];
}

interface UserEconomyState {
  coins: number;
  diamonds: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  dailyReviewedCount: number;
  dailyGoal: number;
  equippedTheme: "default" | "cyberpunk" | "paper" | "midnight";
  ownedThemes: string[];
  soundEnabled: boolean;
  equippedSound: string;
  equippedMeme: string;
  session: GameSessionState | null;

  // Actions
  setSoundEnabled: (enabled: boolean) => void;
  equipTheme: (theme: "default" | "cyberpunk" | "paper" | "midnight") => void;
  buyTheme: (themeId: string, costCoins: number) => boolean;
  startSession: (mode: GameMode, cards: CardItem[]) => void;
  answerQuestion: (isCorrect: boolean, manualSrsLevel?: number) => void;
  useHint: () => number;
  tickTimer: () => void;
  loseLife: () => void;
  finishSession: () => void;
  addCoins: (amount: number) => void;
  recordDailyActivity: () => void;
  incrementDailyReviewed: (count?: number) => void;
}

// Bảng tính Coin cơ bản cho từng chế độ game
const BASE_GAME_REWARDS: Record<GameMode, number> = {
  flashcard: 5,
  quiz: 10,
  matching: 10,
  typing: 10,
  listening: 15,
  mixed: 20,
  crossword: 30,
};

// Mảng bậc thưởng trừ coin khi dùng gợi ý: [10, 8, 6, 3]
const HINT_REWARD_TIERS = [10, 8, 6, 3];

export const useGameStore = create<UserEconomyState>()(
  persist(
    (set, get) => ({
      coins: 240,
      diamonds: 50,
      currentStreak: 5,
      longestStreak: 12,
      lastActiveDate: new Date().toISOString().split("T")[0],
      dailyReviewedCount: 10,
      dailyGoal: 20,
      equippedTheme: "default",
      ownedThemes: ["default"],
      soundEnabled: true,
      equippedSound: "default",
      equippedMeme: "cat_confused",
      session: null,

      setSoundEnabled: (enabled) => {
        soundFX.soundEnabled = enabled;
        set({ soundEnabled: enabled });
      },

      equipTheme: (theme) => {
        if (typeof document !== "undefined") {
          document.documentElement.setAttribute("data-theme", theme);
        }
        set({ equippedTheme: theme });
      },

      buyTheme: (themeId, costCoins) => {
        const { coins, ownedThemes } = get();
        if (coins < costCoins || ownedThemes.includes(themeId)) return false;
        set({
          coins: coins - costCoins,
          ownedThemes: [...ownedThemes, themeId],
        });
        return true;
      },

      startSession: (mode, cards) => {
        set({
          session: {
            mode,
            questions: cards,
            currentIndex: 0,
            correctCount: 0,
            wrongCount: 0,
            combo: 0,
            maxCombo: 0,
            sessionCoins: 0,
            isFinished: false,
            lives: 5,
            timeRemaining: 30,
            hintsUsed: 0,
            srsLevelChanges: {},
            wrongCards: [],
          },
        });
      },

      answerQuestion: (isCorrect, manualSrsLevel) => {
        const state = get();
        const session = state.session;
        if (!session || session.isFinished) return;

        const currentCard = session.questions[session.currentIndex];
        const nextIndex = session.currentIndex + 1;
        const isLastQuestion = nextIndex >= session.questions.length;

        // Tính cấp độ SRS chuyển tiếp: Đúng min(5, L+1), Sai max(0, L-1)
        const oldLevel = currentCard.srsLevel;
        let newLevel = manualSrsLevel !== undefined
          ? manualSrsLevel
          : isCorrect
          ? Math.min(5, oldLevel + 1)
          : Math.max(0, oldLevel - 1);

        const newSrsLevelChanges = {
          ...session.srsLevelChanges,
          [currentCard.id]: { from: oldLevel, to: newLevel },
        };

        if (isCorrect) {
          const newCombo = session.combo + 1;
          const maxCombo = Math.max(session.maxCombo, newCombo);

          // Tính Streak bonus chuẩn REA: >=10 -> +8, >=5 -> +5, >=3 -> +2
          let streakBonus = 0;
          if (newCombo >= 10) streakBonus = 8;
          else if (newCombo >= 5) streakBonus = 5;
          else if (newCombo >= 3) streakBonus = 2;

          let baseCoins = BASE_GAME_REWARDS[session.mode];
          if (session.hintsUsed > 0 && (session.mode === "typing" || session.mode === "listening")) {
            baseCoins = HINT_REWARD_TIERS[Math.min(session.hintsUsed, HINT_REWARD_TIERS.length - 1)];
          }

          const earnedCoins = baseCoins + streakBonus;
          const totalSessionCoins = Math.min(session.sessionCoins + earnedCoins, 5000);

          // Phát âm thanh
          if (session.mode === "quiz") {
            soundFX.playGoal();
          } else if (newCombo >= 3) {
            soundFX.playCombo(newCombo);
          } else {
            soundFX.playCorrect();
          }

          set({
            session: {
              ...session,
              currentIndex: nextIndex,
              correctCount: session.correctCount + 1,
              combo: newCombo,
              maxCombo,
              sessionCoins: totalSessionCoins,
              isFinished: isLastQuestion,
              hintsUsed: 0,
              timeRemaining: 30,
              srsLevelChanges: newSrsLevelChanges,
              wrongCards: session.wrongCards || [],
            },
          });
        } else {
          // Trả lời Sai
          soundFX.playWrong();
          const isAlreadyInWrong = (session.wrongCards || []).some((c) => c.id === currentCard.id);
          const updatedWrongCards = isAlreadyInWrong
            ? session.wrongCards || []
            : [...(session.wrongCards || []), currentCard];

          set({
            session: {
              ...session,
              currentIndex: nextIndex,
              wrongCount: session.wrongCount + 1,
              combo: 0,
              isFinished: isLastQuestion,
              hintsUsed: 0,
              timeRemaining: 30,
              srsLevelChanges: newSrsLevelChanges,
              wrongCards: updatedWrongCards,
            },
          });
        }

        if (isLastQuestion) {
          get().finishSession();
        }
      },

      useHint: () => {
        const { session } = get();
        if (!session) return 0;
        const currentCard = session.questions[session.currentIndex];
        // Khóa gợi ý nếu SRS Level >= 3
        if (currentCard && currentCard.srsLevel >= 3) {
          return session.hintsUsed;
        }
        const updatedHints = session.hintsUsed + 1;
        set({ session: { ...session, hintsUsed: updatedHints } });
        return updatedHints;
      },

      tickTimer: () => {
        const { session } = get();
        if (!session || session.isFinished) return;
        if (session.timeRemaining <= 1) {
          // Hết giờ -> tính là trả lời sai
          get().answerQuestion(false);
        } else {
          const nextTime = session.timeRemaining - 1;
          if (nextTime <= 5) {
            soundFX.playTick();
          }
          set({ session: { ...session, timeRemaining: nextTime } });
        }
      },

      loseLife: () => {
        const { session } = get();
        if (!session || session.isFinished) return;
        soundFX.playWrong();
        const nextLives = Math.max(0, session.lives - 1);
        if (nextLives === 0) {
          // Game over
          set({ session: { ...session, lives: 0, isFinished: true } });
          get().finishSession();
        } else {
          set({ session: { ...session, lives: nextLives } });
        }
      },

      finishSession: () => {
        const { session, coins } = get();
        if (!session) return;

        const earned = session.sessionCoins;
        const newCoinBalance = coins + earned;

        // Cập nhật Chuỗi ngày học (Daily Streak) chuẩn xác theo ngày nếu đạt kết quả tốt
        if (session.correctCount >= 3) {
          get().recordDailyActivity();
        }
        if (session.correctCount > 0) {
          get().incrementDailyReviewed(session.correctCount);
        }

        set({
          coins: newCoinBalance,
          session: {
            ...session,
            isFinished: true,
          },
        });
      },

      recordDailyActivity: () => {
        const { currentStreak, longestStreak, lastActiveDate } = get();
        const today = new Date().toISOString().split("T")[0];

        if (!lastActiveDate) {
          set({
            currentStreak: 1,
            longestStreak: Math.max(longestStreak, 1),
            lastActiveDate: today,
          });
          return;
        }

        if (lastActiveDate === today) {
          // Hôm nay đã ghi nhận hoạt động học tập, không tăng lặp lại trong ngày
          return;
        }

        // Tính khoảng cách ngày giữa hôm nay và ngày học gần nhất
        const dLast = new Date(lastActiveDate + "T00:00:00Z");
        const dToday = new Date(today + "T00:00:00Z");
        const diffDays = Math.round((dToday.getTime() - dLast.getTime()) / (1000 * 60 * 60 * 24));

        let newStreak = currentStreak;
        if (diffDays === 1) {
          // Ngày kế tiếp liên tiếp -> tăng streak
          newStreak = currentStreak + 1;
        } else if (diffDays > 1) {
          // Gián đoạn từ 2 ngày trở lên -> reset chuỗi về 1
          newStreak = 1;
        }

        set({
          currentStreak: newStreak,
          longestStreak: Math.max(longestStreak, newStreak),
          lastActiveDate: today,
        });
      },

      addCoins: (amount) => {
        set({ coins: get().coins + amount });
      },

      incrementDailyReviewed: (count = 1) => {
        const today = new Date().toISOString().split("T")[0];
        const { lastActiveDate, dailyReviewedCount } = get();
        if (lastActiveDate !== today) {
          set({ dailyReviewedCount: count, lastActiveDate: today });
        } else {
          set({ dailyReviewedCount: (dailyReviewedCount || 0) + count });
        }
      },
    }),
    {
      name: "vocabapp-gamification-storage",
      partialize: (state) => ({
        coins: state.coins,
        diamonds: state.diamonds,
        currentStreak: state.currentStreak,
        longestStreak: state.longestStreak,
        lastActiveDate: state.lastActiveDate,
        dailyReviewedCount: state.dailyReviewedCount,
        dailyGoal: state.dailyGoal,
        equippedTheme: state.equippedTheme,
        ownedThemes: state.ownedThemes,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
