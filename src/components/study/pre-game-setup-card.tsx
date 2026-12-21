"use client";

import * as React from "react";
import { GameMode, SessionWordCount, StudyScope } from "@/lib/store/use-game-store";
import { DeckItem } from "@/lib/data/roadmaps";
import { soundFX } from "@/lib/audio";
import { getTodayString, isCardDue } from "@/lib/srs-engine";
import { useI18n } from "@/lib/i18n";
import { CustomDropdown, DropdownOption } from "@/components/ui/custom-dropdown";

export interface PreGameModeInfo {
  id: GameMode;
  name: string;
  badge: string;
  desc: string;
  icon: string;
}

interface PreGameSetupCardProps {
  modeInfo: PreGameModeInfo;
  decks: DeckItem[];
  selectedDeckId: string;
  onSelectDeck: (deckId: string) => void;
  studyScope: StudyScope;
  onChangeStudyScope: (scope: StudyScope) => void;
  sessionWordCount: SessionWordCount;
  onSelectWordCount: (count: SessionWordCount) => void;
  timerEnabled: boolean;
  timeLimit: number;
  onChangeTimer: (enabled: boolean, seconds: number) => void;
  onStart: () => void;
  onBack: () => void;
}

const PRESETS: SessionWordCount[] = [5, 10, 15, 20, "all"];
const MIN_MATCHING_WORDS = 4;
const TIMER_PRESETS = [15, 30, 45, 60];

