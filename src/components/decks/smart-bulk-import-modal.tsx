"use client";

import * as React from "react";
import {
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { CardItem } from "@/lib/store/use-game-store";
import { stripHtmlTags } from "@/lib/importer/anki-excel-importer";
import { ModalPortal } from "@/components/ui/modal-portal";
import { CustomDropdown, DropdownOption } from "@/components/ui/custom-dropdown";

const PRESET_OPTIONS: DropdownOption[] = [
  { value: "basic", label: "Cơ bản: Từ vựng → Nghĩa (2 cột)" },
  { value: "standard", label: "Tiêu chuẩn: Từ → IPA → Nghĩa (3 cột)" },
  { value: "pos_meaning", label: "Từ loại: Từ → Loại từ → Nghĩa (3 cột)" },
  { value: "full", label: "Đầy đủ: Từ → Loại từ → IPA → Nghĩa → Ví dụ (5 cột)" },
  { value: "excel6", label: "Excel 6 cột: Từ → IPA → Nghĩa → Loại từ → Ví dụ (5-6 cột)" },
];

const DELIMITER_OPTIONS: DropdownOption[] = [
  { value: "tab", label: "Tab (Excel / Google Sheets)" },
  { value: "comma", label: "Dấu phẩy (,)" },
  { value: "semicolon", label: "Chấm phẩy (;)" },
  { value: "pipe", label: "Gạch đứng (|)" },
  { value: "dash", label: "Gạch ngang ( - )" },
  { value: "custom", label: "Tùy chỉnh..." },
];

const DUPLICATE_OPTIONS: DropdownOption[] = [
  { value: "skip", label: "Bỏ qua từ đã có" },
  { value: "overwrite", label: "Ghi đè cập nhật từ cũ" },
  { value: "keep_both", label: "Vẫn thêm mới" },
];

interface SmartBulkImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  deckName: string;
  onImport: (
    cards: Array<Omit<CardItem, "id" | "deckId">>,
    duplicateMode: "skip" | "overwrite" | "keep_both"
  ) => { addedCount: number; updatedCount: number; skippedCount: number };
}

export type PresetType = "basic" | "standard" | "pos_meaning" | "full" | "excel6";
export type DelimiterType = "tab" | "comma" | "semicolon" | "pipe" | "dash" | "custom";
export type DuplicateMode = "skip" | "overwrite" | "keep_both";

interface ParsedPreviewRow {
  index: number;
  rawText: string;
  isValid: boolean;
  errorReason?: string;
  word: string;
  phoneticIpa: string;
  meaning: string;
  partOfSpeech: string;
  exampleEn: string;
  exampleVi: string;
}

