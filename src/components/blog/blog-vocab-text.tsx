"use client";

import * as React from "react";
import {
  BookmarkCheck,
  BookmarkPlus,
  LogIn,
  Tag,
  Volume2,
  X,
} from "lucide-react";
import type { BlogVocabItem } from "@/lib/blog/types";
import { normalizeVocabKey, segmentContentWithVocab } from "@/lib/blog/highlight-vocab";
import { soundFX } from "@/lib/audio";
import { useI18n } from "@/lib/i18n";

interface BlogVocabLookupCardProps {
  vocab: BlogVocabItem;
  matchedSurfaceText?: string;
  isSaved?: boolean;
  isAuthenticated?: boolean;
  onSave?: (vocab: BlogVocabItem) => void;
  onRequireLogin?: () => void;
  onClose?: () => void;
}

export function BlogVocabLookupCard({
  vocab,
  matchedSurfaceText,
  isSaved = false,
  isAuthenticated = false,
  onSave,
  onRequireLogin,
  onClose,
}: BlogVocabLookupCardProps) {
  const { bi } = useI18n();
  const showSurfaceNote =
    matchedSurfaceText &&
    normalizeVocabKey(matchedSurfaceText) !== normalizeVocabKey(vocab.word);
  const customEntries = vocab.customFields
    ? Object.entries(vocab.customFields).filter(([, v]) => Boolean(v?.trim()))
    : [];

  return (
    <div
      className="rounded-3xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-700 shadow-2xl p-5 space-y-3 text-left w-full max-w-sm animate-in fade-in zoom-in-95 duration-150"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header: Word + POS + CEFR + TTS + Close */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-lg font-black font-display text-slate-900 dark:text-white leading-tight">
              {vocab.word}
            </span>
            <button
              type="button"
              onClick={() => soundFX.speak(vocab.word, "en-US")}
              className="h-7 w-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              title={bi("Listen to pronunciation", "Nghe phát âm")}
            >
              <Volume2 className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {vocab.phoneticIpa && (
              <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                {vocab.phoneticIpa}
              </span>
            )}
            {vocab.partOfSpeech && (
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {vocab.partOfSpeech}
              </span>
            )}
            {vocab.cefrLevel && (
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800">
                {vocab.cefrLevel}
              </span>
            )}
            {showSurfaceNote && (
              <span className="text-[10px] italic text-slate-400">
                ({bi("in text:", "trong bài:")} &ldquo;{matchedSurfaceText}&rdquo;)
              </span>
            )}
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="h-7 w-7 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center shrink-0 cursor-pointer"
            aria-label={bi("Close", "Đóng")}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Optional Word Image */}
      {vocab.imageUrl && (
        <div className="w-full h-28 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={vocab.imageUrl}
            alt={vocab.word}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      {/* Meaning */}
      <p className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug">
        {vocab.meaning}
      </p>

      {/* Example EN / VI */}
      {(vocab.exampleEn || vocab.exampleVi) && (
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-1">
          {vocab.exampleEn && (
            <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed">
              &ldquo;{vocab.exampleEn}&rdquo;
            </p>
          )}
          {vocab.exampleVi && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              • {vocab.exampleVi}
            </p>
          )}
        </div>
      )}

      {/* Custom Columns */}
      {customEntries.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {customEntries.map(([key, val]) => (
            <div
              key={key}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-200 border border-cyan-200/80 dark:border-cyan-800/70 max-w-full"
            >
              <Tag className="h-2.5 w-2.5 shrink-0 opacity-80" />
              <span className="font-bold shrink-0">{key}:</span>
              <span className="truncate">{val}</span>
            </div>
          ))}
        </div>
      )}

      {/* Save Single Word CTA */}
      {(onSave || onRequireLogin) && (
        <div className="pt-1">
          {isAuthenticated ? (
            <button
              type="button"
              disabled={isSaved}
              onClick={() => onSave?.(vocab)}
              className={`w-full py-2 px-3.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isSaved
                  ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 cursor-default"
                  : "btn-tactile-primary"
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="h-3.5 w-3.5" />
                  <span>{bi("Saved to My Words (SRS Lv.0)", "Đã lưu vào Kho từ (SRS Lv.0)")}</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-3.5 w-3.5" />
                  <span>{bi("Save this word to SRS", "Lưu riêng từ này vào SRS")}</span>
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={onRequireLogin}
              className="w-full py-2 px-3.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300 border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{bi("Sign in to save this word", "Đăng nhập để lưu từ này")}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

interface BlogVocabTextProps {
  content: string;
  vocabItems: BlogVocabItem[];
  activeVocabKey?: string | null;
  onSelectVocab?: (vocab: BlogVocabItem, matchedText: string) => void;
  interactive?: boolean;
  className?: string;
}

/**
 * Renders multi-paragraph blog content with automatic highlighting of attached vocabulary words.
 * Only words present in `vocabItems` are highlighted; tapping a highlighted word triggers `onSelectVocab`.
 */
export function BlogVocabText({
  content,
  vocabItems,
  activeVocabKey = null,
  onSelectVocab,
  interactive = true,
  className = "",
}: BlogVocabTextProps) {
  const paragraphs = React.useMemo(() => {
    return content.split(/\r?\n/).map((line, lineIdx) => ({
      lineIdx,
      isEmpty: line.trim() === "",
      segments: line.trim() === "" ? [] : segmentContentWithVocab(line, vocabItems),
    }));
  }, [content, vocabItems]);

  return (
    <div
      className={`space-y-3.5 text-[15px] sm:text-base leading-[1.85] text-slate-800 dark:text-slate-200 ${className}`}
    >
      {paragraphs.map((para) => {
        if (para.isEmpty) {
          return <div key={para.lineIdx} className="h-1.5" aria-hidden="true" />;
        }

        return (
          <p key={para.lineIdx} className="whitespace-pre-wrap break-words">
            {para.segments.map((seg, segIdx) => {
              if (seg.type !== "vocab" || !seg.vocab) {
                return <React.Fragment key={segIdx}>{seg.text}</React.Fragment>;
              }

              const vocab = seg.vocab;
              const isSelected =
                activeVocabKey !== null &&
                normalizeVocabKey(vocab.word) === normalizeVocabKey(activeVocabKey);

              if (!interactive) {
                return (
                  <mark
                    key={segIdx}
                    className="px-1 py-0.5 rounded-md bg-emerald-100/85 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 font-semibold underline decoration-emerald-500/70 decoration-dotted underline-offset-4"
                  >
                    {seg.text}
                  </mark>
                );
              }

              return (
                <button
                  key={segIdx}
                  type="button"
                  onClick={() => onSelectVocab?.(vocab, seg.text)}
                  className={`inline px-1 py-0.25 mx-0.25 rounded-md font-semibold underline decoration-dotted underline-offset-4 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-emerald-600 text-white decoration-white/80 shadow-xs"
                      : "bg-emerald-100/85 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 decoration-emerald-500/80 hover:bg-emerald-200/90 dark:hover:bg-emerald-900/70"
                  }`}
                  title={`${vocab.word}: ${vocab.meaning}`}
                >
                  {seg.text}
                </button>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}