export function PreGameSetupCard({
  modeInfo,
  decks,
  selectedDeckId,
  onSelectDeck,
  studyScope,
  onChangeStudyScope,
  sessionWordCount,
  onSelectWordCount,
  timerEnabled,
  timeLimit,
  onChangeTimer,
  onStart,
  onBack,
}: PreGameSetupCardProps) {
  const { bi } = useI18n();
  const [customInput, setCustomInput] = React.useState<string>(
    typeof sessionWordCount === "number" && !PRESETS.includes(sessionWordCount)
      ? String(sessionWordCount)
      : ""
  );

  const todayStr = React.useMemo(() => getTodayString(), []);

  const allCards = React.useMemo(() => decks.flatMap((d) => d.cards), [decks]);
  const selectedCards = React.useMemo(() => {
    if (selectedDeckId === "all") return allCards;
    const found = decks.find((d) => d.id === selectedDeckId);
    return found ? found.cards : allCards;
  }, [decks, selectedDeckId, allCards]);

  const dueCards = React.useMemo(
    () => selectedCards.filter((c) => isCardDue(c, todayStr)),
    [selectedCards, todayStr]
  );

  const dueCount = dueCards.length;
  const availableCards = studyScope === "due" ? dueCards : selectedCards;

  const isAllDueDone =
    studyScope === "due" && selectedCards.length > 0 && dueCount === 0;

  const isInsufficientForMatching =
    modeInfo.id === "matching" &&
    !isAllDueDone &&
    availableCards.length < MIN_MATCHING_WORDS;

  const effectiveCount = React.useMemo(() => {
    if (availableCards.length === 0) return 0;
    const raw =
      sessionWordCount === "all"
        ? availableCards.length
        : Math.max(1, Math.min(availableCards.length, sessionWordCount));
    return modeInfo.id === "matching" ? Math.min(raw, 12) : raw;
  }, [availableCards.length, sessionWordCount, modeInfo.id]);

  const deckOptions: DropdownOption[] = React.useMemo(() => {
    const allDueCount = allCards.filter((c) => isCardDue(c, todayStr)).length;
    return [
      {
        value: "all",
        label: bi("All My Study Decks", "Tất cả bộ từ của tôi"),
        badge: bi(`${allCards.length} words`, `${allCards.length} từ`),
        description: bi(`${allDueCount} due today`, `${allDueCount} từ cần ôn hôm nay`),
      },
      ...decks.map((d) => {
        const deckDueCount = d.cards.filter((c) => isCardDue(c, todayStr)).length;
        return {
          value: d.id,
          label: d.name,
          badge: bi(`${d.cards.length} words`, `${d.cards.length} từ`),
          description: bi(`${deckDueCount} due today`, `${deckDueCount} từ cần ôn hôm nay`),
        };
      }),
    ];
  }, [decks, allCards, todayStr, bi]);

  // Allow pressing Enter (when not typing in custom input) to start immediately
  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      const targetEl = e.target as HTMLElement | null;
      const isDropdownFocused = Boolean(
        targetEl?.closest('[aria-haspopup="listbox"], [role="listbox"]')
      );
      if (isDropdownFocused) return;
      if (e.key === "Enter" && !["INPUT", "SELECT", "TEXTAREA"].includes(targetEl?.tagName || "")) {
        if (effectiveCount > 0 && !isInsufficientForMatching) {
          e.preventDefault();
          onStart();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        onBack();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [effectiveCount, isInsufficientForMatching, onStart, onBack]);

  return (
    <div className="bg-surface-card rounded-[28px] p-6 sm:p-10 border border-hairline-border shadow-xl max-w-2xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-150">
      {/* Top Back Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onBack();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-subtle hover:bg-surface-canvas text-accent-forest font-label-md text-label-md font-bold border border-hairline-border transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{bi("Back", "Quay lại")}</span>
        </button>
        <span className="hidden sm:inline-flex items-center gap-1 font-label-sm text-xs text-text-muted">
          <kbd className="px-1.5 py-0.5 rounded bg-surface-subtle font-mono font-bold text-accent-forest">Esc</kbd>
          <span>{bi("to go back", "để quay lại")}</span>
        </span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-hairline-border pb-5">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-primary-container text-accent-forest flex items-center justify-center shrink-0 shadow-xs">
            <span className="material-symbols-outlined text-[26px]">{modeInfo.icon}</span>
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-xs font-bold uppercase tracking-wider">
                {bi("Session Setup", "Thiết lập phiên ôn tập")}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-xs font-extrabold">
                {modeInfo.badge}
              </span>
            </div>
            <h2 className="font-headline-md text-headline-md text-accent-forest font-extrabold tracking-tight">
              {modeInfo.name}
            </h2>
            <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
              {modeInfo.desc}
            </p>
          </div>
        </div>
      </div>

      {/* Step 1: Target Deck */}
      <div className="space-y-2">
        <label className="flex items-center justify-between font-label-md text-label-md font-bold text-accent-forest">
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-[18px]">folder_special</span>
            {bi("1. Choose Vocabulary Deck", "1. Chọn bộ từ vựng")}
          </span>
          <span className="font-mono text-xs text-text-muted font-semibold">
            {bi(`${dueCount} due / ${selectedCards.length} total`, `${dueCount} đến hạn / ${selectedCards.length} từ`)}
          </span>
        </label>
        <CustomDropdown
          value={selectedDeckId}
          onChange={(val) => {
            soundFX.playClick();
            onSelectDeck(val);
          }}
          options={deckOptions}
          size="lg"
          placeholder={bi("Choose a vocabulary deck...", "Chọn một bộ từ vựng...")}
          buttonClassName="h-12 px-4 rounded-2xl bg-surface-canvas border-hairline-border text-accent-forest font-label-md font-bold"
        />

        {/* 2-Tab Study Scope Selector: Due Today (SRS) vs Free Practice (Cram) */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onChangeStudyScope("due");
            }}
            className={`px-3.5 py-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
              studyScope === "due"
                ? "bg-accent-forest text-primary-container border-accent-forest shadow-sm"
                : "bg-surface-canvas text-accent-forest border-hairline-border hover:bg-surface-subtle"
            }`}
          >
            <span className="font-label-sm text-xs font-bold truncate">
              {bi("Due Today (SRS)", "Cần ôn hôm nay (SRS)")}
            </span>
            <span
              className={`font-mono text-[11px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                studyScope === "due"
                  ? "bg-primary-container text-accent-forest"
                  : "bg-surface-subtle text-text-muted"
              }`}
            >
              {dueCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onChangeStudyScope("cram");
            }}
            className={`px-3.5 py-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
              studyScope === "cram"
                ? "bg-accent-forest text-primary-container border-accent-forest shadow-sm"
                : "bg-surface-canvas text-accent-forest border-hairline-border hover:bg-surface-subtle"
            }`}
          >
            <span className="font-label-sm text-xs font-bold truncate">
              {bi("Free Practice (All)", "Ôn tự do (Tất cả)")}
            </span>
            <span
              className={`font-mono text-[11px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                studyScope === "cram"
                  ? "bg-primary-container text-accent-forest"
                  : "bg-surface-subtle text-text-muted"
              }`}
            >
              {selectedCards.length}
            </span>
          </button>
        </div>

        {studyScope === "cram" && (
          <p className="text-[11px] text-text-muted flex items-center gap-1.5 pt-0.5">
            <span className="material-symbols-outlined text-[14px] text-secondary">info</span>
            <span>
              {bi(
                "Free Practice: Cards not due today won't level up SRS or award bonus Coins.",
                "Chế độ Ôn tự do: Các từ chưa đến hạn sẽ không tăng bậc SRS và không cộng Xu để giữ lịch ôn chuẩn xác."
              )}
            </span>
          </p>
        )}

        {isAllDueDone && (
          <div className="mt-2 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-emerald-900 dark:text-emerald-200">
              <span className="material-symbols-outlined text-[20px] text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                task_alt
              </span>
              <div className="text-xs leading-relaxed">
                <p className="font-bold">
                  {bi(
                    "You've finished all words due today! 🎉",
                    "Bạn đã hoàn thành toàn bộ từ cần ôn hôm nay! 🎉"
                  )}
                </p>
                <p className="text-emerald-800/90 dark:text-emerald-300/90 mt-0.5">
                  {bi(
                    "Great job keeping your SRS queue clear. You can pick another deck or switch to Free Practice to keep reviewing.",
                    "Rất tốt! Bạn có thể chọn bộ từ khác hoặc chuyển sang Ôn tự do để luyện thêm mà không làm lệch lịch SRS."
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onChangeStudyScope("cram");
              }}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-label-sm text-xs font-bold transition-colors cursor-pointer"
            >
              <span>
                {bi(
                  `Free Practice (${selectedCards.length})`,
                  `Ôn tự do (${selectedCards.length} từ)`
                )}
              </span>
            </button>
          </div>
        )}

        {isInsufficientForMatching && (
          <div className="mt-2 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-amber-900 dark:text-amber-200">
              <span className="material-symbols-outlined text-[20px] text-amber-600 dark:text-amber-400 shrink-0 mt-0.5">
                warning
              </span>
              <div className="text-xs leading-relaxed">
                <p className="font-bold">
                  {bi(
                    `Not enough words for Matching (${availableCards.length}/${MIN_MATCHING_WORDS} minimum)`,
                    `Không đủ từ cho chế độ Nối từ (hiện có ${availableCards.length}/${MIN_MATCHING_WORDS} từ tối thiểu)`
                  )}
                </p>
                <p className="text-amber-800/90 dark:text-amber-300/90 mt-0.5">
                  {studyScope === "due" && selectedCards.length >= MIN_MATCHING_WORDS
                    ? bi(
                        "Switch to Free Practice to include all words in this deck, or choose another mode.",
                        "Bạn có thể chuyển sang Ôn tự do để dùng toàn bộ từ trong bộ này, hoặc đổi sang chế độ khác."
                      )
                    : bi(
                        "Please choose another deck with at least 4 words, or switch to another practice mode.",
                        "Vui lòng chọn bộ từ khác có ít nhất 4 từ, hoặc đổi sang chế độ ôn tập khác."
                      )}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {studyScope === "due" && selectedCards.length >= MIN_MATCHING_WORDS && (
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    onChangeStudyScope("cram");
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-card hover:bg-surface-subtle text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 font-label-sm text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>
                    {bi(
                      `Free Practice (${selectedCards.length})`,
                      `Ôn tự do (${selectedCards.length} từ)`
                    )}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onBack();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-label-sm text-xs font-bold transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">swap_horiz</span>
                <span>{bi("Switch Mode", "Đổi chế độ khác")}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Step 2: Word Count */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-label-md text-label-md font-bold text-accent-forest">
            <span className="material-symbols-outlined text-primary text-[18px]">tune</span>
            {bi("2. How many words do you want to review?", "2. Bạn muốn ôn bao nhiêu từ lần này?")}
          </span>
          <span className="font-mono text-xs font-extrabold text-primary">
            {effectiveCount} {bi("words", "từ")}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {PRESETS.map((preset) => {
            const isActive = sessionWordCount === preset;
            const label =
              preset === "all"
                ? bi(`All (${availableCards.length})`, `Tất cả (${availableCards.length})`)
                : `${preset} ${bi("words", "từ")}`;

            return (
              <button
                key={String(preset)}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onSelectWordCount(preset);
                  setCustomInput("");
                }}
                className={`py-2.5 px-2 rounded-xl font-label-sm text-xs font-bold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-accent-forest text-primary-container border-accent-forest shadow-sm scale-[1.02]"
                    : "bg-surface-canvas text-accent-forest border-hairline-border hover:bg-surface-subtle"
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
            value={customInput}
            onChange={(e) => {
              setCustomInput(e.target.value);
              const parsed = Number.parseInt(e.target.value.trim(), 10);
              if (Number.isFinite(parsed) && parsed > 0) {
                onSelectWordCount(Math.max(1, Math.min(200, parsed)));
              }
            }}
            placeholder={bi("Custom", "Khác")}
            aria-label={bi("Custom word count", "Số từ tùy chỉnh")}
            className="py-2.5 px-2 rounded-xl bg-surface-canvas border border-hairline-border text-center font-mono text-xs font-bold text-accent-forest focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <p className="font-body-sm text-xs text-text-muted flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[15px] text-primary">auto_awesome</span>
          {modeInfo.id === "matching"
            ? bi(
                "Due & new words are prioritized first (Matching caps at 12 pairs per board, max 3 mistakes).",
                "Ưu tiên từ đến hạn & từ mới trước (Chế độ Nối từ tối đa 12 cặp mỗi màn, tối đa 3 lần sai)."
              )
            : bi(
                "Due, overdue, and new (Level 0) words are automatically prioritized first.",
                "Hệ thống tự động ưu tiên các từ đến hạn, quá hạn và từ mới (Level 0) trước."
              )}
        </p>
      </div>

      {/* Step 3: Countdown Timer */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-label-md text-label-md font-bold text-accent-forest">
            <span className="material-symbols-outlined text-primary text-[18px]">timer</span>
            {bi("3. Countdown Timer", "3. Thời gian đếm ngược")}
          </span>
          <span className="font-mono text-xs font-extrabold text-primary">
            {timerEnabled
              ? bi(`${timeLimit}s / question`, `${timeLimit}s / lượt`)
              : bi("No timer", "Không giới hạn")}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onChangeTimer(false, timeLimit);
            }}
            className={`py-2.5 px-2 rounded-xl font-label-sm text-xs font-bold transition-all cursor-pointer border ${
              !timerEnabled
                ? "bg-accent-forest text-primary-container border-accent-forest shadow-sm scale-[1.02]"
                : "bg-surface-canvas text-accent-forest border-hairline-border hover:bg-surface-subtle"
            }`}
          >
            {bi("Off", "Không đếm")}
          </button>

          {TIMER_PRESETS.map((sec) => {
            const isActive = timerEnabled && timeLimit === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onChangeTimer(true, sec);
                }}
                className={`py-2.5 px-2 rounded-xl font-label-sm text-xs font-bold transition-all cursor-pointer border font-mono ${
                  isActive
                    ? "bg-accent-forest text-primary-container border-accent-forest shadow-sm scale-[1.02]"
                    : "bg-surface-canvas text-accent-forest border-hairline-border hover:bg-surface-subtle"
                }`}
              >
                {sec}s
              </button>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse sm:flex-row items-center gap-3 pt-2 border-t border-hairline-border">
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onBack();
          }}
          className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-surface-subtle hover:bg-surface-canvas text-accent-forest font-label-md text-label-md font-bold border border-hairline-border transition-colors cursor-pointer"
        >
          {bi("Choose Another Mode", "Chọn chế độ khác")}
        </button>
        <button
          type="button"
          disabled={effectiveCount === 0 || isInsufficientForMatching}
          onClick={() => {
            soundFX.playClick();
            onStart();
          }}
          className="w-full sm:flex-1 py-3.5 px-6 rounded-full bg-accent-forest hover:bg-primary-container text-primary-container hover:text-accent-forest font-label-lg text-label-lg font-extrabold shadow-md transition-all active:scale-[0.98] inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
        >
          <span>
            {bi(
              `Start Practice (${effectiveCount} words)`,
              `Bắt đầu ôn tập (${effectiveCount} từ)`
            )}
          </span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
