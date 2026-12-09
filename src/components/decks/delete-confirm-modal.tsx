"use client";

import * as React from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal-portal";
import { useI18n } from "@/lib/i18n";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  words: Array<{ id: string; word: string; meaning: string }>;
  deckName: string;
}

export function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  words,
  deckName,
}: DeleteConfirmModalProps) {
  const { bi } = useI18n();
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || words.length === 0) return null;

  const isBulk = words.length > 1;

  return (
    <ModalPortal isOpen={isOpen} onClose={onClose}>
      <div
        className="w-full max-w-md rounded-3xl bg-white dark:bg-[#121826] border border-rose-200/60 dark:border-rose-900/40 p-6 sm:p-7 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 h-8 w-8 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Warning Icon & Title */}
        <div className="flex items-start gap-3.5">
          <div className="h-12 w-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/60 flex items-center justify-center flex-shrink-0 text-rose-600 dark:text-rose-400">
            <Trash2 className="h-6 w-6" />
          </div>
          <div className="space-y-1 pr-6">
            <h3 className="text-lg font-extrabold font-display text-slate-900 dark:text-white">
              {isBulk
                ? bi(`Delete ${words.length} selected words?`, `Xác nhận xóa ${words.length} từ vựng đã chọn?`)
                : bi("Delete this word?", "Xác nhận xóa từ vựng?")}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {bi("This will permanently remove it from deck ", "Thao tác này sẽ xóa vĩnh viễn khỏi bộ thẻ ")}
              <strong className="text-slate-700 dark:text-slate-200">"{deckName}"</strong>.
            </p>
          </div>
        </div>

        {/* Words Preview Box */}
        <div className="p-3.5 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 space-y-2">
          <div className="text-[11px] font-bold text-rose-800 dark:text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>
              {bi("Data and all SRS progress will be lost:", "Dữ liệu sẽ bị xóa & mất toàn bộ tiến độ SRS:")}
            </span>
          </div>

          <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1 divide-y divide-rose-100 dark:divide-rose-900/30">
            {words.slice(0, 6).map((item) => (
              <div key={item.id} className="pt-1.5 first:pt-0 flex items-baseline justify-between text-xs gap-2">
                <span className="font-bold font-display text-slate-900 dark:text-white truncate">
                  {item.word}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[200px] text-right">
                  {item.meaning}
                </span>
              </div>
            ))}
            {words.length > 6 && (
              <div className="pt-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400 text-center">
                {bi(`...and ${words.length - 6} more words`, `...và ${words.length - 6} từ vựng khác`)}
              </div>
            )}
          </div>
        </div>

        <p className="text-[11px] text-slate-400 leading-relaxed italic">
          {bi(
            "* Note: This action cannot be undone once confirmed.",
            "* Lưu ý: Thao tác này không thể hoàn tác sau khi đã xác nhận."
          )}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="btn-tactile-secondary py-2.5 px-4 text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            {bi("Cancel (Esc)", "Hủy bỏ (Esc)")}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="py-2.5 px-5 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/20 active:translate-y-0.5 transition-all inline-flex items-center gap-1.5"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>
              {isBulk
                ? bi(`Permanently delete ${words.length} words`, `Xóa vĩnh viễn ${words.length} từ`)
                : bi("Delete Word", "Xóa từ này")}
            </span>
          </button>
        </div>
      </div>
    </ModalPortal>
  );
}