export function SmartBulkImportModal({
  isOpen,
  onClose,
  deckName,
  onImport,
}: SmartBulkImportModalProps) {
  // 1. Compact 3 Configuration Dropdowns
  const [preset, setPreset] = React.useState<PresetType>("basic");
  const [delimiterType, setDelimiterType] = React.useState<DelimiterType>("comma");
  const [customDelimiter, setCustomDelimiter] = React.useState<string>("");
  const [duplicateMode, setDuplicateMode] = React.useState<DuplicateMode>("skip");

  // Raw Input & Status Notice
  const [rawText, setRawText] = React.useState<string>("");
  const [statusNotice, setStatusNotice] = React.useState<string | null>(null);

  // Compute effective delimiter string
  const actualDelimiter = React.useMemo(() => {
    switch (delimiterType) {
      case "tab":
        return "\t";
      case "comma":
        return ",";
      case "semicolon":
        return ";";
      case "pipe":
        return "|";
      case "dash":
        return " - ";
      case "custom":
        return customDelimiter || "\t";
    }
  }, [delimiterType, customDelimiter]);

  // Dynamic placeholder based on current delimiter & preset
  const dynamicPlaceholder = React.useMemo(() => {
    const s = delimiterType === "tab" ? "\t" : actualDelimiter;
    switch (preset) {
      case "basic":
        return `wao${s}bất ngờ\nomg${s}bất ngờ vãi chưởng\nwtf${s}khó hiểu, ngạc nhiên\nresilient${s}kiên cường, có khả năng phục hồi nhanh`;
      case "standard":
        return `resilient${s}/rɪˈzɪl.jənt/${s}kiên cường, phục hồi nhanh\nunprecedented${s}/ʌnˈpres.ɪ.den.tɪd/${s}chưa từng có tiền lệ\nmitigate${s}/ˈmɪt.ɪ.ɡeɪt/${s}giảm nhẹ hậu quả`;
      case "pos_meaning":
        return `resilient${s}adj${s}kiên cường, phục hồi nhanh\nunprecedented${s}adj${s}chưa từng có tiền lệ\nmitigate${s}verb${s}giảm nhẹ hậu quả tiêu cực`;
      case "full":
        return `resilient${s}adj${s}/rɪˈzɪl.jənt/${s}kiên cường, phục hồi nhanh${s}Babies are far more resilient.\nunprecedented${s}adj${s}/ʌnˈpres.ɪ.den.tɪd/${s}chưa từng có tiền lệ${s}The government took unprecedented measures.`;
      case "excel6":
        return `resilient${s}/rɪˈzɪl.jənt/${s}kiên cường, phục hồi nhanh${s}adj${s}Babies are far more resilient.`;
    }
  }, [preset, delimiterType, actualDelimiter]);

  // Real-time Parser with strict delimiter splitting (NO spaces splitting, NO .filter(Boolean) on split columns)
  const parsedRows: ParsedPreviewRow[] = React.useMemo(() => {
    if (!rawText.trim()) return [];

    const lines = rawText.split(/\r?\n/);
    const results: ParsedPreviewRow[] = [];
    let lineIdx = 0;

    for (const rawLine of lines) {
      if (rawLine.trim() === "") continue;
      lineIdx++;

      // Check if line 1 is a header
      const lower = rawLine.trim().toLowerCase();
      if (
        lineIdx === 1 &&
        (lower.startsWith("word") ||
          lower.startsWith("từ") ||
          lower.startsWith("front") ||
          lower.startsWith("mặt trước"))
      ) {
        continue;
      }

      // STRICT DELIMITER SPLITTING ONLY:
      // Split strictly by actualDelimiter and preserve positional indexes!
      const rawParts = rawLine.split(actualDelimiter).map((cell) => {
        let cleaned = cell.trim();
        if (
          (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
          (cleaned.startsWith("'") && cleaned.endsWith("'"))
        ) {
          cleaned = cleaned.slice(1, -1).trim();
        }
        return stripHtmlTags(cleaned);
      });

      let word = "";
      let phoneticIpa = "";
      let partOfSpeech = "";
      let meaning = "";
      let exampleEn = "";
      let exampleVi = "";

      switch (preset) {
        case "basic": {
          // Preset 1: [Word, Meaning] (2 columns)
          word = rawParts[0] || "";
          if (rawParts.length >= 2) {
            if (rawParts[1] === "") {
              meaning = "";
            } else {
              // Join remaining trailing parts back into meaning in case meaning itself contains delimiter
              const trailing = rawParts.slice(1).filter((p) => p !== "");
              meaning = trailing.join(actualDelimiter).trim();
            }
          }
          break;
        }

        case "standard": {
          // Preset 2: [Word, IPA, Meaning] (3 columns)
          word = rawParts[0] || "";
          phoneticIpa = rawParts[1] || "";
          if (rawParts.length >= 3) {
            if (rawParts[2] === "") {
              meaning = "";
            } else {
              const trailing = rawParts.slice(2).filter((p) => p !== "");
              meaning = trailing.join(actualDelimiter).trim();
            }
          }
          break;
        }

        case "pos_meaning": {
          // Preset 3: [Word, POS, Meaning] (3 columns)
          word = rawParts[0] || "";
          partOfSpeech = rawParts[1] || "";
          if (rawParts.length >= 3) {
            if (rawParts[2] === "") {
              meaning = "";
            } else {
              const trailing = rawParts.slice(2).filter((p) => p !== "");
              meaning = trailing.join(actualDelimiter).trim();
            }
          }
          break;
        }

        case "full": {
          // Preset 4: [Word, POS, IPA, Meaning, Example] (5 columns)
          word = rawParts[0] || "";
          partOfSpeech = rawParts[1] || "";
          phoneticIpa = rawParts[2] || "";
          meaning = rawParts[3] || "";
          if (rawParts.length >= 5) {
            if (rawParts[4] === "") {
              exampleEn = "";
            } else {
              const trailing = rawParts.slice(4).filter((p) => p !== "");
              exampleEn = trailing.join(actualDelimiter).trim();
            }
          }
          break;
        }

        case "excel6": {
          // Preset 5: [Word, IPA, Meaning, POS, ExampleEn, ExampleVi]
          word = rawParts[0] || "";
          phoneticIpa = rawParts[1] || "";
          meaning = rawParts[2] || "";
          partOfSpeech = rawParts[3] || "";
          exampleEn = rawParts[4] || "";
          if (rawParts.length >= 6) {
            if (rawParts[5] === "") {
              exampleVi = "";
            } else {
              const trailing = rawParts.slice(5).filter((p) => p !== "");
              exampleVi = trailing.join(actualDelimiter).trim();
            }
          }
          break;
        }
      }

      // VALIDATION: Row is valid ONLY if both word and meaning exist at mapped indices
      let isValid = true;
      let errorReason = "";

      if (!word && !meaning) {
        isValid = false;
        errorReason = "Thiếu từ & nghĩa";
      } else if (!word) {
        isValid = false;
        errorReason = "Thiếu từ vựng";
      } else if (!meaning) {
        isValid = false;
        errorReason = "Thiếu nghĩa";
      }

      results.push({
        index: lineIdx,
        rawText: rawLine,
        isValid,
        errorReason,
        word,
        // No fake data fabrication! Leave unmapped fields empty
        phoneticIpa,
        meaning,
        partOfSpeech,
        exampleEn,
        exampleVi,
      });
    }

    return results;
  }, [rawText, actualDelimiter, preset]);

  const validRows = parsedRows.filter((r) => r.isValid);
  const errorRows = parsedRows.filter((r) => !r.isValid);

  const handleExecuteImport = () => {
    if (validRows.length === 0) return;

    const cardsPayload = validRows.map((r) => ({
      word: r.word,
      phoneticIpa: r.phoneticIpa || "",
      meaning: r.meaning,
      partOfSpeech: r.partOfSpeech || "",
      exampleEn: r.exampleEn || "",
      exampleVi: r.exampleVi || "",
      srsLevel: 0,
      nextReviewDate: new Date().toISOString().split("T")[0],
    }));

    const result = onImport(cardsPayload, duplicateMode);
    setStatusNotice(
      `Đã nạp thành công ${result.addedCount} từ mới, cập nhật ${result.updatedCount} từ vào bộ thẻ.`
    );

    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <ModalPortal isOpen={isOpen} onClose={onClose}>
      <div
        className="w-full max-w-4xl max-h-[94vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-7 space-y-4 animate-in zoom-in-95 duration-150 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Upload className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold font-display text-slate-900 dark:text-white flex items-center gap-2">
                <span>Import từ vựng hàng loạt</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Nhập danh sách từ nhanh vào bộ: <strong className="text-slate-700 dark:text-slate-200">"{deckName}"</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ========================================================================= */}
        {/* 2. COMPACT TOP CONFIGURATION: 3 SELECT DROPDOWNS IN 1 ROW */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
          {/* Select 1: Column Preset */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              Cấu trúc thứ tự cột
            </label>
            <CustomDropdown
              value={preset}
              onChange={(val) => setPreset(val as PresetType)}
              options={PRESET_OPTIONS}
            />
          </div>

          {/* Select 2: Delimiter */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              Ký tự ngăn cách
            </label>
            <div className="flex gap-2">
              <CustomDropdown
                value={delimiterType}
                onChange={(val) => setDelimiterType(val as DelimiterType)}
                options={DELIMITER_OPTIONS}
                className="flex-1"
              />

              {delimiterType === "custom" && (
                <input
                  type="text"
                  value={customDelimiter}
                  onChange={(e) => setCustomDelimiter(e.target.value)}
                  placeholder="Ký tự..."
                  className="w-24 h-10 px-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-center focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs"
                />
              )}
            </div>
          </div>

          {/* Select 3: Duplicate Handling */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              Xử lý từ trùng lặp
            </label>
            <CustomDropdown
              value={duplicateMode}
              onChange={(val) => setDuplicateMode(val as DuplicateMode)}
              options={DUPLICATE_OPTIONS}
            />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3.1 RAW INPUT TEXTAREA (FIXED HEIGHT & 2-WAY SCROLL) */}
        {/* ========================================================================= */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Dán dữ liệu thô vào đây:</span>
            <span className="text-[11px] text-slate-400 font-normal">
              Hỗ trợ phím tắt <kbd className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono">Ctrl + V</kbd>
            </span>
          </div>
          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder={dynamicPlaceholder}
            className="h-44 min-h-[176px] max-h-[176px] w-full resize-none overflow-auto whitespace-pre font-mono text-sm leading-relaxed p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder:opacity-40"
          />
        </div>

        {/* ========================================================================= */}
        {/* 3.2 REAL-TIME LIVE PREVIEW TABLE (FIXED HEIGHT & 2-WAY SCROLL) */}
        {/* ========================================================================= */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                {validRows.length} từ hợp lệ
              </span>

              {errorRows.length > 0 && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 font-bold border border-rose-200 dark:border-rose-800">
                  <AlertCircle className="h-3.5 w-3.5 text-rose-600" />
                  {errorRows.length} dòng lỗi
                </span>
              )}
            </div>
            <span className="text-[11px] text-slate-400">Xem trước kết quả trước khi nạp</span>
          </div>

          <div className="h-56 min-h-[224px] max-h-[224px] w-full overflow-auto border border-slate-200 dark:border-slate-800 rounded-xl relative bg-white dark:bg-[#121826]">
            {parsedRows.length > 0 ? (
              <table className="min-w-[750px] w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 z-10 shadow-xs border-b border-slate-200 dark:border-slate-800 font-semibold text-[11px]">
                  <tr>
                    <th className="py-2.5 px-3 w-12 whitespace-nowrap">#</th>
                    <th className="py-2.5 px-3 whitespace-nowrap min-w-[140px]">Từ vựng</th>
                    <th className="py-2.5 px-3 whitespace-nowrap min-w-[120px]">Phiên âm</th>
                    <th className="py-2.5 px-3 whitespace-nowrap min-w-[100px]">Loại từ</th>
                    <th className="py-2.5 px-4 whitespace-nowrap min-w-[200px]">Nghĩa tiếng Việt</th>
                    <th className="py-2.5 px-4 whitespace-nowrap min-w-[180px]">Câu ví dụ</th>
                    <th className="py-2.5 px-3 whitespace-nowrap min-w-[120px]">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-[#121826]">
                  {parsedRows.map((row) => (
                    <tr
                      key={row.index}
                      className={
                        row.isValid
                          ? "hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors"
                          : "bg-rose-50/50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400"
                      }
                    >
                      <td className="py-2.5 px-3 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                        {row.index}
                      </td>
                      <td className="py-2.5 px-3 font-bold font-display text-slate-900 dark:text-white whitespace-nowrap">
                        {row.word || <span className="text-rose-500 italic">Trống</span>}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-emerald-600 dark:text-emerald-400 text-[11px] whitespace-nowrap">
                        {row.phoneticIpa || <span className="text-slate-400 font-mono">—</span>}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        {row.partOfSpeech ? (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            {row.partOfSpeech}
                          </span>
                        ) : (
                          <span className="text-slate-400 font-mono">—</span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-slate-800 dark:text-slate-200 font-medium whitespace-nowrap">
                        {row.meaning || <span className="text-rose-500 italic">Trống</span>}
                      </td>
                      <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300 italic text-[11px] whitespace-nowrap">
                        {row.exampleEn || <span className="text-slate-400 font-mono">—</span>}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        {row.isValid ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-[11px] inline-flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" /> Hợp lệ
                          </span>
                        ) : (
                          <span
                            className="text-rose-600 dark:text-rose-400 font-semibold text-[11px] inline-flex items-center gap-1"
                            title={row.errorReason}
                          >
                            <AlertCircle className="h-3 w-3" /> {row.errorReason}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-xs gap-1 p-4">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  Chưa có dữ liệu xem trước
                </span>
                <span className="text-[11px] text-slate-400">
                  Dán danh sách từ vào ô phía trên để kiểm tra kết quả phân tích theo thời gian thực
                </span>
              </div>
            )}
          </div>
        </div>

        {statusNotice && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 font-semibold flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
            <span>{statusNotice}</span>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="text-xs text-slate-500">
            {validRows.length > 0 ? (
              <span>
                Sẵn sàng import <strong>{validRows.length}</strong> từ vựng vào bộ thẻ
              </span>
            ) : (
              <span>Dán danh sách từ theo định dạng trên để bắt đầu</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-tactile-secondary py-2.5 px-4 text-xs font-semibold"
            >
              Hủy
            </button>
            <button
              type="button"
              onClick={handleExecuteImport}
              disabled={validRows.length === 0}
              className="btn-tactile-primary py-2.5 px-5 text-xs inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Upload className="h-4 w-4" />
              <span>Import {validRows.length} từ vào bộ thẻ</span>
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
