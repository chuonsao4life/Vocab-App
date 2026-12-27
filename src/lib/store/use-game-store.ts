import { create } from "zustand";
import { persist } from "zustand/middleware";
import { soundFX } from "@/lib/audio";
import { calculateSrsRating, getTodayString, isCardDue, type SrsRating } from "@/lib/srs-engine";
import { aggregateWordsByDate, computeStreakFromLogs } from "@/lib/analytics/study-stats";
import type { StudyLogItem } from "@/lib/supabase/progress-sync";
import { useSrsSaver } from "./use-srs-saver";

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
  customFields?: Record<string, string>;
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

export interface SessionAnswerRecord {
  cardId: string;
  card: CardItem;
  isCorrect: boolean;
  userAnswer?: string;
  hintsUsed: number;
  srsBefore: number;
  srsAfter: number;
  nextReviewDate: string;
  coinsEarned: number;
}

export interface AnswerQuestionOptions {
  userAnswer?: string;
  cardId?: string;
  manualSrsLevel?: number;
}

export type StudyScope = "due" | "cram";

export interface ModeTimerConfig {
  enabled: boolean;
  seconds: number;
}

interface GameSessionState {
  sessionId: string;
  mode: GameMode;
  studyScope: StudyScope;
  questions: CardItem[];
  currentIndex: number;
  correctCount: number;
  wrongCount: number;
  combo: number;
  maxCombo: number;
  sessionCoins: number;
  isFinished: boolean;
  rewardClaimed: boolean;
  isRetrySession?: boolean;
  lives: number; // Dành cho Game Nối từ (Khởi đầu 3 lives)
  timerEnabled: boolean;
  timeLimit: number;
  timeRemaining: number; // Đếm ngược theo timeLimit của từng chế độ
  hintsUsed: number;
  srsLevelChanges: Record<string, { from: number; to: number }>;
  wrongCards: CardItem[];
  results: SessionAnswerRecord[];
}

export type SessionWordCount = number | "all";

interface UserEconomyState {
  coins: number;
  diamonds: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  dailyReviewedCount: number;
  dailyGoal: number;
  weeklyGoal: number;
  studyLogs: StudyLogItem[];
  preferredSessionSize: SessionWordCount;
  preferredStudyScope: StudyScope;
  timerByMode: Partial<Record<GameMode, ModeTimerConfig>>;
  equippedTheme: "default" | "cyberpunk" | "paper" | "midnight";
  ownedThemes: string[];
  soundEnabled: boolean;
  equippedSound: string;
  equippedMeme: string;
  session: GameSessionState | null;

  // Actions
  setSoundEnabled: (enabled: boolean) => void;
  setPreferredSessionSize: (size: SessionWordCount) => void;
  setPreferredStudyScope: (scope: StudyScope) => void;
  setModeTimer: (mode: GameMode, config: ModeTimerConfig) => void;
  setWeeklyGoal: (goal: number) => void;
  setStudyLogs: (logs: StudyLogItem[]) => void;
  appendStudyLog: (log: StudyLogItem) => void;
  resetUserProgress: () => void;
  equipTheme: (theme: "default" | "cyberpunk" | "paper" | "midnight") => void;
  buyTheme: (themeId: string, costCoins: number) => boolean;
  startSession: (
    mode: GameMode,
    cards: CardItem[],
    options?: {
      isRetrySession?: boolean;
      timerEnabled?: boolean;
      timeLimit?: number;
      studyScope?: StudyScope;
    }
  ) => void;
  answerQuestion: (isCorrect: boolean, optionsOrLevel?: number | AnswerQuestionOptions) => void;
  recordMatchingMistake: (card: CardItem) => void;
  useHint: () => number;
  tickTimer: (isMatchingTurn?: boolean) => void;
  loseLife: () => void;
  finishSession: () => void;
  addCoins: (amount: number) => void;
  syncEconomyFromProfile: (coins: number, streak?: number, longestStreak?: number) => void;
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
      coins: 0,
      diamonds: 0,
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      dailyReviewedCount: 0,
      dailyGoal: 20,
      weeklyGoal: 100,
      studyLogs: [],
      preferredSessionSize: 10,
      preferredStudyScope: "due",
      timerByMode: {
        quiz: { enabled: true, seconds: 30 },
        matching: { enabled: true, seconds: 30 },
      },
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

      setPreferredSessionSize: (size) => {
        const normalized: SessionWordCount =
          size === "all" ? "all" : Math.max(1, Math.min(200, Math.floor(size)));
        set({ preferredSessionSize: normalized });
      },

      setPreferredStudyScope: (scope) => {
        set({ preferredStudyScope: scope === "cram" ? "cram" : "due" });
      },

      setModeTimer: (mode, config) => {
        const safeSeconds = Math.max(5, Math.min(180, Math.floor(config.seconds || 30)));
        set((state) => ({
          timerByMode: {
            ...(state.timerByMode || {}),
            [mode]: { enabled: Boolean(config.enabled), seconds: safeSeconds },
          },
        }));
      },

