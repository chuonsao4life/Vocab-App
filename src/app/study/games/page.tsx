"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import confetti from "canvas-confetti";
import { CardItem, GameMode, SessionWordCount, useGameStore } from "@/lib/store/use-game-store";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { soundFX } from "@/lib/audio";
import { isAnswerCorrect, normalizeAnswer } from "@/lib/grammar-utils";
import { getTodayString, isCardDue } from "@/lib/srs-engine";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/components/auth/auth-provider";
import { SessionReviewTable } from "@/components/study/session-review-table";
import { PreGameSetupCard } from "@/components/study/pre-game-setup-card";

const SESSION_SIZE_PRESETS: SessionWordCount[] = [5, 10, 15, 20, "all"];

function parseCountParam(raw: string | null): SessionWordCount | null {
  if (!raw) return null;
  if (raw === "all") return "all";
  const parsed = Number.parseInt(raw, 10);
  if (Number.isFinite(parsed) && parsed > 0) {
    return Math.min(200, parsed);
  }
  return null;
}

interface CoreGameModeMeta {
  id: GameMode;
  num: number;
  name: string;
  badge: string;
  desc: string;
  rewardCoins: number;
  icon: string;
}

const CORE_GAME_MODES: CoreGameModeMeta[] = [
  {
    id: "flashcard",
    num: 1,
    name: "Flashcard",
    badge: "+5 Xu",
    desc: "Lật thẻ hai chiều và tự đánh giá khả năng ghi nhớ siêu tốc theo chu kỳ ngắt quãng Leitner.",
    rewardCoins: 5,
    icon: "view_carousel",
  },
  {
    id: "quiz",
    num: 2,
    name: "Trắc nghiệm",
    badge: "+10 Xu",
    desc: "Chọn nhanh 1 trong 4 nghĩa tiếng Việt chính xác dưới sức ép thời gian nhằm tạo phản xạ vô điều kiện.",
    rewardCoins: 10,
    icon: "checklist",
  },
  {
    id: "matching",
    num: 3,
    name: "Nối từ",
    badge: "+10 Xu",
    desc: "Ghép các cặp từ tiếng Anh và nghĩa tiếng Việt tương ứng thật chuẩn xác để làm biến mất các khối từ.",
    rewardCoins: 10,
    icon: "join_inner",
  },
  {
    id: "typing",
    num: 4,
    name: "Gõ từ ngữ cảnh",
    badge: "+10 Xu",
    desc: "Đọc câu văn mẫu, gợi ý định nghĩa tiếng Việt và gõ lại chính xác từ vựng vào chỗ trống với tính năng Active Recall.",
    rewardCoins: 10,
    icon: "keyboard",
  },
  {
    id: "listening",
    num: 5,
    name: "Nghe chính tả",
    badge: "+15 Xu",
    desc: "Nghe audio phát âm bản xứ chuẩn ngữ âm học, nhận diện ngữ điệu và gõ lại từ vựng để mở khóa audio tiếp theo.",
    rewardCoins: 15,
    icon: "headphones",
  },
  {
    id: "mixed",
    num: 6,
    name: "Xen kẽ",
    badge: "+20 Xu",
    desc: "Luyện phản xạ kết hợp xen kẽ cả 5 hình thức thử thách đỉnh cao. Phương pháp ghi nhớ sâu nhất theo chuẩn thần kinh học!",
    rewardCoins: 20,
    icon: "bolt",
  },
];

