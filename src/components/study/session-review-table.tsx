"use client";

import * as React from "react";
import { SessionAnswerRecord } from "@/lib/store/use-game-store";
import { soundFX } from "@/lib/audio";
import { formatDateDisplay } from "@/lib/srs-engine";
import { useI18n } from "@/lib/i18n";

interface SessionReviewTableProps {
  results: SessionAnswerRecord[];
  wrongCardsCount: number;
  onRetryWrongCards?: () => void;
}

type ReviewFilter = "all" | "correct" | "wrong";

export function SessionReviewTable({
  results,
  wrongCardsCount,
  onRetryWrongCards,
}: SessionReviewTableProps) {
  const { bi, locale } = useI18n();
  const [filter, setFilter] = React.useState<ReviewFilter>("all");

  const correctCount = React.useMemo(
    () => results.filter((r) => r.isCorrect).length,
    [results]
  );
  const wrongCount = React.useMemo(
    () => results.filter((r) => !r.isCorrect).length,
    [results]
  );

  const filteredResults = React.useMemo(() => {
    if (filter === "correct") return results.filter((r) => r.isCorrect);
    if (filter === "wrong") return results.filter((r) => !r.isCorrect);
    return results;
  }, [results, filter]);

  if (!results || results.length === 0) return null;

  return (
    <div className="rounded-2xl bg-surface-canvas border border-hairline-border text-left overflow-hidden">
      {/* Header + Filter Pills */}
      <div className="p-4 border-b border-hairline-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface-card/60">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">fact_check</span>
          <div>
            <h3 className="font-label-lg text-label-lg font-extrabold text-accent-forest leading-tight">
              {bi("Session Word Review", "Bảng tổng hợp từ vừa ôn")}
            </h3>
            <p className="font-body-sm text-[11px] text-text-muted">
              {bi(
                "Review correct/incorrect answers, SRS level changes, and next review dates",
                "Xem lại từ đúng/sai, mức thay đổi SRS Level và lịch ôn tập tiếp theo"
              )}
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-subtle self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setFilter("all");
            }}
            className={`px-3 py-1 rounded-full font-label-sm text-xs font-bold transition-all cursor-pointer ${
              filter === "all"
                ? "bg-accent-forest text-primary-container shadow-2xs"
                : "text-text-muted hover:text-accent-forest"
            }`}
          >
            {bi("All", "Tất cả")} ({results.length})
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setFilter("correct");
            }}
            className={`px-3 py-1 rounded-full font-label-sm text-xs font-bold transition-all cursor-pointer ${
              filter === "correct"
                ? "bg-emerald-600 text-white shadow-2xs"
                : "text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10"
            }`}
          >
            {bi("Correct", "Đúng")} ({correctCount})
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setFilter("wrong");
            }}
            className={`px-3 py-1 rounded-full font-label-sm text-xs font-bold transition-all cursor-pointer ${
              filter === "wrong"
                ? "bg-error text-on-error shadow-2xs"
                : "text-error hover:bg-error/10"
            }`}
          >
            {bi("Wrong", "Sai")} ({wrongCount})
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
        {filteredResults.length === 0 ? (
          <div className="py-10 text-center text-body-sm text-text-muted">
            {filter === "wrong"
              ? bi("Perfect! No incorrect words in this session.", "Tuyệt vời! Không có từ nào bị sai trong lượt này.")
              : bi("No matching words for this filter.", "Không có từ nào phù hợp bộ lọc này.")}
          </div>
        ) : (
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead className="sticky top-0 z-10 bg-surface-subtle/95 backdrop-blur-xs border-b border-hairline-border">
              <tr className="font-label-sm text-[11px] uppercase tracking-wider text-text-muted">
                <th className="py-2.5 px-3.5 font-bold w-24">{bi("Result", "Kết quả")}</th>
                <th className="py-2.5 px-3.5 font-bold">{bi("Word", "Từ vựng")}</th>
                <th className="py-2.5 px-3.5 font-bold">{bi("Meaning", "Nghĩa")}</th>
                <th className="py-2.5 px-3.5 font-bold">{bi("Your Answer", "Trả lời")}</th>
                <th className="py-2.5 px-3.5 font-bold">{bi("SRS Progress", "Tiến độ SRS")}</th>
                <th className="py-2.5 px-3.5 font-bold text-right w-20">{bi("Coins", "Xu")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline-border/70 bg-surface-card/40">
              {filteredResults.map((rec, idx) => {
                const leveledUp = rec.srsAfter > rec.srsBefore;
                const leveledDown = rec.srsAfter < rec.srsBefore;

                return (
                  <tr
                    key={`${rec.cardId}_${idx}`}
                    className={`transition-colors ${
                      rec.isCorrect
                        ? "hover:bg-emerald-500/5"
                        : "bg-error-container/25 hover:bg-error-container/40"
                    }`}
                  >
                    {/* 1. Result Badge */}
                    <td className="py-3 px-3.5 align-top">
                      {rec.isCorrect ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-label-sm text-[11px] font-bold">
                          <span className="material-symbols-outlined text-[14px]">check_circle</span>
                          {bi("Correct", "Đúng")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-label-sm text-[11px] font-bold">
                          <span className="material-symbols-outlined text-[14px]">cancel</span>
                          {bi("Wrong", "Sai")}
                        </span>
                      )}
                    </td>

                    {/* 2. Word & Pronunciation */}
                    <td className="py-3 px-3.5 align-top">
                      <div className="flex items-start gap-2">
                        <button
                          type="button"
                          onClick={() => soundFX.speak(rec.card.word, "en-US")}
                          title={bi("Listen pronunciation", "Nghe phát âm")}
                          className="mt-0.5 w-6 h-6 rounded-full bg-surface-subtle hover:bg-primary-container text-accent-forest flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[14px]">volume_up</span>
                        </button>
                        <div className="min-w-0">
                          <div className="font-label-md text-sm font-extrabold text-accent-forest leading-snug">
                            {rec.card.word}
                          </div>
                          {rec.card.phoneticIpa && (
                            <div className="font-mono text-[11px] text-text-muted">
                              {rec.card.phoneticIpa}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* 3. Meaning */}
                    <td className="py-3 px-3.5 align-top">
                      <span className="font-body-sm text-xs text-accent-forest/90 leading-snug block max-w-[200px]">
                        {rec.card.meaning}
                      </span>
                    </td>

                    {/* 4. User Answer */}
                    <td className="py-3 px-3.5 align-top">
                      <div className="flex flex-col gap-1">
                        {rec.userAnswer ? (
                          <span
                            className={`font-body-sm text-xs font-semibold break-words max-w-[160px] ${
                              rec.isCorrect
                                ? "text-emerald-700 dark:text-emerald-300"
                                : "text-rose-600 dark:text-rose-400 line-through"
                            }`}
                          >
                            {rec.userAnswer}
                          </span>
                        ) : (
                          <span className="font-body-sm text-xs text-text-muted italic">
                            {rec.isCorrect
                              ? bi("Recalled", "Đã nhớ")
                              : bi("Missed / Timeout", "Chưa thuộc / Hết giờ")}
                          </span>
                        )}
                        {rec.hintsUsed > 0 && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                            <span className="material-symbols-outlined text-[12px]">lightbulb</span>
                            {bi(`Hint x${rec.hintsUsed}`, `Gợi ý x${rec.hintsUsed}`)}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* 5. SRS Progress */}
                    <td className="py-3 px-3.5 align-top">
                      <div className="flex flex-col gap-0.5">
                        <span
                          className={`inline-flex items-center gap-1 w-fit px-2 py-0.5 rounded-md font-mono text-[11px] font-bold ${
                            leveledUp
                              ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300"
                              : leveledDown
                              ? "bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300"
                              : "bg-surface-subtle text-text-muted"
                          }`}
                        >
                          <span>Lv.{rec.srsBefore}</span>
                          <span>→</span>
                          <span>Lv.{rec.srsAfter}</span>
                        </span>
                        <span className="text-[10px] text-text-muted">
                          {bi("Next:", "Ôn lại:")} {formatDateDisplay(rec.nextReviewDate, locale)}
                        </span>
                      </div>
                    </td>

                    {/* 6. Coins Earned */}
                    <td className="py-3 px-3.5 align-top text-right">
                      {rec.coinsEarned > 0 ? (
                        <span className="font-mono text-xs font-extrabold text-secondary whitespace-nowrap">
                          +{rec.coinsEarned} 🪙
                        </span>
                      ) : (
                        <span className="font-mono text-xs text-text-muted">0</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Retry Wrong Words Action Strip */}
      {wrongCardsCount > 0 && onRetryWrongCards && (
        <div className="p-3.5 bg-error-container/40 border-t border-error/20 flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-on-error-container">
            <span className="material-symbols-outlined text-error text-[18px]">error</span>
            <span>
              {bi(
                `${wrongCardsCount} words need reinforcement to lock into memory.`,
                `Có ${wrongCardsCount} từ cần luyện lại ngay để ghi nhớ sâu hơn.`
              )}
            </span>
          </div>
          <button
            type="button"
            onClick={onRetryWrongCards}
            className="w-full sm:w-auto py-2 px-4 rounded-full font-label-md text-xs font-bold bg-error hover:bg-error/90 text-on-error shadow-xs transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">replay</span>
            <span>
              {bi(
                `Retry ${wrongCardsCount} wrong words`,
                `Luyện lại ngay ${wrongCardsCount} từ sai`
              )}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
