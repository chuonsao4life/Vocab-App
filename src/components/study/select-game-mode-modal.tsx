"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Gamepad2,
  Layers,
  Zap,
  CheckCircle2,
  PenTool,
  Headphones,
  Flame,
  X,
  Sparkles,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { GameMode, SessionWordCount, useGameStore } from "@/lib/store/use-game-store";
import { getActiveStudyDecks, useSrsSaver } from "@/lib/store/use-srs-saver";
import { soundFX } from "@/lib/audio";
import { ModalPortal } from "@/components/ui/modal-portal";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { KeyboardBadge } from "@/components/ui/keyboard-badge";
import { useI18n } from "@/lib/i18n";

export interface SelectGameModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDeckId?: string;
}

export interface GameModeOption {
  id: GameMode;
  name: string;
  badge: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  badgeColor: string;
  shortcut: string;
}

export const GAME_MODE_OPTIONS: GameModeOption[] = [
  {
    id: "flashcard",
    name: "Flashcard phản xạ",
    badge: "+5 Xu",
    desc: "Lật thẻ siêu tốc, tự đánh giá mức độ phản xạ và ghi nhớ",
    icon: Layers,
    color: "from-blue-500/15 to-cyan-500/10 text-blue-600 dark:text-blue-400 border-blue-200/80 dark:border-blue-800/60",
    badgeColor: "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",
    shortcut: "1",
  },
  {
    id: "quiz",
    name: "Trắc nghiệm 4 đáp án",
    badge: "+10 Xu",
    desc: "Chọn nhanh 1 trong 4 nghĩa tiếng Việt chuẩn trong 30s",
    icon: CheckCircle2,
    color: "from-emerald-500/15 to-teal-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200/80 dark:border-emerald-800/60",
    badgeColor: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
    shortcut: "2",
  },
  {
    id: "matching",
    name: "Nối từ siêu tốc",
    badge: "+10 Xu",
    desc: "Ghép các cặp từ tiếng Anh và nghĩa tiếng Việt tương ứng",
    icon: Zap,
    color: "from-amber-500/15 to-yellow-500/10 text-amber-600 dark:text-amber-400 border-amber-200/80 dark:border-amber-800/60",
    badgeColor: "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",
    shortcut: "3",
  },
  {
    id: "typing",
    name: "Gõ từ ngữ cảnh",
    badge: "+10 Xu",
    desc: "Đọc ngữ cảnh tiếng Việt và gõ lại chính xác từ vựng",
    icon: PenTool,
    color: "from-violet-500/15 to-purple-500/10 text-violet-600 dark:text-violet-400 border-violet-200/80 dark:border-violet-800/60",
    badgeColor: "bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800",
    shortcut: "4",
  },
  {
    id: "listening",
    name: "Nghe viết chính tả",
    badge: "+15 Xu",
    desc: "Nghe phát âm chuẩn giọng bản xứ và gõ lại từ vựng",
    icon: Headphones,
    color: "from-pink-500/15 to-rose-500/10 text-pink-600 dark:text-pink-400 border-pink-200/80 dark:border-pink-800/60",
    badgeColor: "bg-pink-50 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800",
    shortcut: "5",
  },
  {
    id: "mixed",
    name: "Thử thách xen kẽ",
    badge: "+20 Xu",
    desc: "Luyện phản xạ kết hợp ngẫu nhiên cả 4 hình thức câu hỏi",
    icon: Flame,
    color: "from-orange-500/15 to-amber-500/10 text-orange-600 dark:text-orange-400 border-orange-200/80 dark:border-orange-800/60",
    badgeColor: "bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800",
    shortcut: "6",
  },
];