function GamesHubContent() {
  const router = useRouter();
  const { bi } = useI18n();
  const searchParams = useSearchParams();

  const localizedModes = React.useMemo(
    () => [
      {
        ...CORE_GAME_MODES[0],
        name: "Flashcard",
        badge: bi("+5 Coins", "+5 Xu"),
        desc: bi(
          "Flip two-sided cards and self-grade rapid recall using Leitner spaced repetition.",
          "Lật thẻ hai chiều và tự đánh giá khả năng ghi nhớ siêu tốc theo chu kỳ ngắt quãng Leitner."
        ),
      },
      {
        ...CORE_GAME_MODES[1],
        name: bi("Quiz", "Trắc nghiệm"),
        badge: bi("+10 Coins", "+10 Xu"),
        desc: bi(
          "Choose 1 of 4 meanings under time pressure to build instant semantic reflexes.",
          "Chọn nhanh 1 trong 4 nghĩa tiếng Việt chính xác dưới sức ép thời gian nhằm tạo phản xạ vô điều kiện."
        ),
      },
      {
        ...CORE_GAME_MODES[2],
        name: bi("Matching", "Nối từ"),
        badge: bi("+10 Coins", "+10 Xu"),
        desc: bi(
          "Pair English words with their matching definitions accurately to clear the board.",
          "Ghép các cặp từ tiếng Anh và nghĩa tiếng Việt tương ứng thật chuẩn xác để làm biến mất các khối từ."
        ),
      },
      {
        ...CORE_GAME_MODES[3],
        name: bi("Typing", "Gõ từ ngữ cảnh"),
        badge: bi("+10 Coins", "+10 Xu"),
        desc: bi(
          "Read the definition cue and type the exact vocabulary word using Active Recall.",
          "Đọc câu văn mẫu, gợi ý định nghĩa tiếng Việt và gõ lại chính xác từ vựng vào chỗ trống với tính năng Active Recall."
        ),
      },
      {
        ...CORE_GAME_MODES[4],
        name: bi("Listening", "Nghe chính tả"),
        badge: bi("+15 Coins", "+15 Xu"),
        desc: bi(
          "Listen to native pronunciation and spell the word accurately to unlock the next audio.",
          "Nghe audio phát âm bản xứ chuẩn ngữ âm học, nhận diện ngữ điệu và gõ lại từ vựng để mở khóa audio tiếp theo."
        ),
      },
      {
        ...CORE_GAME_MODES[5],
        name: bi("Mixed", "Xen kẽ"),
        badge: bi("+20 Coins", "+20 Xu"),
        desc: bi(
          "Train reflexes across all 5 challenge formats randomized for maximum long-term recall!",
          "Luyện phản xạ kết hợp xen kẽ cả 5 hình thức thử thách đỉnh cao. Phương pháp ghi nhớ sâu nhất theo chuẩn thần kinh học!"
        ),
      },
    ],
    [bi]
  );

  const initialMode = (searchParams.get("mode") as GameMode) || "quiz";
  const initialDeckId = searchParams.get("deckId") || "all";

  const {
    session,
    currentStreak,
    longestStreak,
    preferredSessionSize,
    setPreferredSessionSize,
    startSession,
    answerQuestion,
    recordMatchingMistake,
    useHint,
    tickTimer,
    loseLife,
  } = useGameStore();

  const { syncGamificationDelta, logStudySession } = useAuth();
  const syncedSessionIdRef = React.useRef<string | null>(null);
  const sessionStartTimeRef = React.useRef<number>(Date.now());

  const { decks } = useSrsSaver();

  const initialCountFromUrl = parseCountParam(searchParams.get("count"));
  const [sessionWordCount, setSessionWordCount] = React.useState<SessionWordCount>(
    initialCountFromUrl ?? preferredSessionSize ?? 10
  );
  const [customCountInput, setCustomCountInput] = React.useState<string>("");

  const handleSelectSessionWordCount = React.useCallback(
    (nextSize: SessionWordCount) => {
      soundFX.playClick();
      setSessionWordCount(nextSize);
      setPreferredSessionSize(nextSize);
      setCustomCountInput("");
    },
    [setPreferredSessionSize]
  );

  const handleApplyCustomCount = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number.parseInt(customCountInput.trim(), 10);
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    const clamped = Math.max(1, Math.min(200, parsed));
    soundFX.playClick();
    setSessionWordCount(clamped);
    setPreferredSessionSize(clamped);
  };

  const [activeMode, setActiveMode] = React.useState<GameMode>(
    CORE_GAME_MODES.some((m) => m.id === initialMode) ? initialMode : "quiz"
  );
  const [selectedDeckId, setSelectedDeckId] = React.useState<string>(initialDeckId);
  const [isSelectingMode, setIsSelectingMode] = React.useState<boolean>(
    !searchParams.get("mode")
  );
  const [pendingSetupMode, setPendingSetupMode] = React.useState<GameMode | null>(null);

  const handleRequestModeSetup = React.useCallback((modeToSetup: GameMode) => {
    soundFX.playClick();
    setActiveMode(modeToSetup);
    setPendingSetupMode(modeToSetup);
    setIsSelectingMode(false);
    setDeckDropdownOpen(false);
  }, []);

  const [deckDropdownOpen, setDeckDropdownOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  // Audio speed for Listening mode: 1.0x vs 0.8x
  const [audioSpeed, setAudioSpeed] = React.useState<number>(1.0);

  // Flashcard mode state
  const [isFlashcardFlipped, setIsFlashcardFlipped] = React.useState(false);

  // Typing & Listening input
  const [typedInput, setTypedInput] = React.useState("");

  // Close dropdown on outside click
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDeckDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Global cards pool from all decks
  const allGlobalCards = React.useMemo(() => {
    return decks.flatMap((d) => d.cards);
  }, [decks]);

  // Current selected deck cards
  const currentDeckCards = React.useMemo(() => {
    if (selectedDeckId === "all") return allGlobalCards;
    const target = decks.find((d) => d.id === selectedDeckId);
    return target ? target.cards : allGlobalCards;
  }, [decks, selectedDeckId, allGlobalCards]);

  const selectedDeckName = React.useMemo(() => {
    if (selectedDeckId === "all") {
      return bi(`All Decks (${allGlobalCards.length} words)`, `Tất cả bộ từ (${allGlobalCards.length} từ)`);
    }
    const target = decks.find((d) => d.id === selectedDeckId);
    return target
      ? `${target.name} (${target.cards.length} ${bi("words", "từ")})`
      : bi("All Decks", "Tất cả bộ từ");
  }, [selectedDeckId, decks, allGlobalCards, bi]);

  const effectiveSessionWordCount = React.useMemo(() => {
    if (currentDeckCards.length === 0) return 0;
    if (sessionWordCount === "all") return currentDeckCards.length;
    return Math.max(1, Math.min(currentDeckCards.length, sessionWordCount));
  }, [currentDeckCards.length, sessionWordCount]);

  // Sync state if URL query params change
  React.useEffect(() => {
    const paramMode = searchParams.get("mode") as GameMode;
    const paramDeck = searchParams.get("deckId");
    const paramCount = parseCountParam(searchParams.get("count"));
    if (paramMode && CORE_GAME_MODES.some((m) => m.id === paramMode)) {
      setActiveMode(paramMode);
      setIsSelectingMode(false);
    }
    if (paramDeck) {
      setSelectedDeckId(paramDeck);
    }
    if (paramCount !== null) {
      setSessionWordCount(paramCount);
      setPreferredSessionSize(paramCount);
    }
  }, [searchParams, setPreferredSessionSize]);

  // Launch a new game session with chosen mode, deck, and word count
  const handleLaunchGame = React.useCallback(
    (
      modeToLaunch: GameMode,
      deckIdToUse: string = selectedDeckId,
      customCards?: CardItem[],
      countOverride?: SessionWordCount
    ) => {
      const countToUse = countOverride ?? sessionWordCount;
      setActiveMode(modeToLaunch);
      setSelectedDeckId(deckIdToUse);
      setIsSelectingMode(false);
      setPendingSetupMode(null);
      setTypedInput("");
      setIsFlashcardFlipped(false);
      setDeckDropdownOpen(false);

      let pool = customCards || allGlobalCards;
      if (!customCards && deckIdToUse !== "all") {
        const found = decks.find((d) => d.id === deckIdToUse);
        if (found && found.cards.length > 0) {
          pool = found.cards;
        }
      }

      if (pool.length === 0) return;

      let selectedQuestions: CardItem[] = [];
      const isRetry = Boolean(customCards && customCards.length > 0);

      if (customCards && customCards.length > 0) {
        // Loại bỏ trùng lặp theo id và chỉ ôn đúng danh sách từ sai được truyền vào
        const uniqueWrong = Array.from(new Map(customCards.map((c) => [c.id, c])).values());
        selectedQuestions = uniqueWrong.sort(() => 0.5 - Math.random());
      } else {
        // Ưu tiên thẻ đến hạn / quá hạn / mới (Level 0) trước, rồi mới lấy ngẫu nhiên các thẻ còn lại
        const todayStr = getTodayString();
        const dueCards = pool.filter((c) => isCardDue(c, todayStr)).sort(() => 0.5 - Math.random());
        const otherCards = pool.filter((c) => !isCardDue(c, todayStr)).sort(() => 0.5 - Math.random());
        const prioritized = [...dueCards, ...otherCards];

        const desiredCount =
          countToUse === "all"
            ? prioritized.length
            : Math.max(1, Math.min(prioritized.length, countToUse));

        if (modeToLaunch === "matching") {
          // Matching hiển thị lưới ghép cặp: giữ tối đa 12 cặp mỗi màn để gọn gàng, tối thiểu 4 nếu có thể
          const matchingTarget = Math.min(desiredCount, 12);
          if (prioritized.length >= matchingTarget && matchingTarget >= 4) {
            selectedQuestions = prioritized.slice(0, matchingTarget);
          } else if (prioritized.length < 4) {
            const seen = new Set(prioritized.map((c) => c.id));
            const padding = allGlobalCards
              .filter((c) => !seen.has(c.id))
              .slice(0, 4 - prioritized.length);
            selectedQuestions = [...prioritized, ...padding];
          } else {
            selectedQuestions = prioritized.slice(0, matchingTarget);
          }
        } else {
          selectedQuestions = prioritized.slice(0, desiredCount);
        }
      }

      startSession(modeToLaunch, selectedQuestions, { isRetrySession: isRetry });

      // Không ghi đè URL query ?count=... khi đang Retry danh sách từ sai (tránh re-sync lại toàn bộ bộ từ)
      if (!isRetry) {
        router.replace(
          `/study/games?mode=${modeToLaunch}&deckId=${deckIdToUse}&count=${countToUse}`,
          { scroll: false }
        );
      }
    },
    [allGlobalCards, decks, selectedDeckId, sessionWordCount, startSession, router]
  );

  // Mount effect: show Pre-Game Setup when ?mode= is opened directly (unless ?autostart=1 from SelectGameModeModal)
  React.useEffect(() => {
    const paramMode = searchParams.get("mode") as GameMode | null;
    const autoStart = searchParams.get("autostart") === "1";
    if (paramMode && CORE_GAME_MODES.some((m) => m.id === paramMode)) {
      if (autoStart) {
        handleLaunchGame(paramMode, selectedDeckId);
      } else {
        setActiveMode(paramMode);
        setPendingSetupMode(paramMode);
        setIsSelectingMode(false);
      }
    } else if (!session) {
      setIsSelectingMode(true);
    }
  }, []);

  // Keyboard shortcut listener (1-6) when in hub
  React.useEffect(() => {
    if (!isSelectingMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;
      const keyMap: Record<string, GameMode> = {
        "1": "flashcard",
        "2": "quiz",
        "3": "matching",
        "4": "typing",
        "5": "listening",
        "6": "mixed",
      };

      const key = e.key;
      if (keyMap[key]) {
        e.preventDefault();
        const targetCard = document.getElementById(`mode-${key}`);
        if (targetCard) {
          targetCard.classList.add("ring-4", "ring-accent-electric", "scale-[1.02]");
          setTimeout(() => {
            targetCard.classList.remove("ring-4", "ring-accent-electric", "scale-[1.02]");
          }, 350);
          targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        setTimeout(() => {
          handleRequestModeSetup(keyMap[key]);
        }, 150);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSelectingMode, handleRequestModeSetup]);

  // Track session start timestamp for real average reflex speed calculation
  React.useEffect(() => {
    if (session?.sessionId && !session.isFinished) {
      sessionStartTimeRef.current = Date.now();
    }
  }, [session?.sessionId, session?.isFinished]);

  // Sync earned coins, streak & real study_logs to AuthProvider + Supabase once per completed session
  React.useEffect(() => {
    if (!session || !session.isFinished || !session.rewardClaimed) return;
    if (syncedSessionIdRef.current === session.sessionId) return;

    syncedSessionIdRef.current = session.sessionId;
    const totalReviewed = session.correctCount + session.wrongCount;
    const elapsedSec = Math.max(1, (Date.now() - sessionStartTimeRef.current) / 1000);
    const avgResponseSec =
      totalReviewed > 0 ? Math.round((elapsedSec / totalReviewed) * 10) / 10 : undefined;

    void syncGamificationDelta({
      coinsDelta: session.sessionCoins,
      streakCount: currentStreak,
      longestStreak,
      lastStudyDate: getTodayString(),
    });

    if (totalReviewed > 0) {
      void logStudySession({
        activity_date: getTodayString(),
        mode: session.mode,
        words_reviewed: totalReviewed,
        correct_count: session.correctCount,
        coins_earned: session.sessionCoins,
        metadata: {
          deckId: selectedDeckId,
          maxCombo: session.maxCombo,
          avgResponseSec,
        },
      });
    }
  }, [
    session?.isFinished,
    session?.rewardClaimed,
    session?.sessionId,
    session?.sessionCoins,
    session?.correctCount,
    session?.wrongCount,
    session?.mode,
    session?.maxCombo,
    selectedDeckId,
    currentStreak,
    longestStreak,
    syncGamificationDelta,
    logStudySession,
  ]);

  // Timer: 30s countdown for timed modes (only while actively playing, never on Setup or Hub)
  React.useEffect(() => {
    if (!session || session.isFinished || isSelectingMode || pendingSetupMode) return;
    if (session.mode === "quiz" || session.mode === "matching") {
      const interval = setInterval(() => {
        tickTimer();
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [session?.isFinished, session?.mode, isSelectingMode, pendingSetupMode, tickTimer]);

  const currentCard = session?.questions[session?.currentIndex ?? 0];

  React.useEffect(() => {
    setTypedInput("");
    setIsFlashcardFlipped(false);
  }, [session?.currentIndex, session?.mode]);

  // Auto pronunciation in Listening mode
  React.useEffect(() => {
    if (session && !session.isFinished && session.mode === "listening" && currentCard) {
      soundFX.speak(currentCard.word, "en-US", audioSpeed);
    }
  }, [session?.currentIndex, session?.mode, currentCard, audioSpeed, session?.isFinished]);

  // Flashcard mode shortcuts
  React.useEffect(() => {
    if (session?.mode !== "flashcard" || session.isFinished) return;

    const handleFlashcardKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.code === "Space" || e.key === " " || e.code === "Enter") {
        e.preventDefault();
        setIsFlashcardFlipped((prev) => !prev);
        return;
      }
      if (isFlashcardFlipped) {
        if (e.key === "1") {
          e.preventDefault();
          answerQuestion(false);
        } else if (e.key === "2") {
          e.preventDefault();
          answerQuestion(true);
        }
      }
    };

    window.addEventListener("keydown", handleFlashcardKeyDown);
    return () => window.removeEventListener("keydown", handleFlashcardKeyDown);
  }, [session?.mode, session?.isFinished, isFlashcardFlipped, answerQuestion]);

  // Quiz mode distractors
  const quizOptions = React.useMemo(() => {
    if (!currentCard) return [];
    const distractors: CardItem[] = [];
    const seenMeanings = new Set<string>([normalizeAnswer(currentCard.meaning)]);

    const shuffledPool = [...allGlobalCards].sort(() => 0.5 - Math.random());
    for (const c of shuffledPool) {
      if (distractors.length >= 3) break;
      const norm = normalizeAnswer(c.meaning);
      if (norm && !seenMeanings.has(norm) && c.id !== currentCard.id) {
        seenMeanings.add(norm);
        distractors.push(c);
      }
    }

    return [...distractors, currentCard].sort(() => 0.5 - Math.random());
  }, [currentCard, allGlobalCards]);

  // Quiz shortcuts (1-4)
  React.useEffect(() => {
    if (session?.mode !== "quiz" || session.isFinished) return;

    const handleQuizKeyDown = (e: KeyboardEvent) => {
      const keyMap: Record<string, number> = { "1": 0, "2": 1, "3": 2, "4": 3 };
      if (keyMap[e.key] !== undefined && quizOptions[keyMap[e.key]]) {
        e.preventDefault();
        const selected = quizOptions[keyMap[e.key]];
        answerQuestion(selected.id === currentCard?.id, { userAnswer: selected.meaning });
      }
    };

    window.addEventListener("keydown", handleQuizKeyDown);
    return () => window.removeEventListener("keydown", handleQuizKeyDown);
  }, [session?.mode, session?.isFinished, quizOptions, currentCard, answerQuestion]);

  // Matching Mode State
  const [selectedEnglishId, setSelectedEnglishId] = React.useState<string | null>(null);
  const [selectedMeaningId, setSelectedMeaningId] = React.useState<string | null>(null);
  const [matchedIds, setMatchedIds] = React.useState<string[]>([]);

  React.useEffect(() => {
    setMatchedIds([]);
    setSelectedEnglishId(null);
    setSelectedMeaningId(null);
  }, [session?.mode, session?.questions]);

  const matchingTerms = React.useMemo(() => {
    if (!session || !session.questions || session.questions.length === 0) {
      return { terms: [], meanings: [] };
    }
    const terms = [...session.questions].sort(() => 0.5 - Math.random());
    const meanings = [...session.questions].sort(() => 0.5 - Math.random());
    return { terms, meanings };
  }, [session?.questions]);

  const checkMatch = (enId: string, viId: string) => {
    const totalPairs = session?.questions.length || 0;
    if (enId === viId) {
      soundFX.playCorrect();
      const nextMatched = [...matchedIds, enId];
      setMatchedIds(nextMatched);
      setSelectedEnglishId(null);
      setSelectedMeaningId(null);

      if (nextMatched.length >= totalPairs) {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      }
      // Truyền đúng cardId để cập nhật SRS level chính xác cho cặp vừa ghép
      // answerQuestion sẽ tự động gọi finishSession() khi đủ số cặp
      answerQuestion(true, { cardId: enId });
    } else {
      soundFX.playWrong();
      const missedCard = session?.questions.find((q) => q.id === enId);
      if (missedCard) {
        recordMatchingMistake(missedCard);
      }
      loseLife();
      setSelectedEnglishId(null);
      setSelectedMeaningId(null);
    }
  };

  const handleMatchSelect = (type: "en" | "vi", id: string) => {
    if (matchedIds.includes(id)) return;

    if (type === "en") {
      setSelectedEnglishId(id);
      if (selectedMeaningId) {
        checkMatch(id, selectedMeaningId);
      }
    } else {
      setSelectedMeaningId(id);
      if (selectedEnglishId) {
        checkMatch(selectedEnglishId, id);
      }
    }
  };

  const handleTypingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCard || !typedInput.trim()) return;

    const trimmed = typedInput.trim();
    const isMatch = isAnswerCorrect(trimmed, currentCard.word);
    answerQuestion(isMatch, { userAnswer: trimmed });
    setTypedInput("");
  };

  const mixedSubMode = React.useMemo(() => {
    if (session?.mode !== "mixed" || !session) return "quiz";
    const subModes: Array<"quiz" | "typing" | "listening" | "flashcard"> = [
      "quiz",
      "typing",
      "listening",
      "flashcard",
    ];
    return subModes[session.currentIndex % subModes.length];
  }, [session?.mode, session?.currentIndex]);

  const handleRetryWrongCards = () => {
    if (!session || !session.wrongCards || session.wrongCards.length === 0) return;
    soundFX.playClick();
    const cardsToRetry = [...session.wrongCards];
    const retryMode = session.mode;
    handleLaunchGame(retryMode, selectedDeckId, cardsToRetry);
  };

  const accuracyPercent = React.useMemo(() => {
    if (!session) return 100;
    const total = session.correctCount + session.wrongCount;
    if (total === 0) return 100;
    return Math.round((session.correctCount / total) * 100);
  }, [session?.correctCount, session?.wrongCount]);

  return (
    <div className="w-full max-w-[1280px] mx-auto px-margin-mobile md:px-margin py-8 md:py-12 space-y-8 select-none">
      {/* ========================================================================= */}
      {/* 1. TOP SECTION: HEADER & SMART DECK SELECTOR */}
      {/* ========================================================================= */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
        <div className="max-w-3xl space-y-3">
          {/* Badges Stack */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-accent-forest font-label-md text-label-md uppercase tracking-wider font-bold">
              <span className="w-2 h-2 rounded-full bg-accent-forest animate-pulse" />
              {bi("Vocabulary Review • 6 Modes", "Ôn tập từ vựng • 6 chế độ")}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-subtle text-accent-forest font-label-md text-label-md font-bold">
              <span className="material-symbols-outlined text-error text-[18px]">local_fire_department</span>
              {bi(`x${session?.combo || 3} Reflex Combo`, `Combo x${session?.combo || 3} phản xạ`)}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-container/30 text-tertiary font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              SRS 3.4
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-headline-lg text-headline-lg md:font-display-lg md:text-display-lg text-accent-forest font-extrabold tracking-tight">
            {bi("Vocabulary Practice Arena", "Phòng ôn tập từ vựng")}
          </h1>

          {/* Description */}
          <p className="font-body-md text-body-md text-text-muted leading-relaxed max-w-2xl">
            {bi(
              "Train rapid memory recall and English vocabulary reflexes across 6 interactive SRS game modes while earning bonus Coins.",
              "Rèn luyện trí nhớ tức thời, phản xạ từ vựng tiếng Anh qua 6 chế độ game tương tác chuẩn thuật toán lặp lại ngắt quãng (SRS) và tích lũy Xu thưởng nâng hạng."
            )}
          </p>
        </div>

        {/* Smart Deck Filter Dropdown & Status */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-2.5 w-full sm:w-auto">
          <div className="relative w-full sm:w-72" ref={dropdownRef}>
            <label className="block font-label-sm text-label-sm text-text-muted mb-1.5 font-bold uppercase tracking-wider">
              {bi("Practice Deck Source", "Nguồn từ vựng ôn tập")}
            </label>
            <div className="relative group">
              <button
                id="deckDropdownBtn"
                type="button"
                onClick={() => setDeckDropdownOpen((prev) => !prev)}
                className="w-full h-[52px] px-4 rounded-2xl bg-surface-card hover:bg-surface-subtle/50 text-accent-forest font-label-lg text-label-lg flex items-center justify-between shadow-xs transition-all text-left border border-hairline-border"
              >
                <span className="flex items-center gap-2 truncate">
                  <span className="material-symbols-outlined text-primary text-[20px]">folder_special</span>
                  <span className="font-bold truncate">{selectedDeckName}</span>
                </span>
                <span className="material-symbols-outlined text-text-muted transition-transform duration-200 group-hover:translate-y-0.5">
                  {deckDropdownOpen ? "expand_less" : "expand_more"}
                </span>
              </button>

              {/* Dropdown Menu */}
              {deckDropdownOpen && (
                <div
                  id="deckMenu"
                  className="absolute right-0 mt-2 w-72 bg-surface-card rounded-2xl shadow-xl p-2 z-30 space-y-1 border border-hairline-border"
                >
                  <button
                    type="button"
                    onClick={() => handleLaunchGame(activeMode, "all")}
                    className={`w-full text-left px-3 py-2.5 rounded-xl font-label-md flex items-center justify-between transition-colors ${
                      selectedDeckId === "all"
                        ? "bg-surface-subtle text-accent-forest font-bold"
                        : "hover:bg-surface-subtle/50 text-text-muted"
                    }`}
                  >
                    <span>
                      {bi(`All Decks (${allGlobalCards.length} words)`, `Tất cả bộ từ (${allGlobalCards.length} từ)`)}
                    </span>
                    <span className="text-label-sm px-2 py-0.5 rounded-full bg-primary-container text-accent-forest font-bold">
                      {allGlobalCards.length} {bi("words", "từ")}
                    </span>
                  </button>
                  {decks.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => handleLaunchGame(activeMode, d.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl font-label-md flex items-center justify-between transition-colors ${
                        selectedDeckId === d.id
                          ? "bg-surface-subtle text-accent-forest font-bold"
                          : "hover:bg-surface-subtle/50 text-text-muted"
                      }`}
                    >
                      <span className="truncate pr-2">{d.name}</span>
                      <span className="text-label-sm font-mono opacity-80">
                        {d.cards.length} {bi("words", "từ")}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Words per Session Selector */}
          <div className="w-full sm:w-auto flex flex-col items-start lg:items-end gap-1.5">
            <span className="font-label-sm text-label-sm text-text-muted font-bold uppercase tracking-wider">
              {bi("Words per Session", "Số từ mỗi lượt ôn")}
            </span>
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-surface-card border border-hairline-border shadow-xs">
              {SESSION_SIZE_PRESETS.map((preset) => {
                const isActive = sessionWordCount === preset;
                const label = preset === "all" ? bi("All", "Tất cả") : String(preset);
                return (
                  <button
                    key={String(preset)}
                    type="button"
                    onClick={() => handleSelectSessionWordCount(preset)}
                    className={`px-3 py-1 rounded-xl font-label-sm text-label-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? "bg-accent-forest text-primary-container shadow-2xs"
                        : "text-text-muted hover:text-accent-forest hover:bg-surface-subtle"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
              <form onSubmit={handleApplyCustomCount} className="inline-flex items-center gap-1 pl-1">
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={customCountInput}
                  onChange={(e) => setCustomCountInput(e.target.value)}
                  onBlur={() => {
                    const parsed = Number.parseInt(customCountInput.trim(), 10);
                    if (Number.isFinite(parsed) && parsed > 0) {
                      const clamped = Math.max(1, Math.min(200, parsed));
                      setSessionWordCount(clamped);
                      setPreferredSessionSize(clamped);
                    }
                  }}
                  placeholder={bi("Custom", "Khác")}
                  aria-label={bi("Custom word count", "Số từ tùy chỉnh")}
                  className="w-16 h-7 px-2 rounded-lg bg-surface-canvas border border-hairline-border text-center font-mono text-xs font-bold text-accent-forest focus:outline-none focus:border-primary"
                />
              </form>
            </div>
          </div>

          {/* Status Indicator Pill */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-card shadow-xs text-accent-forest font-label-sm text-label-sm border border-hairline-border">
            <span className="w-2 h-2 rounded-full bg-accent-electric animate-ping" />
            <span className="font-bold">
              {effectiveSessionWordCount}/{currentDeckCards.length} {bi("words", "từ")}
            </span>
            <span className="text-text-muted">{bi("per round (due first)", "mỗi lượt (ưu tiên đến hạn)")}</span>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SECTION 2: HORIZONTAL QUICK BAR */}
      {/* ========================================================================= */}
      <section className="bg-surface-card rounded-2xl md:rounded-full p-2.5 shadow-xs border border-hairline-border flex flex-col xl:flex-row items-center justify-between gap-3">
        {/* Fast Mode Switchers */}
        <div className="flex items-center gap-2 overflow-x-auto w-full xl:w-auto pb-1 xl:pb-0 scrollbar-none">
          {localizedModes.map((m) => {
            const isFeatured = m.id === "mixed";
            const isActive = activeMode === m.id && !isSelectingMode;

            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleRequestModeSetup(m.id)}
                className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-full transition-colors group cursor-pointer ${
                  isFeatured
                    ? "bg-accent-forest text-on-primary hover:bg-accent-forest/90 font-label-md text-label-md"
                    : isActive
                    ? "bg-primary-container text-accent-forest font-label-md text-label-md font-bold shadow-xs"
                    : "bg-surface-subtle hover:bg-primary-container/40 text-accent-forest font-label-md text-label-md"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-label-sm shadow-2xs ${
                    isFeatured
                      ? "bg-primary-container text-accent-forest"
                      : "bg-surface-card text-accent-forest"
                  }`}
                >
                  {m.num}
                </span>
                <span className={`font-bold ${isFeatured ? "text-primary-fixed" : ""}`}>{m.name}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-label-sm font-extrabold ${
                    isFeatured
                      ? "bg-primary-container text-accent-forest"
                      : "bg-primary-container text-accent-forest"
                  }`}
                >
                  {m.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Total Reward Potential Block */}
        <div className="shrink-0 w-full xl:w-auto flex items-center justify-between xl:justify-end gap-3 px-3 py-1 bg-surface-subtle/70 rounded-full">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-text-muted font-bold">
            {bi("Total Rewards:", "Tổng phần thưởng:")}
          </span>
          <div className="flex items-center gap-1.5 font-headline-sm text-headline-sm font-extrabold text-accent-forest">
            <span
              className="material-symbols-outlined text-secondary text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              monetization_on
            </span>
            <span>{bi("+70 Coins", "+70 Xu")}</span>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SECTION 3: MAIN 6 GAME MODE GRID (WHEN SELECTING MODE) */}
      {/* ========================================================================= */}
      {isSelectingMode && (
        <section className="space-y-6">
          {/* Section Sub-Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-primary-container/80 text-accent-forest font-label-sm text-label-sm font-bold">
                  {bi("Ready to Review", "Sẵn sàng ôn tập")}
                </span>
                <span className="font-label-sm text-label-sm text-text-muted">
                  {bi("Selected: ", "Đang chọn: ")}
                  <strong className="text-accent-forest">
                    {effectiveSessionWordCount} / {currentDeckCards.length} {bi("words", "từ")}
                  </strong>{" "}
                  {bi("(Due & new prioritized)", "(Ưu tiên từ đến hạn & mới)")}
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-accent-forest font-bold tracking-tight">
                {bi("Choose a Practice Game Mode", "Chọn chế độ game ôn tập")}
              </h2>
              <p className="font-body-sm text-body-sm text-text-muted">
                {bi(
                  "Click any mode to jump straight into practice, or press keys [1]-[6] on your keyboard.",
                  "Nhấp vào chế độ bạn muốn chơi để vào ôn tập ngay lập tức hoặc bấm số phím tắt tương ứng trên bàn phím."
                )}
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-text-muted font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[18px]">keyboard</span>
              <span>{bi("Press [1] - [6] for quick launch", "Nhấn [1] - [6] kích hoạt trực tiếp")}</span>
            </div>
          </div>

          {/* 6 Games Grid (3x2 Desktop, Bento Responsive) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* CARD 1: FLASHCARD PHẢN XẠ */}
            <article
              id="mode-1"
              onClick={() => handleRequestModeSetup("flashcard")}
              className="group bg-surface-card rounded-3xl p-space-lg flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 relative overflow-hidden border border-hairline-border cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-surface-subtle flex items-center justify-center text-accent-forest group-hover:bg-primary-container transition-colors">
                    <span className="material-symbols-outlined text-[24px]">view_carousel</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary-container text-accent-forest font-label-md text-label-md font-bold">
                      {bi("+5 Coins", "+5 Xu")}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-surface-subtle text-accent-forest font-label-md text-label-md flex items-center justify-center font-bold">
                      1
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-headline-md text-headline-md text-accent-forest font-bold group-hover:text-primary transition-colors">
                    {bi("Reflex Flashcards", "Flashcard phản xạ")}
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                    {bi(
                      "Flip two-sided cards and self-grade rapid recall using Leitner spaced repetition.",
                      "Lật thẻ hai chiều và tự đánh giá khả năng ghi nhớ siêu tốc theo chu kỳ ngắt quãng Leitner."
                    )}
                  </p>
                </div>

                {/* Spaced Repetition Bar Mini Component */}
                <div className="p-3.5 rounded-2xl bg-surface-subtle/70 space-y-2">
                  <div className="flex justify-between items-center font-label-sm text-label-sm text-accent-forest font-bold">
                    <span>{bi("Expected completion", "Độ hoàn thành dự kiến")}</span>
                    <span className="text-primary">100%</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5 h-2">
                    <div className="rounded-full bg-primary-container" />
                    <div className="rounded-full bg-primary-container" />
                    <div className="rounded-full bg-primary-container" />
                    <div className="rounded-full bg-primary-container" />
                    <div className="rounded-full bg-primary-container" />
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-4 flex items-center justify-between border-t border-hairline-border/60">
                <span className="font-label-md text-label-md text-text-muted">
                  {bi(`${effectiveSessionWordCount} review cards`, `${effectiveSessionWordCount} thẻ mỗi lượt`)}
                </span>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-subtle group-hover:bg-primary-container text-accent-forest font-label-lg text-label-lg font-bold transition-all active:scale-95"
                >
                  <span>{bi("Start now", "Vào ôn tập ngay")}</span>
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>

            {/* CARD 2: 4-CHOICE QUIZ */}
            <article
              id="mode-2"
              onClick={() => handleRequestModeSetup("quiz")}
              className="group bg-surface-card rounded-3xl p-space-lg flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 relative overflow-hidden border border-hairline-border cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-surface-subtle flex items-center justify-center text-accent-forest group-hover:bg-primary-container transition-colors">
                    <span className="material-symbols-outlined text-[24px]">checklist</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary-container text-accent-forest font-label-md text-label-md font-bold">
                      {bi("+10 Coins", "+10 Xu")}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-surface-subtle text-accent-forest font-label-md text-label-md flex items-center justify-center font-bold">
                      2
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-headline-md text-headline-md text-accent-forest font-bold group-hover:text-primary transition-colors">
                    {bi("4-Choice Speed Quiz", "Trắc nghiệm 4 đáp án")}
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                    {bi(
                      "Choose 1 of 4 meanings under time pressure to build instant semantic reflexes.",
                      "Chọn nhanh 1 trong 4 nghĩa tiếng Việt chính xác dưới sức ép thời gian nhằm tạo phản xạ vô điều kiện."
                    )}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-surface-subtle/70 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[20px]">timer</span>
                    <span className="font-label-sm text-label-sm text-accent-forest font-bold">
                      {bi("Max 5s per question", "Tối đa 5 giây cho mỗi câu")}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-surface-card text-label-sm font-bold text-text-muted">
                    {bi("4 choices", "4 câu hỏi")}
                  </span>
                </div>
              </div>

              <div className="pt-6 mt-4 flex items-center justify-between border-t border-hairline-border/60">
                <span className="font-label-md text-label-md text-text-muted">
                  {bi("Speed reflex", "Phản xạ tốc độ")}
                </span>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-subtle group-hover:bg-primary-container text-accent-forest font-label-lg text-label-lg font-bold transition-all active:scale-95"
                >
                  <span>{bi("Start now", "Vào ôn tập ngay")}</span>
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>

            {/* CARD 3: SPEED MATCHING */}
            <article
              id="mode-3"
              onClick={() => handleRequestModeSetup("matching")}
              className="group bg-surface-card rounded-3xl p-space-lg flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 relative overflow-hidden border border-hairline-border cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-surface-subtle flex items-center justify-center text-accent-forest group-hover:bg-primary-container transition-colors">
                    <span className="material-symbols-outlined text-[24px]">join_inner</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary-container text-accent-forest font-label-md text-label-md font-bold">
                      {bi("+10 Coins", "+10 Xu")}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-surface-subtle text-accent-forest font-label-md text-label-md flex items-center justify-center font-bold">
                      3
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-headline-md text-headline-md text-accent-forest font-bold group-hover:text-primary transition-colors">
                    {bi("Speed Matching", "Nối từ nhanh")}
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                    {bi(
                      "Pair English words with their matching definitions accurately to clear the board.",
                      "Ghép các cặp từ tiếng Anh và nghĩa tiếng Việt tương ứng thật chuẩn xác để làm biến mất các khối từ."
                    )}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-surface-subtle/70 flex items-center justify-between gap-2">
                  <div className="px-3 py-1.5 rounded-xl bg-surface-card font-label-sm text-label-sm font-bold text-accent-forest shadow-2xs truncate">
                    allocate
                  </div>
                  <span className="material-symbols-outlined text-primary text-[18px]">sync_alt</span>
                  <div className="px-3 py-1.5 rounded-xl bg-primary-container font-label-sm text-label-sm font-bold text-accent-forest shadow-2xs truncate">
                    {bi("distribute, assign", "phân bổ, cấp phát")}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-4 flex items-center justify-between border-t border-hairline-border/60">
                <span className="font-label-md text-label-md text-text-muted">
                  {bi(
                    `Match ${Math.min(effectiveSessionWordCount || 4, 12)} pairs`,
                    `Ghép ${Math.min(effectiveSessionWordCount || 4, 12)} cặp`
                  )}
                </span>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-subtle group-hover:bg-primary-container text-accent-forest font-label-lg text-label-lg font-bold transition-all active:scale-95"
                >
                  <span>{bi("Start now", "Vào ôn tập ngay")}</span>
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>

            {/* CARD 4: CONTEXT TYPING */}
            <article
              id="mode-4"
              onClick={() => handleRequestModeSetup("typing")}
              className="group bg-surface-card rounded-3xl p-space-lg flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 relative overflow-hidden border border-hairline-border cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-surface-subtle flex items-center justify-center text-accent-forest group-hover:bg-primary-container transition-colors">
                    <span className="material-symbols-outlined text-[24px]">keyboard</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary-container text-accent-forest font-label-md text-label-md font-bold">
                      {bi("+10 Coins", "+10 Xu")}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-surface-subtle text-accent-forest font-label-md text-label-md flex items-center justify-center font-bold">
                      4
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-headline-md text-headline-md text-accent-forest font-bold group-hover:text-primary transition-colors">
                    {bi("Context Typing", "Gõ từ ngữ cảnh")}
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                    {bi(
                      "Read the definition cue and type the exact vocabulary word using Active Recall.",
                      "Đọc câu văn mẫu, gợi ý định nghĩa tiếng Việt và gõ lại chính xác từ vựng vào chỗ trống với tính năng Active Recall."
                    )}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-surface-subtle/70 space-y-2">
                  <div className="flex items-center justify-between font-label-sm text-label-sm text-text-muted">
                    <span>{bi("Quick hint:", "Gợi ý gõ nhanh:")}</span>
                    <span className="px-2 py-0.5 rounded bg-surface-card font-mono text-[11px] font-bold text-accent-forest">
                      {bi("Tab hint", "Tab gợi ý")}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-headline-sm text-headline-sm font-extrabold tracking-widest text-accent-forest">
                    <span className="w-7 h-8 rounded-lg bg-surface-card flex items-center justify-center shadow-2xs">e</span>
                    <span className="w-7 h-8 rounded-lg bg-surface-card flex items-center justify-center shadow-2xs">m</span>
                    <span className="w-7 h-8 rounded-lg bg-surface-card flex items-center justify-center shadow-2xs">b</span>
                    <span className="w-7 h-8 rounded-lg bg-primary-container/50 border-b-2 border-accent-forest flex items-center justify-center">_</span>
                    <span className="w-7 h-8 rounded-lg bg-surface-card/50 flex items-center justify-center text-text-muted">_</span>
                    <span className="w-7 h-8 rounded-lg bg-surface-card/50 flex items-center justify-center text-text-muted">_</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-4 flex items-center justify-between border-t border-hairline-border/60">
                <span className="font-label-md text-label-md text-text-muted">
                  {bi("Keyboard input", "Gõ bàn phím")}
                </span>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-subtle group-hover:bg-primary-container text-accent-forest font-label-lg text-label-lg font-bold transition-all active:scale-95"
                >
                  <span>{bi("Start now", "Vào ôn tập ngay")}</span>
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>

            {/* CARD 5: LISTENING DICTATION */}
            <article
              id="mode-5"
              onClick={() => handleRequestModeSetup("listening")}
              className="group bg-surface-card rounded-3xl p-space-lg flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 relative overflow-hidden border border-hairline-border cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-surface-subtle flex items-center justify-center text-accent-forest group-hover:bg-primary-container transition-colors">
                    <span className="material-symbols-outlined text-[24px]">headphones</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary-container text-accent-forest font-label-md text-label-md font-bold">
                      {bi("+15 Coins", "+15 Xu")}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-surface-subtle text-accent-forest font-label-md text-label-md flex items-center justify-center font-bold">
                      5
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-headline-md text-headline-md text-accent-forest font-bold group-hover:text-primary transition-colors">
                    {bi("Listening Dictation", "Nghe viết chính tả")}
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                    {bi(
                      "Listen to native pronunciation and spell the word accurately to unlock the next audio.",
                      "Nghe audio phát âm bản xứ chuẩn ngữ âm học, nhận diện ngữ điệu và gõ lại từ vựng để mở khóa audio tiếp theo."
                    )}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-surface-subtle/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-accent-forest text-on-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[16px]">play_arrow</span>
                    </div>
                    <svg className="h-6 w-28 text-accent-forest" fill="currentColor" viewBox="0 0 100 24">
                      <rect height="8" rx="1.5" width="3" x="0" y="8" />
                      <rect height="16" rx="1.5" width="3" x="8" y="4" />
                      <rect height="20" rx="1.5" width="3" x="16" y="2" />
                      <rect height="12" rx="1.5" width="3" x="24" y="6" />
                      <rect height="18" rx="1.5" width="3" x="32" y="3" />
                      <rect height="6" rx="1.5" width="3" x="40" y="9" />
                      <rect height="20" rx="1.5" width="3" x="48" y="2" />
                      <rect height="14" rx="1.5" width="3" x="56" y="5" />
                      <rect height="10" rx="1.5" width="3" x="64" y="7" />
                      <rect height="22" rx="1.5" width="3" x="72" y="1" />
                      <rect height="12" rx="1.5" width="3" x="80" y="6" />
                      <rect height="8" rx="1.5" width="3" x="88" y="8" />
                    </svg>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-surface-card font-label-sm text-label-sm font-bold text-accent-forest">
                    1.0x
                  </span>
                </div>
              </div>

              <div className="pt-6 mt-4 flex items-center justify-between border-t border-hairline-border/60">
                <span className="font-label-md text-label-md text-text-muted">
                  {bi("UK/US Standard Audio", "Audio chuẩn UK/US")}
                </span>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-subtle group-hover:bg-primary-container text-accent-forest font-label-lg text-label-lg font-bold transition-all active:scale-95"
                >
                  <span>{bi("Start now", "Vào ôn tập ngay")}</span>
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>

            {/* CARD 6: MIXED CHALLENGE */}
            <article
              id="mode-6"
              onClick={() => handleRequestModeSetup("mixed")}
              className="group bg-accent-forest text-on-primary rounded-3xl p-space-lg flex flex-col justify-between shadow-xl relative overflow-hidden transition-all duration-300 hover:scale-[1.01] cursor-pointer"
            >
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-primary-container/20 blur-3xl pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-error text-on-error font-label-sm text-label-sm font-extrabold uppercase tracking-wide flex items-center gap-1 shadow-xs">
                      <span className="material-symbols-outlined text-[14px]">local_fire_department</span>
                      HOT
                    </span>
                    <span className="px-3 py-1 rounded-full bg-accent-electric text-accent-forest font-label-md text-label-md font-extrabold">
                      {bi("+20 Coins", "+20 Xu")}
                    </span>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white/20 text-on-primary font-label-md text-label-md flex items-center justify-center font-bold">
                    6
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <h3 className="font-headline-md text-headline-md text-on-primary font-extrabold tracking-tight">
                      {bi("Mixed Challenge", "Thử thách xen kẽ")}
                    </h3>
                    <span className="material-symbols-outlined text-primary-container text-[22px]">bolt</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-surface-variant leading-relaxed">
                    {bi(
                      "Train reflexes across all 5 challenge formats randomized for maximum long-term recall!",
                      "Luyện phản xạ kết hợp xen kẽ cả 5 hình thức thử thách đỉnh cao. Phương pháp ghi nhớ sâu nhất theo chuẩn thần kinh học!"
                    )}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md space-y-2">
                  <div className="flex items-center justify-between text-label-sm">
                    <span className="text-primary-container font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">stars</span>
                      {bi("Double Experience (2x XP)", "Nhân đôi kinh nghiệm (2x XP)")}
                    </span>
                    <span className="font-extrabold text-on-primary">+50 XP</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-surface-variant font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-electric" />
                    {bi("Maximum hippocampal memory activation", "Tối đa kích hoạt tế bào thần kinh hồi hải mã")}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-4 flex items-center justify-between relative z-10 border-t border-white/15">
                <span className="font-label-md text-label-md text-primary-container font-semibold">
                  {bi(`All ${currentDeckCards.length} words`, `Tất cả ${currentDeckCards.length} từ`)}
                </span>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-lg text-label-lg font-extrabold shadow-lg transition-all active:scale-95"
                >
                  <span>{bi("Break Through", "Bứt phá ngay")}</span>
                  <span className="material-symbols-outlined text-[20px]">bolt</span>
                </button>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 4. SECTION 4: FOOTER UTILITY & SHORTCUT BAR (WHEN IN SELECTING MODE) */}
      {/* ========================================================================= */}
      {isSelectingMode && (
        <section className="bg-surface-card rounded-3xl p-5 md:p-6 shadow-xs border border-hairline-border flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Tip Box */}
          <div className="flex items-center gap-3.5 w-full md:w-auto">
            <div className="w-11 h-11 rounded-2xl bg-surface-subtle flex items-center justify-center text-accent-forest shrink-0">
              <span className="material-symbols-outlined text-[24px]">keyboard_alt</span>
            </div>
            <div className="space-y-0.5">
              <p className="font-label-lg text-label-lg text-accent-forest font-bold">
                {bi("High-Velocity Tip", "Mẹo tốc độ cao")}
              </p>
              <p className="font-body-sm text-body-sm text-text-muted">
                {bi("Press number keys ", "Nhấn phím số ")}
                <strong className="text-accent-forest bg-surface-subtle px-1.5 py-0.5 rounded font-mono">[1]</strong>{" "}
                {bi("to", "đến")}{" "}
                <strong className="text-accent-forest bg-surface-subtle px-1.5 py-0.5 rounded font-mono">[6]</strong>{" "}
                {bi("on your keyboard to launch any mode instantly without a mouse.", "trên bàn phím để kích hoạt nhanh chế độ chơi tương ứng mà không cần dùng chuột.")}
              </p>
            </div>
          </div>

          {/* Daily Progress Widget */}
          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-surface-subtle">
            <div className="text-left md:text-right space-y-0.5">
              <div className="font-label-sm text-label-sm text-text-muted">
                {bi("Today's Review Goal", "Mục tiêu ôn tập hôm nay")}
              </div>
              <div className="font-label-lg text-label-lg text-accent-forest font-extrabold">
                {bi("0 / 6 modes completed", "Đã xong 0 / 6 chế độ")}
              </div>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-primary-container/70 text-accent-forest font-label-md text-label-md font-bold flex items-center gap-1.5 shadow-2xs">
              <span className="material-symbols-outlined text-[18px]">workspace_premium</span>
              <span>{bi("Goal: +60 Coins", "Mục tiêu: +60 Xu")}</span>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 4B. PRE-GAME WORD COUNT & DECK SETUP STEP */}
      {/* ========================================================================= */}
      {!isSelectingMode && pendingSetupMode && (
        <PreGameSetupCard
          modeInfo={localizedModes.find((m) => m.id === pendingSetupMode) || localizedModes[0]}
          decks={decks}
          selectedDeckId={selectedDeckId}
          onSelectDeck={(deckId) => setSelectedDeckId(deckId)}
          sessionWordCount={sessionWordCount}
          onSelectWordCount={handleSelectSessionWordCount}
          onStart={() => handleLaunchGame(pendingSetupMode, selectedDeckId)}
          onBack={() => {
            setPendingSetupMode(null);
            setIsSelectingMode(true);
          }}
        />
      )}

      {/* ========================================================================= */}
      {/* 5. ACTIVE GAME PLAY HUD & MINIGAME STAGE */}
      {/* ========================================================================= */}
      {currentDeckCards.length > 0 && !isSelectingMode && !pendingSetupMode && session && !session.isFinished && (
        <div className="bg-surface-card rounded-[28px] p-6 sm:p-10 border border-hairline-border shadow-xl space-y-8 relative overflow-hidden">
          {/* Top Stage HUD Bar */}
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-hairline-border pb-5">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold uppercase">
                {localizedModes.find((m) => m.id === session.mode)?.name}
              </span>
              {session.isRetrySession && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]">replay</span>
                  {bi(
                    `Retry Wrong (${session.questions.length})`,
                    `Ôn lại từ sai (${session.questions.length})`
                  )}
                </span>
              )}
              <span className="font-mono text-body-sm font-bold text-accent-forest">
                {bi("Question", "Câu")} <strong className="text-primary">{session.currentIndex + 1}</strong> /{" "}
                {session.questions.length}
              </span>
              <button
                onClick={() => setIsSelectingMode(true)}
                className="px-3 py-1 rounded-full text-label-sm font-bold bg-surface-canvas hover:bg-surface-subtle text-text-muted hover:text-accent-forest border border-hairline-border transition-colors cursor-pointer"
              >
                {bi("Change Mode", "Đổi chế độ")}
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* 30s Countdown Clock */}
              {(session.mode === "quiz" || session.mode === "matching") && (
                <div
                  className={`flex items-center gap-1.5 px-3.5 py-1 rounded-full font-mono text-label-md font-bold border transition-colors ${
                    session.timeRemaining <= 5
                      ? "bg-error-container text-error border-error animate-pulse"
                      : "bg-surface-subtle text-accent-forest border-hairline-border"
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">schedule</span>
                  <span>{session.timeRemaining}s</span>
                </div>
              )}

              {/* 5 Lives Hearts for Matching */}
              {session.mode === "matching" && (
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`material-symbols-outlined text-[18px] ${
                        i < session.lives ? "text-error fill-1" : "text-outline-variant"
                      }`}
                    >
                      favorite
                    </span>
                  ))}
                </div>
              )}

              {/* Coins Earned Counter */}
              <div className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-secondary-container/60 text-on-secondary-container font-label-md text-label-md font-bold">
                <span className="material-symbols-outlined text-secondary text-[16px]">monetization_on</span>
                <span>+{session.sessionCoins} {bi("Coins", "Xu")}</span>
              </div>
            </div>
          </div>

          {/* 1. FLASHCARD MODE STAGE */}
          {session.mode === "flashcard" && currentCard && (
            <div className="space-y-6 text-center max-w-xl mx-auto">
              <div
                onClick={() => setIsFlashcardFlipped((prev) => !prev)}
                className="cursor-pointer p-8 sm:p-12 rounded-[28px] bg-surface-canvas border-2 border-hairline-border hover:border-primary-container transition-all shadow-sm flex flex-col justify-between min-h-[360px] group relative select-none"
              >
                <div className="text-label-sm font-bold uppercase tracking-wider text-primary">
                  {isFlashcardFlipped
                    ? bi("Back • Definition & Context Example", "Mặt sau • Nghĩa & Ví dụ ngữ cảnh")
                    : bi("Front • English Vocabulary", "Mặt trước • Từ vựng tiếng Anh")}
                </div>

                <div className="my-auto py-4">
                  {!isFlashcardFlipped ? (
                    <div className="space-y-3">
                      <h2 className="font-display-xl text-headline-lg sm:text-display-xl text-accent-forest font-extrabold tracking-tight">
                        {currentCard.word}
                      </h2>
                      <div className="flex items-center justify-center gap-2">
                        <span className="font-mono text-body-md text-primary font-semibold">
                          {currentCard.phoneticIpa}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            soundFX.speak(currentCard.word, "en-US");
                          }}
                          className="w-8 h-8 rounded-full bg-surface-card hover:bg-primary-container text-accent-forest flex items-center justify-center transition-colors shadow-xs"
                          title={bi("Pronounce", "Phát âm")}
                        >
                          <span className="material-symbols-outlined text-[18px]">volume_up</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-in fade-in">
                      {currentCard.imageUrl && (
                        <div className="flex justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={currentCard.imageUrl}
                            alt={currentCard.word}
                            className="max-h-36 max-w-full rounded-2xl object-contain border border-hairline-border shadow-xs bg-surface-card"
                          />
                        </div>
                      )}
                      <h3 className="font-headline-lg text-headline-lg text-accent-forest font-bold">
                        {currentCard.meaning}
                      </h3>
                      {currentCard.exampleEn && (
                        <div className="space-y-1 text-body-sm text-text-muted pt-3 border-t border-hairline-border max-w-md mx-auto">
                          <p className="italic font-medium">"{currentCard.exampleEn}"</p>
                          {currentCard.exampleVi && <p className="text-primary">• {currentCard.exampleVi}</p>}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="text-label-sm text-text-muted">
                  {bi("Press ", "Nhấn ")}
                  <kbd className="px-1.5 py-0.5 rounded bg-surface-subtle font-mono text-accent-forest font-bold">
                    Space
                  </kbd>
                  {bi(" or click to flip card", " hoặc nhấp chuột để lật thẻ")}
                </div>
              </div>

              {!isFlashcardFlipped ? (
                <button
                  onClick={() => setIsFlashcardFlipped(true)}
                  className="px-8 py-3.5 rounded-full bg-accent-forest hover:bg-primary-container text-on-primary hover:text-accent-forest font-label-lg text-label-lg font-bold inline-flex items-center gap-2 transition-all shadow-md active:scale-98"
                >
                  <span className="material-symbols-outlined text-[20px]">sync</span>
                  <span>{bi("Flip to Reveal", "Lật xem nghĩa")}</span>
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                  <button
                    onClick={() => answerQuestion(false)}
                    className="py-3.5 px-5 rounded-full bg-surface-card border-2 border-error/30 text-error hover:bg-error-container font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 transition-all shadow-xs"
                  >
                    <span className="material-symbols-outlined text-[20px]">close</span>
                    <span>{bi("Still Learning [1]", "Chưa thuộc [1]")}</span>
                  </button>
                  <button
                    onClick={() => answerQuestion(true)}
                    className="py-3.5 px-6 rounded-full bg-accent-forest hover:bg-primary-container text-on-primary hover:text-accent-forest font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <span className="material-symbols-outlined text-[20px]">check</span>
                    <span>{bi("Got It (+5 Coins) [2]", "Đã nhớ (+5 Xu) [2]")}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 2. QUIZ MODE STAGE */}
          {session.mode === "quiz" && currentCard && (
            <div className="space-y-6 text-center max-w-2xl mx-auto">
              <div className="p-6 rounded-[24px] bg-surface-canvas border border-hairline-border space-y-1">
                <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-primary">
                  {bi("Choose 1 of 4 correct answers", "Chọn 1 trong 4 đáp án đúng")}
                </span>
                <h2 className="font-display-lg text-headline-lg sm:text-display-lg text-accent-forest font-extrabold tracking-tight">
                  {currentCard.word}
                </h2>
                <div className="flex items-center justify-center gap-2">
                  <span className="font-mono text-body-sm text-primary font-semibold">
                    {currentCard.phoneticIpa}
                  </span>
                  <button
                    onClick={() => soundFX.speak(currentCard.word, "en-US")}
                    className="w-7 h-7 rounded-full bg-surface-card hover:bg-primary-container text-accent-forest flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">volume_up</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {quizOptions.map((opt, idx) => (
                  <button
                    key={`${opt.id}_${idx}`}
                    onClick={() => answerQuestion(opt.id === currentCard.id, { userAnswer: opt.meaning })}
                    className="p-4 rounded-2xl border-2 border-hairline-border bg-surface-card hover:border-primary-container hover:bg-surface-container-low transition-all text-left flex items-center justify-between group active:scale-[0.99] shadow-xs cursor-pointer"
                  >
                    <span className="font-body-md text-body-md font-semibold text-accent-forest group-hover:text-primary">
                      {opt.meaning}
                    </span>
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-surface-subtle text-text-muted ml-2">
                      [{idx + 1}]
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. MATCHING MODE STAGE */}
          {session.mode === "matching" && (
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="font-body-sm text-body-sm text-center text-text-muted">
                {bi(
                  "Match each English word on the left with its meaning on the right. Each mistake costs 1 Heart.",
                  "Ghép từ tiếng Anh ở cột trái với nghĩa tiếng Việt ở cột phải. Mỗi lần ghép sai bạn sẽ mất 1 Trái tim."
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2.5">
                  <div className="font-label-sm text-label-sm font-bold text-text-muted uppercase text-center pb-1">
                    {bi(
                      `English (${matchingTerms.terms.length - matchedIds.length} pairs left)`,
                      `Tiếng Anh (${matchingTerms.terms.length - matchedIds.length} cặp còn lại)`
                    )}
                  </div>
                  {matchingTerms.terms.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isSelected = selectedEnglishId === item.id;
                    if (isMatched) return null;

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleMatchSelect("en", item.id)}
                        className={`w-full p-4 rounded-2xl border-2 font-label-lg text-label-lg font-bold text-left transition-all ${
                          isSelected
                            ? "bg-accent-forest text-on-primary border-accent-forest shadow-md"
                            : "bg-surface-canvas border-hairline-border hover:bg-surface-subtle text-accent-forest shadow-xs"
                        }`}
                      >
                        {item.word}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  <div className="font-label-sm text-label-sm font-bold text-text-muted uppercase text-center pb-1">
                    {bi("Meaning", "Nghĩa Tiếng Việt")}
                  </div>
                  {matchingTerms.meanings.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isSelected = selectedMeaningId === item.id;
                    if (isMatched) return null;

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleMatchSelect("vi", item.id)}
                        className={`w-full p-4 rounded-2xl border-2 font-body-md text-body-md font-semibold text-left transition-all ${
                          isSelected
                            ? "bg-accent-forest text-on-primary border-accent-forest shadow-md"
                            : "bg-surface-canvas border-hairline-border hover:bg-surface-subtle text-accent-forest shadow-xs"
                        }`}
                      >
                        {item.meaning}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 4 & 5. TYPING & LISTENING STAGE */}
          {(session.mode === "typing" || session.mode === "listening") && currentCard && (
            <div className="space-y-6 text-center max-w-lg mx-auto">
              <div className="p-6 rounded-[24px] bg-surface-canvas border border-hairline-border space-y-3">
                {session.mode === "listening" ? (
                  <div className="py-2 space-y-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => soundFX.speak(currentCard.word, "en-US", audioSpeed)}
                        className="px-6 py-3 rounded-full bg-accent-forest hover:bg-primary-container text-on-primary hover:text-accent-forest font-label-md text-label-md font-bold inline-flex items-center gap-2 shadow-xs transition-colors"
                      >
                        <span className="material-symbols-outlined text-[20px]">volume_up</span>
                        <span>{bi(`Play Audio (${audioSpeed}x)`, `Phát âm (${audioSpeed}x)`)}</span>
                      </button>
                      <button
                        onClick={() => setAudioSpeed((s) => (s === 1.0 ? 0.8 : 1.0))}
                        className="px-4 py-3 rounded-full bg-surface-card border border-hairline-border font-mono text-label-md font-bold text-accent-forest hover:bg-surface-subtle"
                        title={bi("Toggle playback speed", "Đổi tốc độ đọc audio")}
                      >
                        {audioSpeed}x
                      </button>
                    </div>
                    <span className="font-body-sm text-body-sm text-text-muted block">
                      {bi(
                        "Listen to the native pronunciation and type the exact word below",
                        "Nghe audio phát âm bản xứ và gõ lại chính xác từ vựng vào ô bên dưới"
                      )}
                    </span>
                  </div>
                ) : (
                  <div>
                    <span className="font-label-sm text-label-sm font-semibold text-text-muted">
                      {bi("Meaning:", "Nghĩa tiếng Việt:")}
                    </span>
                    <h3 className="font-headline-lg text-headline-lg text-accent-forest font-extrabold mt-1">
                      {currentCard.meaning}
                    </h3>
                    {currentCard.exampleVi && (
                      <p className="font-body-sm text-body-sm text-text-muted italic mt-1.5">"{currentCard.exampleVi}"</p>
                    )}
                  </div>
                )}
              </div>

              <form onSubmit={handleTypingSubmit} className="space-y-4">
                <input
                  type="text"
                  autoFocus
                  required
                  value={typedInput}
                  onChange={(e) => setTypedInput(e.target.value)}
                  placeholder={bi("Type the English word here...", "Gõ từ tiếng Anh vào đây...")}
                  className="w-full h-14 px-6 text-center rounded-full bg-surface-canvas border-2 border-hairline-border text-xl font-bold tracking-wide focus:bg-surface-card focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container text-accent-forest"
                />

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => useHint()}
                    disabled={currentCard.srsLevel >= 3}
                    className="font-label-md text-label-md font-bold text-secondary inline-flex items-center gap-1.5 hover:underline disabled:opacity-40"
                  >
                    <span className="material-symbols-outlined text-[18px]">lightbulb</span>
                    <span>
                      {currentCard.srsLevel >= 3
                        ? bi("Hints locked (Lv.3+)", "Khóa gợi ý (Lv.3+)")
                        : bi(
                            `Letter hint (${currentCard.word.substring(0, session.hintsUsed + 1)}...)`,
                            `Gợi ý ký tự (${currentCard.word.substring(0, session.hintsUsed + 1)}...)`
                          )}
                    </span>
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-accent-forest hover:bg-primary-container text-on-primary hover:text-accent-forest font-label-md text-label-md font-bold inline-flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <span>{bi("Check", "Kiểm tra")}</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 6. MIXED MODE STAGE */}
          {session.mode === "mixed" && currentCard && (
            <div className="space-y-6 text-center max-w-xl mx-auto">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-label-sm text-label-sm font-bold bg-secondary-container/60 text-on-secondary-container">
                <span className="material-symbols-outlined text-[16px]">shuffle</span>
                <span>
                  {bi("Mixed format: ", "Định dạng xen kẽ: ")}
                  {mixedSubMode === "quiz"
                    ? bi("4-Choice Quiz", "Trắc nghiệm 4 đáp án")
                    : mixedSubMode === "typing"
                    ? bi("Context Typing", "Gõ từ ngữ cảnh")
                    : mixedSubMode === "listening"
                    ? bi("Listening Dictation", "Nghe chép chính tả")
                    : bi("Reflex Flashcard", "Flashcard phản xạ")}
                </span>
              </div>

              {mixedSubMode === "quiz" && (
                <div className="space-y-4">
                  <h3 className="font-headline-lg text-headline-lg text-accent-forest font-extrabold">
                    {currentCard.word}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {quizOptions.map((opt, idx) => (
                      <button
                        key={`${opt.id}_${idx}`}
                        onClick={() => answerQuestion(opt.id === currentCard.id, { userAnswer: opt.meaning })}
                        className="p-4 rounded-2xl border-2 border-hairline-border bg-surface-card hover:border-primary-container hover:bg-surface-container-low transition-all text-left flex items-center justify-between"
                      >
                        <span className="font-body-md text-body-md font-semibold text-accent-forest">
                          {opt.meaning}
                        </span>
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-surface-subtle text-text-muted">
                          [{idx + 1}]
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {mixedSubMode === "typing" && (
                <form onSubmit={handleTypingSubmit} className="space-y-4 max-w-md mx-auto">
                  <div className="p-4 rounded-2xl bg-surface-canvas border border-hairline-border font-headline-sm text-headline-sm font-bold text-accent-forest">
                    {currentCard.meaning}
                  </div>
                  <input
                    type="text"
                    autoFocus
                    required
                    value={typedInput}
                    onChange={(e) => setTypedInput(e.target.value)}
                    placeholder={bi("Type the matching English word...", "Gõ từ tiếng Anh tương ứng...")}
                    className="w-full h-14 px-6 text-center rounded-full bg-surface-canvas border-2 border-hairline-border text-xl font-bold tracking-wide focus:bg-surface-card focus:outline-none focus:border-primary-container"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-accent-forest hover:bg-primary-container text-on-primary hover:text-accent-forest font-label-md text-label-md font-bold transition-colors"
                  >
                    {bi("Check Answer", "Kiểm tra đáp án")}
                  </button>
                </form>
              )}

              {mixedSubMode === "listening" && (
                <form onSubmit={handleTypingSubmit} className="space-y-4 max-w-md mx-auto">
                  <button
                    type="button"
                    onClick={() => soundFX.speak(currentCard.word, "en-US")}
                    className="px-6 py-3 rounded-full bg-accent-forest hover:bg-primary-container text-on-primary hover:text-accent-forest font-label-md text-label-md font-bold inline-flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[20px]">volume_up</span>
                    <span>{bi("Play Audio", "Nghe phát âm")}</span>
                  </button>
                  <input
                    type="text"
                    autoFocus
                    required
                    value={typedInput}
                    onChange={(e) => setTypedInput(e.target.value)}
                    placeholder={bi("Type the word you heard...", "Gõ từ bạn vừa nghe được...")}
                    className="w-full h-14 px-6 text-center rounded-full bg-surface-canvas border-2 border-hairline-border text-xl font-bold tracking-wide focus:bg-surface-card focus:outline-none focus:border-primary-container"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-accent-forest hover:bg-primary-container text-on-primary hover:text-accent-forest font-label-md text-label-md font-bold transition-colors"
                  >
                    {bi("Check", "Kiểm tra")}
                  </button>
                </form>
              )}

              {mixedSubMode === "flashcard" && (
                <div className="space-y-4 max-w-md mx-auto">
                  <div className="p-8 rounded-[24px] bg-surface-canvas border border-hairline-border space-y-2">
                    <h3 className="font-headline-lg text-headline-lg font-bold text-accent-forest">
                      {currentCard.word}
                    </h3>
                    <p className="font-body-md text-body-md text-primary font-semibold">{currentCard.meaning}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => answerQuestion(false)}
                      className="py-3 rounded-full bg-surface-card border-2 border-error/30 text-error hover:bg-error-container font-label-md text-label-md font-bold"
                    >
                      {bi("Still Learning", "Chưa thuộc")}
                    </button>
                    <button
                      onClick={() => answerQuestion(true)}
                      className="py-3 rounded-full bg-accent-forest hover:bg-primary-container text-on-primary hover:text-accent-forest font-label-md text-label-md font-bold"
                    >
                      {bi("Got It", "Đã nhớ")}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. FINISHED SESSION RESULT SCREEN */}
      {/* ========================================================================= */}
      {!isSelectingMode && !pendingSetupMode && session && session.isFinished && (
        <div className="bg-surface-card rounded-[28px] p-6 sm:p-10 border border-hairline-border shadow-xl space-y-6 text-center max-w-4xl mx-auto animate-in fade-in">
          <div className="w-20 h-20 rounded-full bg-primary-container text-accent-forest flex items-center justify-center mx-auto shadow-md">
            <span className="material-symbols-outlined text-[40px]">trophy</span>
          </div>

          <div>
            <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider text-primary">
              {localizedModes.find((m) => m.id === session.mode)?.name} • {bi("COMPLETED", "HOÀN THÀNH")}
            </span>
            <h2 className="font-headline-lg text-headline-lg text-accent-forest font-extrabold tracking-tight mt-1">
              {bi("Reflex Session Complete!", "Ván đấu phản xạ hoàn tất!")}
            </h2>
            <p className="font-body-sm text-body-sm text-text-muted mt-1">
              {session.correctCount >= session.wrongCount
                ? bi(
                    "Awesome! Your recall speed and accuracy are impressive.",
                    "Xuất sắc! Tốc độ phản xạ và độ chính xác của bạn rất ấn tượng."
                  )
                : bi(
                    "Keep practicing to strengthen your vocabulary memory pathways!",
                    "Tiếp tục luyện tập thêm để củng cố nơ-ron liên kết từ vựng nhé!"
                  )}
            </p>
          </div>

          {/* Metrics 4-Box Grid */}
          <div className="grid grid-cols-4 gap-2.5">
            <div className="p-3.5 rounded-2xl bg-surface-canvas border border-hairline-border">
              <span className="font-label-sm text-[11px] text-text-muted font-semibold">
                {bi("Accuracy", "Chính xác")}
              </span>
              <div className="font-stat-counter text-headline-md text-accent-forest font-extrabold mt-0.5">
                {accuracyPercent}%
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-secondary-container/40 border border-secondary-container">
              <span className="font-label-sm text-[11px] text-on-secondary-container font-semibold">
                {bi("Correct", "Đúng")}
              </span>
              <div className="font-stat-counter text-headline-md text-primary font-extrabold mt-0.5">
                {session.correctCount}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-surface-canvas border border-hairline-border">
              <span className="font-label-sm text-[11px] text-text-muted font-semibold">Combo</span>
              <div className="font-stat-counter text-headline-md text-accent-forest font-extrabold mt-0.5">
                {session.maxCombo} 🔥
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-secondary-container/60 border border-secondary-container">
              <span className="font-label-sm text-[11px] text-on-secondary-container font-semibold">
                {bi("Coins", "Xu nhận")}
              </span>
              <div className="font-stat-counter text-headline-md text-secondary font-extrabold mt-0.5">
                +{session.sessionCoins} 🪙
              </div>
            </div>
          </div>

          {/* Detailed Post-Session Review Table (Correct / Wrong / SRS Changes) */}
          <SessionReviewTable
            results={session.results || []}
            wrongCardsCount={session.wrongCards?.length || 0}
            onRetryWrongCards={handleRetryWrongCards}
          />

          {/* Action Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => handleLaunchGame(activeMode, selectedDeckId)}
              className="flex-1 py-3 px-5 rounded-full bg-accent-forest hover:bg-primary-container text-on-primary hover:text-accent-forest font-label-md text-label-md font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">replay</span>
              <span>{bi("Play Again", "Chơi lại ván mới")}</span>
            </button>
            <button
              onClick={() => setIsSelectingMode(true)}
              className="flex-1 py-3 px-5 rounded-full bg-surface-subtle hover:bg-surface-canvas text-accent-forest font-label-md text-label-md font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-hairline-border"
            >
              <span className="material-symbols-outlined text-[18px]">sports_esports</span>
              <span>{bi("Switch Mode", "Chọn chế độ khác")}</span>
            </button>
            <Link href="/" className="flex-1">
              <button className="w-full py-3 px-5 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-md text-label-md font-bold transition-colors border border-hairline-border cursor-pointer">
                {bi("Back to Overview", "Về Dashboard")}
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GamesHubPage() {
  return (
    <React.Suspense
      fallback={
        <div className="py-20 text-center text-text-muted font-mono text-body-sm">
          Loading Reflex Practice Arena...
        </div>
      }
    >
      <GamesHubContent />
    </React.Suspense>
  );
}
