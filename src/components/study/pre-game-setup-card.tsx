"use client";

import * as React from "react";
import { GameMode, SessionWordCount } from "@/lib/store/use-game-store";
import { DeckItem } from "@/lib/data/roadmaps";
import { soundFX } from "@/lib/audio";
import { getTodayString, isCardDue } from "@/lib/srs-engine";
import { useI18n } from "@/lib/i18n";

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
  sessionWordCount: SessionWordCount;
  onSelectWordCount: (count: SessionWordCount) => void;
  onStart: () => void;
  onBack: () => void;
}

const PRESETS: SessionWordCount[] = [5, 10, 15, 20, "all"];

export function PreGameSetupCard({
  modeInfo,
  decks,
  selectedDeckId,
  onSelectDeck,
  sessionWordCount,
  onSelectWordCount,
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

  const dueCount = React.useMemo(
    () => selectedCards.filter((c) => isCardDue(c, todayStr)).length,
    [selectedCards, todayStr]
  );

  const effectiveCount = React.useMemo(() => {
    if (selectedCards.length === 0) return 0;
    const raw =
      sessionWordCount === "all"
        ? selectedCards.length
        : Math.max(1, Math.min(selectedCards.length, sessionWordCount));
    return modeInfo.id === "matching" ? Math.min(raw, 12) : raw;
  }, [selectedCards.length, sessionWordCount, modeInfo.id]);

  // Allow pressing Enter (when not typing in custom input) to start immediately
  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !["INPUT", "SELECT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) {
        if (effectiveCount > 0) {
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
  }, [effectiveCount, onStart, onBack]);

  return (
    <div className="bg-surface-card rounded-[28px] p-6 sm:p-10 border border-hairline-border shadow-xl max-w-2xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-150">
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
        <select
          value={selectedDeckId}
          onChange={(e) => {
            soundFX.playClick();
            onSelectDeck(e.target.value);
          }}
          className="w-full h-12 px-4 rounded-2xl bg-surface-canvas border border-hairline-border text-accent-forest font-label-md font-bold focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
        >
          <option value="all">
            {bi(`All Decks (${allCards.length} words)`, `Tất cả bộ từ (${allCards.length} từ)`)}
          </option>
          {decks.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} ({d.cards.length} {bi("words", "từ")})
            </option>
          ))}
        </select>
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
                ? bi(`All (${selectedCards.length})`, `Tất cả (${selectedCards.length})`)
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
                "Due & new words are prioritized first (Matching caps at 12 pairs per board).",
                "Ưu tiên từ đến hạn & từ mới trước (Chế độ Nối từ tối đa 12 cặp mỗi màn)."
              )
            : bi(
                "Due, overdue, and new (Level 0) words are automatically prioritized first.",
                "Hệ thống tự động ưu tiên các từ đến hạn, quá hạn và từ mới (Level 0) trước."
              )}
        </p>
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
          disabled={effectiveCount === 0}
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