export function SelectGameModeModal({
  isOpen,
  onClose,
  initialDeckId = "all",
}: SelectGameModeModalProps) {
  const router = useRouter();
  const { bi } = useI18n();
  const { decks: allStoreDecks, enrolledLibraryDeckIds } = useSrsSaver();
  const decks = React.useMemo(
    () => getActiveStudyDecks(allStoreDecks, enrolledLibraryDeckIds),
    [allStoreDecks, enrolledLibraryDeckIds]
  );
  const { preferredSessionSize, setPreferredSessionSize } = useGameStore();
  const resolveInitialDeckId = React.useCallback(
    (candidate: string) => {
      if (candidate === "all") return "all";
      return decks.some((d) => d.id === candidate) ? candidate : "all";
    },
    [decks]
  );
  const [selectedDeckId, setSelectedDeckId] = React.useState<string>(() =>
    resolveInitialDeckId(initialDeckId)
  );
  const [selectedCount, setSelectedCount] = React.useState<SessionWordCount>(
    preferredSessionSize ?? 10
  );
  const [customCount, setCustomCount] = React.useState<string>("");

  const COUNT_PRESETS: SessionWordCount[] = [5, 10, 15, 20, "all"];

  const localizedModes = React.useMemo(
    () => [
      {
        ...GAME_MODE_OPTIONS[0],
        name: bi("Reflex Flashcards", "Flashcard phản xạ"),
        badge: bi("+5 Coins", "+5 Xu"),
        desc: bi(
          "Flip cards rapidly and self-grade your recall speed and memory retention",
          "Lật thẻ siêu tốc, tự đánh giá mức độ phản xạ và ghi nhớ"
        ),
      },
      {
        ...GAME_MODE_OPTIONS[1],
        name: bi("4-Choice Speed Quiz", "Trắc nghiệm 4 đáp án"),
        badge: bi("+10 Coins", "+10 Xu"),
        desc: bi(
          "Pick the right meaning out of 4 choices within 30 seconds",
          "Chọn nhanh 1 trong 4 nghĩa tiếng Việt chuẩn trong 30s"
        ),
      },
      {
        ...GAME_MODE_OPTIONS[2],
        name: bi("Speed Matching", "Nối từ siêu tốc"),
        badge: bi("+10 Coins", "+10 Xu"),
        desc: bi(
          "Pair English words with their matching definitions at top speed",
          "Ghép các cặp từ tiếng Anh và nghĩa tiếng Việt tương ứng"
        ),
      },
      {
        ...GAME_MODE_OPTIONS[3],
        name: bi("Context Typing", "Gõ từ ngữ cảnh"),
        badge: bi("+10 Coins", "+10 Xu"),
        desc: bi(
          "Read the definition cue and type the exact vocabulary word",
          "Đọc ngữ cảnh tiếng Việt và gõ lại chính xác từ vựng"
        ),
      },
      {
        ...GAME_MODE_OPTIONS[4],
        name: bi("Listening Dictation", "Nghe viết chính tả"),
        badge: bi("+15 Coins", "+15 Xu"),
        desc: bi(
          "Listen to native pronunciation and spell the vocabulary word accurately",
          "Nghe phát âm chuẩn giọng bản xứ và gõ lại từ vựng"
        ),
      },
      {
        ...GAME_MODE_OPTIONS[5],
        name: bi("Mixed Challenge", "Thử thách xen kẽ"),
        badge: bi("+20 Coins", "+20 Xu"),
        desc: bi(
          "Train reflexes with a randomized mix of all 4 question formats",
          "Luyện phản xạ kết hợp ngẫu nhiên cả 4 hình thức câu hỏi"
        ),
      },
    ],
    [bi]
  );

  // Sync initialDeckId & preferredSessionSize when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setSelectedDeckId(resolveInitialDeckId(initialDeckId));
      setSelectedCount(preferredSessionSize ?? 10);
      setCustomCount("");
    }
  }, [isOpen, initialDeckId, resolveInitialDeckId, preferredSessionSize]);

  // Compute card count for selected deck
  const allCardsCount = React.useMemo(() => {
    return decks.flatMap((d) => d.cards).length;
  }, [decks]);

  const selectedDeckCardsCount = React.useMemo(() => {
    if (selectedDeckId === "all") return allCardsCount;
    const found = decks.find((d) => d.id === selectedDeckId);
    return found ? found.cards.length : 0;
  }, [decks, selectedDeckId, allCardsCount]);

  const selectedDeckName = React.useMemo(() => {
    if (selectedDeckId === "all") return "Tất cả bộ từ";
    const found = decks.find((d) => d.id === selectedDeckId);
    return found ? found.name : "Bộ từ đã chọn";
  }, [decks, selectedDeckId]);

  const effectiveCount = React.useMemo(() => {
    if (selectedDeckCardsCount === 0) return 0;
    if (selectedCount === "all") return selectedDeckCardsCount;
    return Math.max(1, Math.min(selectedDeckCardsCount, selectedCount));
  }, [selectedDeckCardsCount, selectedCount]);

  // Launch game immediately with chosen mode, deck, and word count
  const handleSelectMode = React.useCallback(
    (mode: GameMode) => {
      soundFX.playClick();
      setPreferredSessionSize(selectedCount);
      onClose();
      router.push(`/study/games?mode=${mode}&deckId=${selectedDeckId}&count=${selectedCount}&autostart=1`);
    },
    [router, onClose, selectedDeckId, selectedCount, setPreferredSessionSize]
  );

  // Keyboard shortcut listener (1-6)
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is focusing an input
      if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key === "1") {
        e.preventDefault();
        handleSelectMode("flashcard");
      } else if (e.key === "2") {
        e.preventDefault();
        handleSelectMode("quiz");
      } else if (e.key === "3") {
        e.preventDefault();
        handleSelectMode("matching");
      } else if (e.key === "4") {
        e.preventDefault();
        handleSelectMode("typing");
      } else if (e.key === "5") {
        e.preventDefault();
        handleSelectMode("listening");
      } else if (e.key === "6") {
        e.preventDefault();
        handleSelectMode("mixed");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleSelectMode]);

  if (!isOpen) return null;

  return (
    <ModalPortal isOpen={isOpen} onClose={onClose}>
      <div
        className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95 duration-150 relative select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle decorative radial gradient */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 h-9 w-9 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors cursor-pointer z-10"
          aria-label={bi("Close modal", "Đóng cửa sổ")}
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Header */}
        <div className="space-y-3 pr-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              {bi("Reflex Review", "Ôn tập phản xạ")}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              {bi("Pool:", "Kho:")}{" "}
              <strong className="font-bold text-slate-800 dark:text-slate-200">{selectedDeckCardsCount}</strong>{" "}
              {bi("words", "từ")}
            </span>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white">
              {bi("Choose a Review Mode", "Chọn chế độ ôn tập")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {bi("Select a game mode below to start practicing vocabulary immediately.", "Chọn một chế độ game bên dưới để bắt đầu ôn tập từ vựng ngay lập tức.")}
            </p>
          </div>
        </div>

        {/* Deck & Word Count Selector Strip */}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <BookOpen className="h-4 w-4 text-emerald-600" />
              <span>{bi("Target Deck:", "Bộ từ áp dụng:")}</span>
            </div>
            <div className="w-full sm:w-72">
              <CustomDropdown
                value={selectedDeckId}
                onChange={(val) => setSelectedDeckId(val)}
                options={[
                  { value: "all", label: bi(`All My Study Decks (${allCardsCount} words)`, `Tất cả bộ từ của tôi (${allCardsCount} từ)`) },
                  ...decks.map((d) => ({
                    value: d.id,
                    label: `${d.name} (${d.cards.length} ${bi("words", "từ")})`,
                  })),
                ]}
                className="w-full"
              />
            </div>
          </div>

          <div className="pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Gamepad2 className="h-4 w-4 text-emerald-600" />
              <span>
                {bi("Words per session:", "Số từ mỗi lượt:")}{" "}
                <strong className="text-slate-900 dark:text-white font-mono">
                  {effectiveCount}/{selectedDeckCardsCount}
                </strong>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {COUNT_PRESETS.map((preset) => {
                const isActive = selectedCount === preset;
                const label = preset === "all" ? bi("All", "Tất cả") : String(preset);
                return (
                  <button
                    key={String(preset)}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedCount(preset);
                      setPreferredSessionSize(preset);
                      setCustomCount("");
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-2xs"
                        : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
              <input
                type="number"
                min={1}
                max={200}
                value={customCount}
                onChange={(e) => {
                  setCustomCount(e.target.value);
                  const parsed = Number.parseInt(e.target.value.trim(), 10);
                  if (Number.isFinite(parsed) && parsed > 0) {
                    const clamped = Math.max(1, Math.min(200, parsed));
                    setSelectedCount(clamped);
                    setPreferredSessionSize(clamped);
                  }
                }}
                placeholder={bi("Custom", "Khác")}
                aria-label={bi("Custom word count", "Số từ tùy chỉnh")}
                className="w-16 h-7 px-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center font-mono text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* 6 Game Mode Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {localizedModes.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectMode(item.id)}
                className="group p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#161F30] hover:bg-slate-50/80 dark:hover:bg-slate-800/70 hover:border-emerald-500/80 dark:hover:border-emerald-500/80 transition-all duration-200 text-left flex flex-col justify-between shadow-2xs hover:shadow-md hover:-translate-y-0.5 cursor-pointer relative overflow-hidden"
              >
                {/* Subtle gradient flash on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}
                />

                <div className="relative space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="h-9 w-9 rounded-xl border flex items-center justify-center shadow-xs bg-slate-50 dark:bg-slate-800 group-hover:scale-105 transition-transform">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {item.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border shadow-2xs ${item.badgeColor}`}
                      >
                        {item.badge}
                      </span>
                      <KeyboardBadge shortcut={item.shortcut} className="opacity-70 group-hover:opacity-100" />
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="relative mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-bold text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  <span>{bi("Start practicing", "Vào ôn tập ngay")}</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer tip */}
        <div className="pt-2 text-center text-xs text-slate-400 dark:text-slate-500 font-mono">
          {bi("Press keys ", "Nhấn phím ")}
          <span className="font-bold text-slate-600 dark:text-slate-300">[1]</span>{" "}
          {bi("to", "đến")}{" "}
          <span className="font-bold text-slate-600 dark:text-slate-300">[6]</span>{" "}
          {bi("for instant launch", "để bắt đầu siêu tốc")}
        </div>
      </div>
    </ModalPortal>
  );
}