      setWeeklyGoal: (goal) => {
        set({ weeklyGoal: Math.max(10, Math.min(2000, Math.floor(goal))) });
      },

      setStudyLogs: (logs) => {
        const today = getTodayString();
        const wordsByDate = aggregateWordsByDate(logs);
        const reviewedToday = wordsByDate.get(today) || 0;
        const streakInfo = computeStreakFromLogs(logs);
        set({
          studyLogs: logs,
          dailyReviewedCount: reviewedToday,
          currentStreak: streakInfo.currentStreak,
          longestStreak: streakInfo.longestStreak,
          lastActiveDate: streakInfo.lastStudyDate,
        });
      },

      appendStudyLog: (log) => {
        set((state) => {
          const nextLogs = [log, ...state.studyLogs];
          const today = getTodayString();
          const wordsByDate = aggregateWordsByDate(nextLogs);
          const reviewedToday = wordsByDate.get(today) || 0;
          const streakInfo = computeStreakFromLogs(nextLogs);
          return {
            studyLogs: nextLogs,
            dailyReviewedCount: reviewedToday,
            currentStreak: streakInfo.currentStreak,
            longestStreak: Math.max(state.longestStreak, streakInfo.longestStreak),
            lastActiveDate: streakInfo.lastStudyDate,
          };
        });
      },

