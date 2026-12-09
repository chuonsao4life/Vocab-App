"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Check, X, Sparkles, RotateCw, Clock, ArrowRight } from "lucide-react";
import { KeyboardBadge } from "./keyboard-badge";
import { cn } from "@/lib/utils";
import { getButtonIntervalPreview, SrsRating } from "@/lib/srs-engine";
import { useI18n } from "@/lib/i18n";

export interface FlashcardData {
  id: string;
  deckId?: string;
  word: string;
  phoneticIpa: string;
  partOfSpeech?: string;
  meaning: string;
  exampleEn?: string;
  exampleVi?: string;
  imageUrl?: string;
  srsLevel: number;
  lastReviewedAt?: string;
  nextReviewDate?: string;
}

interface Flashcard3DProps {
  card: FlashcardData;
  onGrade: (rating: SrsRating) => void;
  onPlayAudio?: () => void;
  onExit?: () => void;
  className?: string;
}

export function Flashcard3D({
  card,
  onGrade,
  onPlayAudio,
  onExit,
  className,
}: Flashcard3DProps) {
  const { locale, bi } = useI18n();
  const [isFlipped, setIsFlipped] = React.useState(false);

  // Tự động quay về mặt trước khi đổi sang thẻ từ vựng mới
  React.useEffect(() => {
    setIsFlipped(false);
  }, [card.id]);

  // Khoảng thời gian dự kiến hiển thị trên 4 nút
  const intervals = React.useMemo(() => {
    return getButtonIntervalPreview(card.srsLevel, locale);
  }, [card.srsLevel, locale]);

  // Lắng nghe bàn phím (Keyboard-First Ergonomics chuẩn Anki)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Bỏ qua nếu đang gõ trong input/textarea
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;

      // Thoát phiên học khi bấm Esc
      if (e.key === "Escape") {
        e.preventDefault();
        onExit?.();
        return;
      }

      // Bấm Space hoặc Enter để lật thẻ (ngăn chặn page cuộn xuống)
      if (e.code === "Space" || e.key === " " || e.code === "Enter") {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
        return;
      }

      // Phím S: Nghe phát âm
      if (e.key === "s" || e.key === "S") {
        e.preventDefault();
        onPlayAudio?.();
        return;
      }

      // Khi đã lật: Phím 1 (Quên), Phím 2 (Khó), Phím 3 (Tốt), Phím 4 (Dễ)
      // CHẶN HOÀN TOÀN khi chưa lật thẻ (!isFlipped)
      if (isFlipped) {
        if (e.key === "1") {
          e.preventDefault();
          onGrade("again");
          setIsFlipped(false);
        } else if (e.key === "2") {
          e.preventDefault();
          onGrade("hard");
          setIsFlipped(false);
        } else if (e.key === "3") {
          e.preventDefault();
          onGrade("good");
          setIsFlipped(false);
        } else if (e.key === "4") {
          e.preventDefault();
          onGrade("easy");
          setIsFlipped(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFlipped, onGrade, onPlayAudio, onExit]);

  return (
    <div className={cn("flex flex-col items-center justify-between w-full max-w-2xl mx-auto", className)}>
      {/* ========================================================================= */}
      {/* SLOT B: MAIN FLASHCARD BOX (FIXED HEIGHT, 3D PRESERVE & SHADOW LAYERS) */}
      {/* ========================================================================= */}
      <div
        className="w-full h-[380px] sm:h-[400px] min-h-[380px] sm:min-h-[400px] relative cursor-pointer select-none group isolate"
        style={{ perspective: "1200px" }}
        onClick={() => setIsFlipped((prev) => !prev)}
      >
        {/* Physical Shadow Layers Behind the Card */}
        <div
          className="absolute inset-0 -z-20 rounded-3xl bg-slate-200/70 dark:bg-slate-800/50 translate-y-3 -rotate-1 border border-slate-300/60 dark:border-slate-700/60 transition-transform group-hover:translate-y-4 pointer-events-none"
        />
        <div
          className="absolute inset-0 -z-10 rounded-3xl bg-slate-100/90 dark:bg-slate-800/80 translate-y-1.5 rotate-1 border border-slate-200 dark:border-slate-700 transition-transform group-hover:translate-y-2 pointer-events-none"
        />

        <motion.div
          className="w-full h-full relative"
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* MẶT TRƯỚC (Front Face) */}
          <div
            className="absolute inset-0 w-full h-full rounded-3xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-[#151D2C] p-6 sm:p-8 flex flex-col justify-between shadow-xl"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(0deg)",
              pointerEvents: isFlipped ? "none" : "auto",
            }}
          >
            {/* Top Bar Thẻ */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60 shadow-2xs">
                  {bi(`Level ${card.srsLevel}`, `Cấp độ ${card.srsLevel}`)}
                </span>
                {card.partOfSpeech && (
                  <span className="text-xs font-mono font-semibold text-slate-400 dark:text-slate-500">
                    ({card.partOfSpeech})
                  </span>
                )}
              </div>

              <button
                type="button"
                className="h-9 w-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition-colors flex items-center justify-center shadow-2xs"
                onClick={(e) => {
                  e.stopPropagation();
                  onPlayAudio?.();
                }}
                title={bi("Listen to pronunciation (Key S)", "Nghe phát âm (Phím S)")}
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>

            {/* Main Word & Phonetics */}
            <div className="text-center space-y-2 py-2">
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight font-display text-slate-900 dark:text-white">
                {card.word}
              </h2>
              <p className="text-base sm:text-lg font-mono text-emerald-600 dark:text-emerald-400 font-semibold tracking-wide">
                {card.phoneticIpa}
              </p>
            </div>

            {/* Example Sentence */}
            {card.exampleEn && (
              <div className="text-center">
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 italic line-clamp-2 px-4">
                  "{card.exampleEn}"
                </p>
              </div>
            )}
          </div>

          {/* MẶT SAU (Back Face) */}
          <div
            className="absolute inset-0 w-full h-full rounded-3xl border border-emerald-500/40 dark:border-emerald-600/40 bg-gradient-to-br from-white via-emerald-50/10 to-teal-50/20 dark:from-[#151D2C] dark:via-[#13222e] dark:to-[#0f1d26] p-6 sm:p-8 flex flex-col justify-between shadow-xl"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              pointerEvents: !isFlipped ? "none" : "auto",
            }}
          >
            {/* Top Bar Thẻ Mặt Sau */}
            <div className="flex justify-between items-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-300/80 dark:border-emerald-700/60 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{bi("Definition & Meaning", "Bản dịch nghĩa chuẩn xác")}</span>
              </span>

              <button
                type="button"
                className="h-9 w-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition-colors flex items-center justify-center shadow-2xs"
                onClick={(e) => {
                  e.stopPropagation();
                  onPlayAudio?.();
                }}
                title={bi("Listen to pronunciation (Key S)", "Nghe phát âm (Phím S)")}
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>

            {/* Meaning & Vietnamese Translation */}
            <div className="text-center space-y-3 px-4 py-2">
              {card.imageUrl && (
                <div className="flex justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.imageUrl}
                    alt={card.word}
                    className="max-h-32 sm:max-h-36 max-w-full rounded-xl object-contain border border-emerald-200/70 dark:border-emerald-800/60 shadow-xs bg-white/70 dark:bg-slate-900/50"
                  />
                </div>
              )}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-300 font-display leading-snug">
                {card.meaning}
              </h3>
              {card.exampleVi && (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium italic">
                  {bi("Translation:", "Dịch câu:")} "{card.exampleVi}"
                </p>
              )}
            </div>

            {/* Grade Hint */}
            <div className="text-center">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {bi("Rate your recall below to schedule your next review", "Chọn mức độ nhớ bên dưới để đặt lịch ôn tập")}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ========================================================================= */}
      {/* SLOT C: BOTTOM ACTION AREA (BELOW CARD, NEVER OVERLAPPING INSIDE CARD) */}
      {/* ========================================================================= */}
      <div className="w-full mt-6">
        <AnimatePresence mode="wait">
          {!isFlipped ? (
            /* Khi CHƯA lật thẻ: CHỈ hiển thị nút bấm lật thẻ */
            <motion.div
              key="flip-prompt-button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="w-full"
            >
              <button
                type="button"
                onClick={() => setIsFlipped(true)}
                className="w-full py-3.5 px-6 rounded-2xl bg-white dark:bg-[#121826] hover:bg-emerald-50/70 dark:hover:bg-emerald-950/40 border-2 border-dashed border-emerald-400/80 dark:border-emerald-600/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-xs group"
              >
                <RotateCw className="h-4 w-4 text-emerald-600 group-hover:rotate-180 transition-transform duration-300" />
                <span>{bi("Press Space to flip card", "Nhấn phím Space để lật thẻ")}</span>
                <KeyboardBadge shortcut="Space" className="bg-emerald-100 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100 border-emerald-300 ml-1" />
              </button>
            </motion.div>
          ) : (
            /* Khi ĐÃ lật thẻ: Hiển thị 4 nút đánh giá SRS Anki */
            <motion.div
              key="anki-rating-buttons"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="w-full space-y-2 select-none"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
                {/* NÚT 1: QUÊN (AGAIN) */}
                <button
                  type="button"
                  onClick={() => {
                    onGrade("again");
                    setIsFlipped(false);
                  }}
                  className="flex flex-col items-center justify-center py-2.5 px-3 rounded-2xl bg-white dark:bg-[#121826] hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-700 dark:text-rose-400 border border-rose-300/80 dark:border-rose-800/60 border-b-4 border-b-rose-600 active:border-b active:translate-y-0.5 transition-all shadow-xs group"
                >
                  <span className="text-[11px] font-mono font-bold text-rose-500 mb-0.5">
                    {intervals.again}
                  </span>
                  <div className="flex items-center gap-1 font-bold text-xs">
                    <span>{bi("Again", "Quên")}</span>
                    <KeyboardBadge shortcut="1" className="bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200 border-rose-300" />
                  </div>
                </button>

                {/* NÚT 2: KHÓ (HARD) */}
                <button
                  type="button"
                  onClick={() => {
                    onGrade("hard");
                    setIsFlipped(false);
                  }}
                  className="flex flex-col items-center justify-center py-2.5 px-3 rounded-2xl bg-white dark:bg-[#121826] hover:bg-amber-50 dark:hover:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-300/80 dark:border-amber-800/60 border-b-4 border-b-amber-600 active:border-b active:translate-y-0.5 transition-all shadow-xs group"
                >
                  <span className="text-[11px] font-mono font-bold text-amber-500 mb-0.5">
                    {intervals.hard}
                  </span>
                  <div className="flex items-center gap-1 font-bold text-xs">
                    <span>{bi("Hard", "Khó")}</span>
                    <KeyboardBadge shortcut="2" className="bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 border-amber-300" />
                  </div>
                </button>

                {/* NÚT 3: TỐT (GOOD) */}
                <button
                  type="button"
                  onClick={() => {
                    onGrade("good");
                    setIsFlipped(false);
                  }}
                  className="flex flex-col items-center justify-center py-2.5 px-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white border-b-4 border-b-emerald-800 active:border-b-0 active:translate-y-1 transition-all shadow-md shadow-emerald-600/20 group"
                >
                  <span className="text-[11px] font-mono font-bold text-emerald-100 mb-0.5">
                    {intervals.good}
                  </span>
                  <div className="flex items-center gap-1 font-bold text-xs">
                    <span>{bi("Good", "Tốt")}</span>
                    <KeyboardBadge shortcut="3" className="bg-emerald-800/80 text-white border-emerald-500" />
                  </div>
                </button>

                {/* NÚT 4: DỄ (EASY) */}
                <button
                  type="button"
                  onClick={() => {
                    onGrade("easy");
                    setIsFlipped(false);
                  }}
                  className="flex flex-col items-center justify-center py-2.5 px-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white border-b-4 border-b-sky-800 active:border-b-0 active:translate-y-1 transition-all shadow-md shadow-sky-600/20 group"
                >
                  <span className="text-[11px] font-mono font-bold text-sky-100 mb-0.5">
                    {intervals.easy}
                  </span>
                  <div className="flex items-center gap-1 font-bold text-xs">
                    <span>{bi("Easy", "Dễ")}</span>
                    <KeyboardBadge shortcut="4" className="bg-sky-800/80 text-white border-sky-500" />
                  </div>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
