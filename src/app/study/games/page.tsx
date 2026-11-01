"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import confetti from "canvas-confetti";
import {
  Gamepad2,
  Clock,
  Heart,
  Volume2,
  Sparkles,
  ArrowLeft,
  Flame,
  RotateCcw,
  Trophy,
  Check,
  X,
  Coins,
  Lightbulb,
  HelpCircle,
  Zap,
  RotateCw,
  Layers,
  BookOpen,
  AlertCircle,
  Play,
  ChevronDown,
  CheckCircle2,
  Snail,
  Eye,
} from "lucide-react";
import { CardItem, GameMode, useGameStore } from "@/lib/store/use-game-store";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { soundFX } from "@/lib/audio";
import { CustomDropdown, DropdownOption } from "@/components/ui/custom-dropdown";
import { KeyboardBadge } from "@/components/ui/keyboard-badge";
import { isAnswerCorrect, normalizeAnswer } from "@/lib/grammar-utils";

const CORE_GAME_MODES: {
  id: GameMode;
  name: string;
  badge: string;
  desc: string;
  rewardCoins: number;
}[] = [
  {
    id: "flashcard",
    name: "Flashcard phản xạ",
    badge: "+5 Xu",
    desc: "Lật thẻ và đánh giá khả năng ghi nhớ siêu tốc",
    rewardCoins: 5,
  },
  {
    id: "quiz",
    name: "Trắc nghiệm 4 đáp án",
    badge: "+10 Xu",
    desc: "Chọn nhanh 1 trong 4 nghĩa tiếng Việt chính xác",
    rewardCoins: 10,
  },
  {
    id: "matching",
    name: "Nối từ nhanh",
    badge: "+10 Xu",
    desc: "Ghép các cặp từ tiếng Anh và nghĩa tiếng Việt tương ứng",
    rewardCoins: 10,
  },
  {
    id: "typing",
    name: "Gõ từ ngữ cảnh",
    badge: "+10 Xu",
    desc: "Đọc nghĩa tiếng Việt và gõ lại chính xác từ vựng",
    rewardCoins: 10,
  },
  {
    id: "listening",
    name: "Nghe viết chính tả",
    badge: "+15 Xu",
    desc: "Nghe audio phát âm bản xứ và gõ lại từ vựng",
    rewardCoins: 15,
  },
  {
    id: "mixed",
    name: "Thử thách xen kẽ",
    badge: "+20 Xu",
    desc: "Luyện phản xạ kết hợp xen kẽ cả 4 hình thức thử thách",
    rewardCoins: 20,
  },
];

function GamesHubContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Mode from URL query (fallback to quiz)
  const initialMode = (searchParams.get("mode") as GameMode) || "quiz";
  const initialDeckId = searchParams.get("deckId") || "all";

  const {
    session,
    startSession,
    answerQuestion,
    useHint,
    tickTimer,
    loseLife,
    finishSession,
  } = useGameStore();

  const { decks } = useSrsSaver();

  const [activeMode, setActiveMode] = React.useState<GameMode>(
    CORE_GAME_MODES.some((m) => m.id === initialMode) ? initialMode : "quiz"
  );
  const [selectedDeckId, setSelectedDeckId] = React.useState<string>(initialDeckId);
  const [isSelectingMode, setIsSelectingMode] = React.useState<boolean>(
    !searchParams.get("mode")
  );

  // Audio speed for Listening mode: 1.0x vs 0.8x
  const [audioSpeed, setAudioSpeed] = React.useState<number>(1.0);

  // Flashcard mode state
  const [isFlashcardFlipped, setIsFlashcardFlipped] = React.useState(false);

  // Typing & Listening input
  const [typedInput, setTypedInput] = React.useState("");

  // Global cards pool from all decks (guarantees distractors & fallback)
  const allGlobalCards = React.useMemo(() => {
    return decks.flatMap((d) => d.cards);
  }, [decks]);

  // Current selected deck cards
  const currentDeckCards = React.useMemo(() => {
    if (selectedDeckId === "all") return allGlobalCards;
    const target = decks.find((d) => d.id === selectedDeckId);
    return target ? target.cards : allGlobalCards;
  }, [decks, selectedDeckId, allGlobalCards]);

  // Sync state if URL query params change
  React.useEffect(() => {
    const paramMode = searchParams.get("mode") as GameMode;
    const paramDeck = searchParams.get("deckId");
    if (paramMode && CORE_GAME_MODES.some((m) => m.id === paramMode)) {
      setActiveMode(paramMode);
      setIsSelectingMode(false);
    }
    if (paramDeck) {
      setSelectedDeckId(paramDeck);
    }
  }, [searchParams]);

  // Launch a new game session with chosen mode and deck
  const handleLaunchGame = React.useCallback(
    (
      modeToLaunch: GameMode,
      deckIdToUse: string = selectedDeckId,
      customCards?: CardItem[]
    ) => {
      setActiveMode(modeToLaunch);
      setSelectedDeckId(deckIdToUse);
      setIsSelectingMode(false);
      setTypedInput("");
      setIsFlashcardFlipped(false);

      // Determine cards pool
      let pool = customCards || allGlobalCards;
      if (!customCards && deckIdToUse !== "all") {
        const found = decks.find((d) => d.id === deckIdToUse);
        if (found && found.cards.length > 0) {
          pool = found.cards;
        }
      }

      if (pool.length === 0) {
        return;
      }

      // Shuffle pool
      const shuffled = [...pool].sort(() => 0.5 - Math.random());

      // In matching mode, if pool < 4, pad with global cards to have at least 4 pairs
      let selectedQuestions: CardItem[] = [];
      if (modeToLaunch === "matching") {
        if (shuffled.length >= 8) {
          selectedQuestions = shuffled.slice(0, 8);
        } else if (shuffled.length >= 4) {
          selectedQuestions = shuffled.slice(0, shuffled.length);
        } else {
          // Pad with global cards
          const seen = new Set(shuffled.map((c) => c.id));
          const padding = allGlobalCards.filter((c) => !seen.has(c.id)).slice(0, 4 - shuffled.length);
          selectedQuestions = [...shuffled, ...padding];
        }
      } else {
        selectedQuestions = shuffled.slice(0, Math.min(shuffled.length, 8));
      }

      startSession(modeToLaunch, selectedQuestions);

      // Update URL shallowly
      router.replace(`/study/games?mode=${modeToLaunch}&deckId=${deckIdToUse}`, { scroll: false });
    },
    [allGlobalCards, decks, selectedDeckId, startSession, router]
  );

  // Mount effect: Start session if mode is specified in URL query
  React.useEffect(() => {
    const paramMode = searchParams.get("mode") as GameMode | null;
    if (paramMode && CORE_GAME_MODES.some((m) => m.id === paramMode)) {
      handleLaunchGame(paramMode, selectedDeckId);
    } else if (!session) {
      setIsSelectingMode(true);
    }
  }, []);

  // Keyboard shortcut listener (1-6) when choosing mode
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
      if (keyMap[e.key]) {
        e.preventDefault();
        handleLaunchGame(keyMap[e.key], selectedDeckId);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSelectingMode, handleLaunchGame, selectedDeckId]);

  // --------------------------------------------------------------------------
  // TIMER SAFETY: 30s COUNTDOWN FOR TIMED MODES (QUIZ, MATCHING)
  // Dependencies are stable, interval runs cleanly without restart jitter
  // --------------------------------------------------------------------------
  React.useEffect(() => {
    if (!session || session.isFinished) return;
    if (session.mode === "quiz" || session.mode === "matching") {
      const interval = setInterval(() => {
        tickTimer();
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [session?.isFinished, session?.mode, tickTimer]);

  const currentCard = session?.questions[session?.currentIndex ?? 0];

  // Auto-reset input & flip states when card index changes
  React.useEffect(() => {
    setTypedInput("");
    setIsFlashcardFlipped(false);
  }, [session?.currentIndex, session?.mode]);

  // Auto pronunciation when card appears in Listening mode
  React.useEffect(() => {
    if (session && !session.isFinished && session.mode === "listening" && currentCard) {
      soundFX.speak(currentCard.word, "en-US", audioSpeed);
    }
  }, [session?.currentIndex, session?.mode, currentCard, audioSpeed, session?.isFinished]);

  // --------------------------------------------------------------------------
  // 1. FLASHCARD MODE LOGIC
  // --------------------------------------------------------------------------
  React.useEffect(() => {
    if (session?.mode !== "flashcard" || session.isFinished) return;

    const handleFlashcardKeyDown = (e: KeyboardEvent) => {
      // Bỏ qua nếu đang nhập liệu trong input/textarea
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;

      // Space or Enter to flip (ngăn chặn page cuộn xuống)
      if (e.code === "Space" || e.key === " " || e.code === "Enter") {
        e.preventDefault();
        setIsFlashcardFlipped((prev) => !prev);
        return;
      }
      // 1: Chưa nhớ rõ, 2: Đã thuộc (chỉ cho phép khi ĐÃ lật thẻ)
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

  // --------------------------------------------------------------------------
  // 2. QUIZ MODE LOGIC (4 OPTIONS WITH PADDED DISTRACTORS)
  // Guarantees 4 distinct options from global pool if current deck is small
  // --------------------------------------------------------------------------
  const quizOptions = React.useMemo(() => {
    if (!currentCard) return [];
    const distractors: CardItem[] = [];
    const seenMeanings = new Set<string>([normalizeAnswer(currentCard.meaning)]);

    // Draw distractors from all global cards to guarantee 4 unique options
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

  // Quiz keyboard shortcuts (1, 2, 3, 4)
  React.useEffect(() => {
    if (session?.mode !== "quiz" || session.isFinished) return;

    const handleQuizKeyDown = (e: KeyboardEvent) => {
      const keyMap: Record<string, number> = { "1": 0, "2": 1, "3": 2, "4": 3 };
      if (keyMap[e.key] !== undefined && quizOptions[keyMap[e.key]]) {
        e.preventDefault();
        const selected = quizOptions[keyMap[e.key]];
        answerQuestion(selected.id === currentCard?.id);
      }
    };

    window.addEventListener("keydown", handleQuizKeyDown);
    return () => window.removeEventListener("keydown", handleQuizKeyDown);
  }, [session?.mode, session?.isFinished, quizOptions, currentCard, answerQuestion]);

  // --------------------------------------------------------------------------
  // 3. MATCHING MODE LOGIC (ADAPTIVE PAIR COUNT)
  // --------------------------------------------------------------------------
  const [selectedEnglishId, setSelectedEnglishId] = React.useState<string | null>(null);
  const [selectedMeaningId, setSelectedMeaningId] = React.useState<string | null>(null);
  const [matchedIds, setMatchedIds] = React.useState<string[]>([]);

  // Reset matching selections on session start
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
      answerQuestion(true);

      // Finish session when all pairs matched
      if (nextMatched.length >= totalPairs) {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
        finishSession();
      }
    } else {
      soundFX.playWrong();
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

  // --------------------------------------------------------------------------
  // 4 & 5. TYPING & LISTENING LOGIC
  // --------------------------------------------------------------------------
  const handleTypingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCard || !typedInput.trim()) return;

    const isMatch = isAnswerCorrect(typedInput, currentCard.word);
    answerQuestion(isMatch);
    setTypedInput("");
  };

  // --------------------------------------------------------------------------
  // 6. MIXED MODE SUB-QUESTION FORMAT GENERATOR
  // --------------------------------------------------------------------------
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

  // --------------------------------------------------------------------------
  // --------------------------------------------------------------------------
  // 7. END-OF-GAME: RETRY WRONG ANSWERS IMMEDIATELY
  // --------------------------------------------------------------------------
  const handleRetryWrongCards = () => {
    if (!session || !session.wrongCards || session.wrongCards.length === 0) return;
    soundFX.playClick();
    handleLaunchGame(activeMode, selectedDeckId, session.wrongCards);
  };

  // Calculate Accuracy
  const accuracyPercent = React.useMemo(() => {
    if (!session) return 100;
    const total = session.correctCount + session.wrongCount;
    if (total === 0) return 100;
    return Math.round((session.correctCount / total) * 100);
  }, [session?.correctCount, session?.wrongCount]);

  return (
    <div className="space-y-8 select-none">
      {/* ========================================================================= */}
      {/* HEADER: TITLE, DECK SELECTOR & MODE TABS */}
      {/* ========================================================================= */}
      <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300/80 shadow-2xs">
                Ôn tập từ vựng • 6 Chế độ
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border border-amber-300/80 shadow-2xs">
                <Flame className="h-3.5 w-3.5 text-amber-500 fill-amber-500 animate-pulse" />
                <span>Combo x{session?.combo || 0}</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white mt-1">
              Phòng ôn tập từ vựng
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
              Rèn luyện trí nhớ tức thời, phản xạ từ vựng tiếng Anh qua 6 chế độ game tương tác và tích lũy Xu thưởng.
            </p>
          </div>

          {/* DECK SELECTOR DROPDOWN */}
          <div className="flex items-center gap-2 self-start lg:self-auto">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">Bộ từ:</span>
            <CustomDropdown
              value={selectedDeckId}
              onChange={(val) => handleLaunchGame(activeMode, val)}
              options={[
                { value: "all", label: `Tất cả bộ từ (${allGlobalCards.length} từ)` },
                ...decks.map((d) => ({
                  value: d.id,
                  label: `${d.name} (${d.cards.length} từ)`,
                })),
              ]}
              className="w-56 sm:w-64"
            />
          </div>
        </div>

        {/* 6 CORE MODE SELECTOR TABS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
          {CORE_GAME_MODES.map((m) => {
            const isActive = activeMode === m.id && !isSelectingMode;
            return (
              <button
                key={m.id}
                onClick={() => handleLaunchGame(m.id, selectedDeckId)}
                className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between shadow-2xs group cursor-pointer ${
                  isActive
                    ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-bold ring-2 ring-emerald-500/30"
                    : "bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/80 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                <div className="flex items-center justify-between gap-1 w-full">
                  <span className="text-xs font-extrabold truncate">{m.name}</span>
                  <span
                    className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {m.badge}
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-1 font-normal">
                  {m.desc}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODE SELECTION SCREEN (WHEN USER OPENS REVIEW HUB DIRECTLY) */}
      {/* ========================================================================= */}
      {isSelectingMode && currentDeckCards.length > 0 && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-xl space-y-6 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Sẵn sàng ôn tập
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  Đang chọn: <strong className="text-slate-800 dark:text-slate-200">{currentDeckCards.length}</strong> từ
                </span>
              </div>
              <h2 className="text-2xl font-black font-display text-slate-900 dark:text-white mt-1">
                Chọn chế độ game ôn tập
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                Nhấp vào chế độ bạn muốn chơi để vào ôn tập ngay lập tức.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {CORE_GAME_MODES.map((m, idx) => (
              <button
                key={m.id}
                onClick={() => handleLaunchGame(m.id, selectedDeckId)}
                className="group p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/60 dark:bg-[#161F30] hover:bg-white dark:hover:bg-slate-800 hover:border-emerald-500/80 dark:hover:border-emerald-500/80 transition-all duration-200 text-left flex flex-col justify-between shadow-2xs hover:shadow-md hover:-translate-y-0.5 cursor-pointer relative"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {m.name}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        {m.badge}
                      </span>
                      <KeyboardBadge shortcut={String(idx + 1)} className="opacity-70 group-hover:opacity-100" />
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {m.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  <span>Vào ôn tập ngay</span>
                  <Play className="h-3.5 w-3.5 fill-current group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>

          <div className="text-center text-xs text-slate-400 font-mono pt-1">
            Mẹo: Nhấn phím <strong className="text-slate-600 dark:text-slate-300">[1]</strong> đến{" "}
            <strong className="text-slate-600 dark:text-slate-300">[6]</strong> trên bàn phím để chọn nhanh
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* EMPTY DECK STATE (IF SELECTED DECK HAS 0 CARDS) */}
      {/* ========================================================================= */}
      {currentDeckCards.length === 0 && (
        <div className="p-8 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 text-center space-y-4 shadow-sm">
          <div className="h-14 w-14 mx-auto rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 flex items-center justify-center">
            <AlertCircle className="h-7 w-7" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Bộ từ này chưa có từ vựng nào
            </h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Vui lòng chuyển sang bộ từ khác hoặc nạp thêm thẻ từ vựng vào bộ để trải nghiệm các chế độ minigame phản xạ.
            </p>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => handleLaunchGame(activeMode, "all")}
              className="btn-tactile-primary py-2 px-4 text-xs"
            >
              Chọn "Tất cả bộ từ"
            </button>
            <Link href="/decks">
              <button className="btn-tactile-secondary py-2 px-4 text-xs">
                Đến Kho từ vựng
              </button>
            </Link>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ACTIVE GAME PLAY AREA */}
      {/* ========================================================================= */}
      {currentDeckCards.length > 0 && !isSelectingMode && session && !session.isFinished && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-xl space-y-6 relative overflow-hidden">
          {/* Status HUD Bar */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {CORE_GAME_MODES.find((m) => m.id === session.mode)?.name}
              </span>
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                Câu <strong className="text-emerald-600">{session.currentIndex + 1}</strong> /{" "}
                {session.questions.length}
              </span>
              <button
                onClick={() => setIsSelectingMode(true)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                title="Đổi sang chế độ khác"
              >
                Đổi chế độ
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* 30s Countdown Clock for Quiz & Matching */}
              {(session.mode === "quiz" || session.mode === "matching") && (
                <div
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-mono font-bold border transition-colors ${
                    session.timeRemaining <= 5
                      ? "bg-rose-50 text-rose-600 border-rose-300 animate-pulse"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  <span className="tabular-nums">{session.timeRemaining}s</span>
                </div>
              )}

              {/* 5 Lives Hearts for Matching */}
              {session.mode === "matching" && (
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Heart
                      key={i}
                      className={`h-4 w-4 ${
                        i < session.lives
                          ? "text-rose-500 fill-current"
                          : "text-slate-300 dark:text-slate-700"
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Coins Earned Counter */}
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-300/80 text-amber-800 dark:text-amber-200 font-mono text-xs font-bold shadow-2xs">
                <Coins className="h-3.5 w-3.5 text-amber-500" />
                <span className="tabular-nums">+{session.sessionCoins} Xu</span>
              </div>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* 1. CHẾ ĐỘ FLASHCARD PHẢN XẠ */}
          {/* ===================================================================== */}
          {session.mode === "flashcard" && currentCard && (
            <div className="space-y-6 text-center max-w-xl mx-auto">
              <div
                onClick={() => setIsFlashcardFlipped((prev) => !prev)}
                className="cursor-pointer p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 hover:border-emerald-500 transition-all shadow-sm flex flex-col justify-between min-h-[360px] sm:min-h-[380px] group relative select-none"
              >
                {/* Top Badge */}
                <div className="flex items-center justify-between w-full">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600">
                    {isFlashcardFlipped ? "Mặt sau • Nghĩa & Ví dụ" : "Mặt trước • Từ vựng"}
                  </div>
                </div>

                {/* Center Content */}
                <div className="my-auto py-4">
                  {!isFlashcardFlipped ? (
                    <div className="space-y-3">
                      <h2 className="text-4xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight">
                        {currentCard.word}
                      </h2>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-sm font-mono text-emerald-600 font-semibold">
                          {currentCard.phoneticIpa}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            soundFX.speak(currentCard.word, "en-US");
                          }}
                          className="h-8 w-8 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 flex items-center justify-center transition-colors shadow-2xs"
                          title="Nghe phát âm"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-in fade-in">
                      <h3 className="text-2xl sm:text-3xl font-black font-display text-emerald-700 dark:text-emerald-300">
                        {currentCard.meaning}
                      </h3>
                      {currentCard.exampleEn && (
                        <div className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-3 border-t border-slate-200/60 dark:border-slate-800 max-w-md mx-auto">
                          <p className="italic font-medium">"{currentCard.exampleEn}"</p>
                          {currentCard.exampleVi && (
                            <p className="text-slate-400">• {currentCard.exampleVi}</p>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons: Strict Progressive Disclosure */}
              {!isFlashcardFlipped ? (
                <div className="flex items-center justify-center animate-in fade-in duration-150">
                  <button
                    onClick={() => setIsFlashcardFlipped(true)}
                    className="btn-tactile-secondary py-3.5 px-8 text-xs sm:text-sm font-bold inline-flex items-center gap-2 hover:border-emerald-500 shadow-xs"
                  >
                    <RotateCw className="h-4 w-4 text-emerald-600" />
                    <span>Lật xem nghĩa</span>
                    <KeyboardBadge shortcut="Space" className="ml-1" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 max-w-md mx-auto animate-in fade-in slide-in-from-bottom-2 duration-200">
                  <button
                    onClick={() => answerQuestion(false)}
                    className="btn-tactile-secondary py-3.5 px-5 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-rose-600 border-rose-200 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-950/30"
                  >
                    <X className="h-4 w-4" />
                    <span>Chưa thuộc</span>
                    <KeyboardBadge shortcut="1" className="ml-1" />
                  </button>

                  <button
                    onClick={() => answerQuestion(true)}
                    className="btn-tactile-primary py-3.5 px-6 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2"
                  >
                    <Check className="h-4 w-4" />
                    <span>Đã nhớ (+5 Xu)</span>
                    <KeyboardBadge shortcut="2" className="bg-emerald-900/60 text-emerald-100 border-emerald-500/60 ml-1" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ===================================================================== */}
          {/* 2. CHẾ ĐỘ TRẮC NGHIỆM 4 ĐÁP ÁN (QUIZ) */}
          {/* ===================================================================== */}
          {session.mode === "quiz" && currentCard && (
            <div className="space-y-6 text-center max-w-2xl mx-auto">
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Penalty Shootout • Chọn 1 trong 4 đáp án đúng
                </span>
                <h2 className="text-4xl font-black font-display text-slate-900 dark:text-white tracking-tight">
                  {currentCard.word}
                </h2>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs font-mono text-emerald-600 font-semibold">
                    {currentCard.phoneticIpa}
                  </span>
                  <button
                    onClick={() => soundFX.speak(currentCard.word, "en-US")}
                    className="h-6 w-6 rounded-lg text-slate-400 hover:text-emerald-600 flex items-center justify-center"
                    title="Nghe phát âm"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                {currentCard.exampleEn && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic pt-1">
                    "{currentCard.exampleEn}"
                  </p>
                )}
              </div>

              {/* 4 Đáp án trắc nghiệm gắn phím tắt 1..4 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {quizOptions.map((opt, idx) => (
                  <button
                    key={`${opt.id}_${idx}`}
                    onClick={() => answerQuestion(opt.id === currentCard.id)}
                    className="p-4 rounded-2xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-[#161F30] hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 transition-all text-left flex items-center justify-between group active:scale-98 shadow-xs"
                  >
                    <span className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
                      {opt.meaning}
                    </span>
                    <KeyboardBadge shortcut={String(idx + 1)} className="ml-2 flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* 3. CHẾ ĐỘ NỐI TỪ NHANH (MATCHING) */}
          {/* ===================================================================== */}
          {session.mode === "matching" && (
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="text-xs text-center text-slate-500 dark:text-slate-400">
                Ghép từ tiếng Anh ở cột trái với nghĩa tiếng Việt ở cột phải. Bạn có 5 Trái tim mạng sống.
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {/* Cột từ tiếng Anh */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-bold text-slate-400 uppercase text-center pb-1">
                    Tiếng Anh ({matchingTerms.terms.length - matchedIds.length} cặp còn lại)
                  </div>
                  {matchingTerms.terms.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isSelected = selectedEnglishId === item.id;
                    if (isMatched) return null;

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleMatchSelect("en", item.id)}
                        className={`w-full p-3.5 rounded-2xl border text-xs sm:text-sm font-bold text-left transition-all ${
                          isSelected
                            ? "bg-emerald-600 text-white border-b-4 border-emerald-800 shadow-md"
                            : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100 text-slate-800 dark:text-slate-200 shadow-xs"
                        }`}
                      >
                        {item.word}
                      </button>
                    );
                  })}
                </div>

                {/* Cột nghĩa tiếng Việt */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-bold text-slate-400 uppercase text-center pb-1">
                    Nghĩa Tiếng Việt
                  </div>
                  {matchingTerms.meanings.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isSelected = selectedMeaningId === item.id;
                    if (isMatched) return null;

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleMatchSelect("vi", item.id)}
                        className={`w-full p-3.5 rounded-2xl border text-xs sm:text-sm font-semibold text-left transition-all ${
                          isSelected
                            ? "bg-emerald-600 text-white border-b-4 border-emerald-800 shadow-md"
                            : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100 text-slate-800 dark:text-slate-200 shadow-xs"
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

          {/* ===================================================================== */}
          {/* 4 & 5. CHẾ ĐỘ GÕ TỪ (TYPING) & NGHE VIẾT (LISTENING) */}
          {/* ===================================================================== */}
          {(session.mode === "typing" || session.mode === "listening") && currentCard && (
            <div className="space-y-6 text-center max-w-lg mx-auto">
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
                {session.mode === "listening" ? (
                  <div className="py-2 space-y-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => soundFX.speak(currentCard.word, "en-US", audioSpeed)}
                        className="btn-tactile-primary py-3 px-6 text-xs inline-flex items-center gap-2"
                      >
                        <Volume2 className="h-5 w-5" />
                        <span>Phát âm ({audioSpeed}x)</span>
                      </button>

                      {/* Speed Toggle */}
                      <button
                        onClick={() => setAudioSpeed((s) => (s === 1.0 ? 0.8 : 1.0))}
                        className="btn-tactile-secondary py-3 px-3.5 text-xs inline-flex items-center gap-1 font-mono"
                        title="Đổi tốc độ đọc audio"
                      >
                        <Snail className="h-4 w-4 text-amber-500" />
                        <span>{audioSpeed}x</span>
                      </button>
                    </div>

                    <span className="text-xs text-slate-500 block">
                      Nghe kỹ phát âm bản ngữ và gõ lại chính xác từ vựng vào ô bên dưới
                    </span>
                  </div>
                ) : (
                  <div>
                    <span className="text-xs font-semibold text-slate-400">Nghĩa tiếng Việt:</span>
                    <h3 className="text-2xl font-black font-display text-emerald-700 dark:text-emerald-300 mt-1">
                      {currentCard.meaning}
                    </h3>
                    {currentCard.exampleVi && (
                      <p className="text-xs text-slate-500 italic mt-1.5">"{currentCard.exampleVi}"</p>
                    )}
                  </div>
                )}
              </div>

              {/* Ô gõ từ vựng với tự động normalize */}
              <form onSubmit={handleTypingSubmit} className="space-y-4">
                <input
                  type="text"
                  autoFocus
                  required
                  value={typedInput}
                  onChange={(e) => setTypedInput(e.target.value)}
                  placeholder="Gõ từ tiếng Anh vào đây..."
                  className="w-full h-14 px-4 text-center rounded-2xl bg-white dark:bg-[#151D2C] border-2 border-emerald-500 text-xl font-bold tracking-wide focus:outline-none focus:ring-4 focus:ring-emerald-500/20 text-slate-900 dark:text-white"
                />

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => useHint()}
                    disabled={currentCard.srsLevel >= 3}
                    className="text-xs font-bold text-amber-700 dark:text-amber-400 inline-flex items-center gap-1.5 hover:underline disabled:opacity-40"
                  >
                    <Lightbulb className="h-4 w-4" />
                    <span>
                      {currentCard.srsLevel >= 3
                        ? "Khóa gợi ý (Lv.3+)"
                        : `Gợi ý chữ cái (${currentCard.word.substring(0, session.hintsUsed + 1)}...)`}
                    </span>
                  </button>

                  <button
                    type="submit"
                    className="btn-tactile-primary py-2.5 px-6 text-xs inline-flex items-center gap-1.5"
                  >
                    <span>Kiểm tra</span>
                    <KeyboardBadge shortcut="Enter" className="bg-emerald-900/60 text-emerald-100 border-emerald-500/60 ml-1" />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ===================================================================== */}
          {/* 6. CHẾ ĐỘ THỬ THÁCH XEN KẼ (MIXED INTERLEAVING GAUNTLET) */}
          {/* ===================================================================== */}
          {session.mode === "mixed" && currentCard && (
            <div className="space-y-6 text-center max-w-xl mx-auto">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-fuchsia-50 dark:bg-fuchsia-950/40 text-fuchsia-800 dark:text-fuchsia-200 border border-fuchsia-300">
                <Zap className="h-3.5 w-3.5 text-fuchsia-600" />
                <span>
                  Định dạng xen kẽ:{" "}
                  {mixedSubMode === "quiz"
                    ? "Trắc nghiệm 4 đáp án"
                    : mixedSubMode === "typing"
                    ? "Gõ từ ngữ cảnh"
                    : mixedSubMode === "listening"
                    ? "Nghe chép chính tả"
                    : "Flashcard phản xạ"}
                </span>
              </div>

              {mixedSubMode === "quiz" && (
                <div className="space-y-4">
                  <h3 className="text-3xl font-black font-display text-slate-900 dark:text-white">
                    {currentCard.word}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {quizOptions.map((opt, idx) => (
                      <button
                        key={`${opt.id}_mix_${idx}`}
                        onClick={() => answerQuestion(opt.id === currentCard.id)}
                        className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#161F30] hover:border-emerald-500 text-xs sm:text-sm font-bold text-left flex items-center justify-between"
                      >
                        <span>{opt.meaning}</span>
                        <KeyboardBadge shortcut={String(idx + 1)} className="ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {mixedSubMode === "typing" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-slate-400">Nghĩa tiếng Việt:</span>
                    <h3 className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                      {currentCard.meaning}
                    </h3>
                  </div>
                  <form onSubmit={handleTypingSubmit} className="space-y-3">
                    <input
                      type="text"
                      autoFocus
                      required
                      value={typedInput}
                      onChange={(e) => setTypedInput(e.target.value)}
                      placeholder="Gõ từ tiếng Anh..."
                      className="w-full h-12 px-4 text-center rounded-xl border-2 border-emerald-500 text-lg font-bold"
                    />
                    <button type="submit" className="btn-tactile-primary py-2.5 px-6 text-xs">
                      Xác nhận gõ đúng
                    </button>
                  </form>
                </div>
              )}

              {mixedSubMode === "listening" && (
                <div className="space-y-4">
                  <button
                    onClick={() => soundFX.speak(currentCard.word, "en-US", audioSpeed)}
                    className="btn-tactile-primary py-3 px-6 text-xs inline-flex items-center gap-2"
                  >
                    <Volume2 className="h-5 w-5" />
                    <span>Nghe audio phát âm</span>
                  </button>
                  <form onSubmit={handleTypingSubmit} className="space-y-3">
                    <input
                      type="text"
                      autoFocus
                      required
                      value={typedInput}
                      onChange={(e) => setTypedInput(e.target.value)}
                      placeholder="Gõ từ bạn vừa nghe..."
                      className="w-full h-12 px-4 text-center rounded-xl border-2 border-emerald-500 text-lg font-bold"
                    />
                    <button type="submit" className="btn-tactile-primary py-2.5 px-6 text-xs">
                      Kiểm tra
                    </button>
                  </form>
                </div>
              )}

              {mixedSubMode === "flashcard" && (
                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <h3 className="text-3xl font-black">{currentCard.word}</h3>
                    <p className="text-xs text-emerald-600 font-mono mt-1">{currentCard.phoneticIpa}</p>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-2">
                      "{currentCard.meaning}"
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => answerQuestion(true)}
                      className="btn-tactile-primary py-3 text-xs"
                    >
                      Tôi đã thuộc (+20 Xu)
                    </button>
                    <button
                      onClick={() => answerQuestion(false)}
                      className="btn-tactile-secondary py-3 text-xs text-rose-600"
                    >
                      Chưa nhớ rõ
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. MÀN HÌNH TỔNG KẾT VÁN ĐẤU (END-OF-GAME SUMMARY SCREEN) */}
      {/* ========================================================================= */}
      {session && session.isFinished && (
        <div className="max-w-xl mx-auto p-8 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-2xl text-center space-y-6 animate-in zoom-in-95">
          <div className="h-16 w-16 mx-auto rounded-3xl bg-amber-50 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/20 border border-amber-300/60">
            <Trophy className="h-9 w-9" />
          </div>

          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600">
              {CORE_GAME_MODES.find((m) => m.id === session.mode)?.name} • Hoàn thành
            </span>
            <h2 className="text-2xl font-black font-display text-slate-900 dark:text-white mt-1">
              Ván đấu phản xạ hoàn tất!
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {session.correctCount >= session.wrongCount
                ? "Xuất sắc! Tốc độ phản xạ và độ chính xác của bạn rất tốt."
                : "Tiếp tục luyện tập thêm để củng cố nơ-ron liên kết từ vựng nhé!"}
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-4 gap-2.5">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
              <span className="text-[11px] text-slate-500 font-semibold">Chính xác</span>
              <div className="text-xl font-black font-mono text-slate-900 dark:text-white mt-0.5">
                {accuracyPercent}%
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
              <span className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">Đúng</span>
              <div className="text-xl font-black font-mono text-emerald-600 mt-0.5">
                {session.correctCount}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
              <span className="text-[11px] text-slate-500 font-semibold">Combo</span>
              <div className="text-xl font-black font-mono text-amber-500 mt-0.5">
                {session.maxCombo} 🔥
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/80">
              <span className="text-[11px] text-amber-800 font-semibold">Xu nhận</span>
              <div className="text-xl font-black font-mono text-amber-700 dark:text-amber-300 mt-0.5">
                +{session.sessionCoins} 🪙
              </div>
            </div>
          </div>

          {/* =================================================================== */}
          {/* DANH SÁCH TỪ SAI & NÚT LUYỆN LẠI NGAY */}
          {/* =================================================================== */}
          {session.wrongCards && session.wrongCards.length > 0 && (
            <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-left space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-800 dark:text-rose-200 flex items-center gap-1.5">
                  <AlertCircle className="h-4 w-4 text-rose-600" />
                  <span>Các từ cần củng cố ({session.wrongCards.length} từ)</span>
                </span>
                <span className="text-[10px] text-rose-600 font-mono">Cần luyện thêm</span>
              </div>

              <div className="divide-y divide-rose-200/50 dark:divide-rose-900/40 max-h-40 overflow-y-auto pr-1">
                {session.wrongCards.map((card) => (
                  <div key={card.id} className="py-2 flex items-center justify-between text-xs">
                    <div>
                      <strong className="text-rose-950 dark:text-rose-100">{card.word}</strong>{" "}
                      <span className="text-rose-700/70 dark:text-rose-300/70 font-mono text-[11px]">
                        {card.phoneticIpa}
                      </span>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{card.meaning}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Nút Luyện lại các từ sai ngay */}
              <button
                onClick={handleRetryWrongCards}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Luyện lại ngay {session.wrongCards.length} từ này</span>
              </button>
            </div>
          )}

          {/* Action Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => handleLaunchGame(activeMode, selectedDeckId)}
              className="btn-tactile-primary flex-1 py-3 text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Chơi lại ván mới</span>
            </button>
            <button
              onClick={() => setIsSelectingMode(true)}
              className="btn-tactile-secondary flex-1 py-3 text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Gamepad2 className="h-4 w-4" />
              <span>Chọn chế độ khác</span>
            </button>
            <Link href="/" className="flex-1">
              <button className="w-full py-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                Về Dashboard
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
        <div className="py-20 text-center text-slate-400 font-mono text-xs">
          Đang tải phòng game phản xạ...
        </div>
      }
    >
      <GamesHubContent />
    </React.Suspense>
  );
}