      resetUserProgress: () => {
        set({
          coins: 0,
          diamonds: 0,
          currentStreak: 0,
          longestStreak: 0,
          lastActiveDate: null,
          dailyReviewedCount: 0,
          studyLogs: [],
          session: null,
        });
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

      startSession: (mode, cards, options) => {
        const timerEnabled = Boolean(options?.timerEnabled);
        const timeLimit = Math.max(5, Math.floor(options?.timeLimit ?? 30));
        set({
          session: {
            sessionId: `sess_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            mode,
            studyScope: options?.studyScope ?? "due",
            questions: cards,
            currentIndex: 0,
            correctCount: 0,
            wrongCount: 0,
            combo: 0,
            maxCombo: 0,
            sessionCoins: 0,
            isFinished: false,
            rewardClaimed: false,
            isRetrySession: Boolean(options?.isRetrySession),
            lives: 3,
            timerEnabled,
            timeLimit,
            timeRemaining: timeLimit,
            hintsUsed: 0,
            srsLevelChanges: {},
            wrongCards: [],
            results: [],
          },
        });
      },

      recordMatchingMistake: (card) => {
        const { session } = get();
        if (!session || session.isFinished) return;
        const already = (session.wrongCards || []).some((c) => c.id === card.id);
        if (already) return;
        set({
          session: {
            ...session,
            wrongCards: [...(session.wrongCards || []), card],
          },
        });
      },

      answerQuestion: (isCorrect, optionsOrLevel) => {
        const state = get();
        const session = state.session;
        if (!session || session.isFinished) return;

        const opts: AnswerQuestionOptions =
          typeof optionsOrLevel === "number"
            ? { manualSrsLevel: optionsOrLevel }
            : optionsOrLevel || {};

        const targetCard = opts.cardId
          ? session.questions.find((q) => q.id === opts.cardId) ||
            session.questions[session.currentIndex]
          : session.questions[session.currentIndex];

        if (!targetCard) return;

        // Đọc SRS level mới nhất từ kho useSrsSaver (tránh dữ liệu cũ trong snapshot)
        const latestCardFromDeck = useSrsSaver
          .getState()
          .decks.flatMap((d) => d.cards)
          .find((c) => c.id === targetCard.id);
        const oldLevel = latestCardFromDeck?.srsLevel ?? targetCard.srsLevel ?? 0;
        const todayStr = getTodayString();
        const existingNextReviewDate =
          latestCardFromDeck?.nextReviewDate ?? targetCard.nextReviewDate ?? todayStr;
        const cardIsDue = isCardDue(
          { nextReviewDate: existingNextReviewDate, srsLevel: oldLevel },
          todayStr
        );

        // Chặn tăng quá 1 bậc SRS trong cùng 1 ngày & bảo vệ lịch SRS khi đang Ôn tự do (cram)
        const shouldSkipSrsUpdate =
          (isCorrect && !cardIsDue) ||
          (!isCorrect && !cardIsDue && session.studyScope === "cram");

        let newLevel = oldLevel;
        let nextReviewDate = existingNextReviewDate;

        if (!shouldSkipSrsUpdate) {
          // Tính lịch ôn tập SRS chuẩn qua srs-engine
          const rating: SrsRating = !isCorrect
            ? "again"
            : session.hintsUsed > 0
            ? "hard"
            : "good";
          const schedule = calculateSrsRating(oldLevel, rating, todayStr);

          if (opts.manualSrsLevel !== undefined) {
            schedule.newLevel = opts.manualSrsLevel;
            schedule.level = opts.manualSrsLevel;
          }

          // Ghi trực tiếp tiến độ học & SRS level mới vào kho từ useSrsSaver (và đồng bộ Supabase nếu đã đăng nhập)
          useSrsSaver.getState().updateCardSrs(targetCard.id, schedule, isCorrect);
          newLevel = schedule.newLevel;
          nextReviewDate = schedule.nextReviewDate;
        }

        const newSrsLevelChanges = {
          ...session.srsLevelChanges,
          [targetCard.id]: { from: oldLevel, to: newLevel },
        };

        const nextIndex = session.currentIndex + 1;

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

          // Không cộng Xu farm cho thẻ chưa đến hạn (đã hoàn thành mốc ôn hôm nay)
          const earnedCoins = shouldSkipSrsUpdate ? 0 : baseCoins + streakBonus;
          const totalSessionCoins = Math.min(session.sessionCoins + earnedCoins, 5000);

          const record: SessionAnswerRecord = {
            cardId: targetCard.id,
            card: {
              ...targetCard,
              srsLevel: newLevel,
              nextReviewDate,
              lastReviewedAt: todayStr,
            },
            isCorrect: true,
            userAnswer: opts.userAnswer,
            hintsUsed: session.hintsUsed,
            srsBefore: oldLevel,
            srsAfter: newLevel,
            nextReviewDate,
            coinsEarned: earnedCoins,
          };

          const updatedResults = [...(session.results || []), record];
          const isLastQuestion =
            session.mode === "matching"
              ? updatedResults.length >= session.questions.length
              : nextIndex >= session.questions.length;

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
              timeRemaining: session.timeLimit,
              srsLevelChanges: newSrsLevelChanges,
              wrongCards: session.wrongCards || [],
              results: updatedResults,
            },
          });

          if (isLastQuestion) {
            get().finishSession();
          }
        } else {
          // Trả lời Sai
          soundFX.playWrong();
          const isAlreadyInWrong = (session.wrongCards || []).some((c) => c.id === targetCard.id);
          const updatedWrongCards = isAlreadyInWrong
            ? session.wrongCards || []
            : [...(session.wrongCards || []), targetCard];

          const record: SessionAnswerRecord = {
            cardId: targetCard.id,
            card: {
              ...targetCard,
              srsLevel: newLevel,
              nextReviewDate,
              lastReviewedAt: todayStr,
            },
            isCorrect: false,
            userAnswer: opts.userAnswer,
            hintsUsed: session.hintsUsed,
            srsBefore: oldLevel,
            srsAfter: newLevel,
            nextReviewDate,
            coinsEarned: 0,
          };

          const updatedResults = [...(session.results || []), record];
          const isLastQuestion = nextIndex >= session.questions.length;

          set({
            session: {
              ...session,
              currentIndex: nextIndex,
              wrongCount: session.wrongCount + 1,
              combo: 0,
              isFinished: isLastQuestion,
              hintsUsed: 0,
              timeRemaining: session.timeLimit,
              srsLevelChanges: newSrsLevelChanges,
              wrongCards: updatedWrongCards,
              results: updatedResults,
            },
          });

          if (isLastQuestion) {
            get().finishSession();
          }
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

      tickTimer: (isMatchingTurn = false) => {
        const { session } = get();
        if (!session || session.isFinished || !session.timerEnabled) return;
        if (session.timeRemaining <= 1) {
          if (isMatchingTurn || session.mode === "matching") {
            get().loseLife();
            const latest = get().session;
            if (latest && !latest.isFinished) {
              set({ session: { ...latest, timeRemaining: latest.timeLimit } });
            }
          } else {
            // Hết giờ -> tính là trả lời sai
            get().answerQuestion(false);
          }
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
        if (!session || session.rewardClaimed) return;

        const earned = session.sessionCoins;
        const newCoinBalance = coins + earned;
        const totalReviewed = session.correctCount + session.wrongCount;

        // Cập nhật Chuỗi ngày học (Daily Streak) & tổng số từ ôn trong ngày
        if (totalReviewed > 0) {
          get().recordDailyActivity();
          get().incrementDailyReviewed(totalReviewed);
        }

        set({
          coins: newCoinBalance,
          session: {
            ...session,
            isFinished: true,
            rewardClaimed: true,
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

      syncEconomyFromProfile: (coins, streak, longestStreak) => {
        set((state) => ({
          coins,
          currentStreak: streak !== undefined ? streak : state.currentStreak,
          longestStreak: longestStreak !== undefined ? longestStreak : state.longestStreak,
        }));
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
        weeklyGoal: state.weeklyGoal,
        preferredSessionSize: state.preferredSessionSize,
        equippedTheme: state.equippedTheme,
        ownedThemes: state.ownedThemes,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
