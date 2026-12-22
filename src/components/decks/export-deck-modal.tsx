"use client";

import * as React from "react";
import {
  Download,
  Copy,
  Check,
  X,
  FileSpreadsheet,
  FileText,
  Layers,
  FileJson,
} from "lucide-react";
import { DeckItem } from "@/lib/data/roadmaps";
import { ModalPortal } from "@/components/ui/modal-portal";
import { CustomDropdown, DropdownOption } from "@/components/ui/custom-dropdown";
import { useI18n } from "@/lib/i18n";
import { getTodayString, isCardDue } from "@/lib/srs-engine";
import {
  buildDeckExport,
  ExportColumnPreset,
  ExportDelimiterType,
  ExportFormat,
  ExportScope,
  triggerFileDownload,
} from "@/lib/exporter/deck-exporter";

interface ExportDeckModalProps {
  deck: DeckItem | null;
  onClose: () => void;
  onExportComplete?: (message: string) => void;
}

export function ExportDeckModal({
  deck,
  onClose,
  onExportComplete,
}: ExportDeckModalProps) {
  const { bi } = useI18n();

  const [format, setFormat] = React.useState<ExportFormat>("csv");
  const [scope, setScope] = React.useState<ExportScope>("all");
  const [preset, setPreset] = React.useState<ExportColumnPreset>("full");
  const [delimiter, setDelimiter] = React.useState<ExportDelimiterType>("pipe");
  const [includeHeader, setIncludeHeader] = React.useState<boolean>(true);
  const [includeSrs, setIncludeSrs] = React.useState<boolean>(true);
  const [copied, setCopied] = React.useState<boolean>(false);

  // Reset copy state when deck or format changes
  React.useEffect(() => {
    setCopied(false);
  }, [deck?.id, format, scope, preset, delimiter, includeHeader, includeSrs]);

  // Adjust default header toggle when switching format (Anki usually omits header)
  const handleSelectFormat = (nextFormat: ExportFormat) => {
    setFormat(nextFormat);
    if (nextFormat === "anki") {
      setIncludeHeader(false);
    } else if (nextFormat === "csv") {
      setIncludeHeader(true);
    }
  };

  const todayStr = React.useMemo(() => getTodayString(), []);

  const scopeCounts = React.useMemo(() => {
    if (!deck) return { all: 0, due: 0, unmastered: 0 };
    const all = deck.cards.length;
    const due = deck.cards.filter((c) => isCardDue(c, todayStr)).length;
    const unmastered = deck.cards.filter((c) => (c.srsLevel || 0) < 5).length;
    return { all, due, unmastered };
  }, [deck, todayStr]);

  const scopeOptions: DropdownOption[] = React.useMemo(
    () => [
      {
        value: "all",
        label: bi("All words in deck", "Tất cả từ trong bộ"),
        badge: `${scopeCounts.all}`,
      },
      {
        value: "due",
        label: bi("Due today (SRS)", "Chỉ từ cần ôn hôm nay"),
        badge: `${scopeCounts.due}`,
      },
      {
        value: "unmastered",
        label: bi("Not yet mastered", "Chỉ từ chưa thuộc (SRS < 5)"),
        badge: `${scopeCounts.unmastered}`,
      },
    ],
    [bi, scopeCounts]
  );

  const presetOptions: DropdownOption[] = React.useMemo(
    () => [
      {
        value: "full",
        label: bi(
          "Full: Word → POS → IPA → Meaning → Example",
          "Đầy đủ: Từ → Loại từ → IPA → Nghĩa → Ví dụ"
        ),
      },
      {
        value: "excel6",
        label: bi(
          "Excel 6-Col: Word → IPA → Meaning → POS → Example (EN/VI)",
          "Excel 6 cột: Từ → IPA → Nghĩa → Loại từ → Ví dụ (EN/VI)"
        ),
      },
      {
        value: "basic",
        label: bi("Basic: Word → Meaning (2 cols)", "Cơ bản: Từ → Nghĩa (2 cột)"),
      },
      {
        value: "standard",
        label: bi("Standard: Word → IPA → Meaning (3 cols)", "Tiêu chuẩn: Từ → IPA → Nghĩa (3 cột)"),
      },
      {
        value: "pos_meaning",
        label: bi("POS: Word → POS → Meaning (3 cols)", "Từ loại: Từ → Loại từ → Nghĩa (3 cột)"),
      },
    ],
    [bi]
  );

  const delimiterOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "pipe", label: bi("Pipe ( | )", "Gạch đứng ( | )") },
      { value: "tab", label: bi("Tab (Excel / Sheets)", "Tab (Excel / Sheets)") },
      { value: "comma", label: bi("Comma (,)", "Dấu phẩy (,)") },
      { value: "semicolon", label: bi("Semicolon (;)", "Chấm phẩy (;)") },
      { value: "dash", label: bi("Dash ( - )", "Gạch ngang ( - )") },
    ],
    [bi]
  );

  const exportResult = React.useMemo(() => {
    if (!deck) return null;
    return buildDeckExport(
      deck,
      { format, scope, preset, delimiter, includeHeader, includeSrs },
      todayStr
    );
  }, [deck, format, scope, preset, delimiter, includeHeader, includeSrs, todayStr]);

  if (!deck || !exportResult) return null;

  const formatCards: Array<{
    id: ExportFormat;
    label: string;
    ext: string;
    desc: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "csv",
      label: "CSV (Excel)",
      ext: ".csv",
      desc: bi("Excel & Google Sheets", "Excel & Google Sheets"),
      icon: <FileSpreadsheet className="h-4 w-4" />,
    },
    {
      id: "text",
      label: bi("Bulk Text", "Text / Nhập lại"),
      ext: ".txt",
      desc: bi("Matches Bulk Import", "Khớp 100% Bulk Import"),
      icon: <FileText className="h-4 w-4" />,
    },
    {
      id: "anki",
      label: "Anki (TSV)",
      ext: ".txt",
      desc: bi("Tab-separated for Anki", "Tách Tab chuẩn Anki"),
      icon: <Layers className="h-4 w-4" />,
    },
    {
      id: "json",
      label: "JSON Backup",
      ext: ".json",
      desc: bi("Full deck + SRS data", "Sao lưu đầy đủ + SRS"),
      icon: <FileJson className="h-4 w-4" />,
    },
  ];

  const handleDownload = () => {
    if (exportResult.cardCount === 0) return;
    triggerFileDownload(exportResult.content, exportResult.filename, exportResult.mimeType);
    onExportComplete?.(
      bi(
        `Exported ${exportResult.cardCount} words to ${exportResult.filename}`,
        `Đã xuất ${exportResult.cardCount} từ ra file ${exportResult.filename}`
      )
    );
  };

  const handleCopy = async () => {
    if (exportResult.cardCount === 0) return;
    const textToCopy = exportResult.content.startsWith("\uFEFF")
      ? exportResult.content.slice(1)
      : exportResult.content;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      onExportComplete?.(
        bi(
          `Copied ${exportResult.cardCount} words to clipboard!`,
          `Đã sao chép ${exportResult.cardCount} từ vào bộ nhớ tạm!`
        )
      );
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onExportComplete?.(
        bi("Unable to access clipboard. Please download the file instead.", "Không thể truy cập clipboard. Vui lòng tải file về máy.")
      );
    }
  };

  return (
    <ModalPortal isOpen={Boolean(deck)} onClose={onClose}>
      <div
        className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-7 space-y-5 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <Download className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-extrabold font-display text-slate-900 dark:text-white truncate">
                {bi("Export Vocabulary Deck", "Xuất bộ từ vựng")}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {bi("Deck: ", "Bộ từ: ")}
                <strong className="text-slate-700 dark:text-slate-200">&ldquo;{deck.name}&rdquo;</strong>
                {" · "}
                {bi(`${deck.cards.length} words`, `${deck.cards.length} từ`)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 1. Format Selector Cards */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            {bi("1. Choose Export Format", "1. Chọn định dạng xuất")}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {formatCards.map((item) => {
              const isActive = format === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectFormat(item.id)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1 ${
                    isActive
                      ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 ring-2 ring-emerald-500/20"
                      : "bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={
                        isActive
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-slate-500 dark:text-slate-400"
                      }
                    >
                      {item.icon}
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                      {item.ext}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white pt-0.5">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                    {item.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Configuration Row */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Scope */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {bi("Words to include", "Phạm vi từ cần xuất")}
              </label>
              <CustomDropdown
                value={scope}
                onChange={(val) => setScope(val as ExportScope)}
                options={scopeOptions}
              />
            </div>

            {/* Column Preset (for non-JSON formats) */}
            {format !== "json" ? (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {bi("Column Structure", "Cấu trúc thứ tự cột")}
                </label>
                <CustomDropdown
                  value={preset}
                  onChange={(val) => setPreset(val as ExportColumnPreset)}
                  options={presetOptions}
                />
              </div>
            ) : (
              <div className="flex items-end pb-1">
                <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeSrs}
                    onChange={(e) => setIncludeSrs(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span>
                    {bi(
                      "Include SRS progress (level & next review date)",
                      "Bao gồm tiến độ SRS (cấp độ & ngày ôn tiếp theo)"
                    )}
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* Delimiter + Header row for non-JSON */}
          {format !== "json" && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              {format === "text" ? (
                <div className="flex items-center gap-2.5 sm:min-w-[260px]">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {bi("Delimiter:", "Ngăn cách:")}
                  </label>
                  <CustomDropdown
                    value={delimiter}
                    onChange={(val) => setDelimiter(val as ExportDelimiterType)}
                    options={delimiterOptions}
                    className="flex-1"
                    size="sm"
                  />
                </div>
              ) : (
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {format === "csv"
                    ? bi(
                        "UTF-8 with BOM enabled for proper Vietnamese display in Excel.",
                        "Đã bật UTF-8 BOM để mở trực tiếp bằng Excel không lỗi tiếng Việt."
                      )
                    : bi(
                        "Tab-separated columns ready for Anki Desktop / AnkiDroid import.",
                        "Tách cột bằng phím Tab, tương thích nhập thẳng vào Anki."
                      )}
                </div>
              )}

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer select-none shrink-0">
                <input
                  type="checkbox"
                  checked={includeHeader}
                  onChange={(e) => setIncludeHeader(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                />
                <span>{bi("Include header row", "Kèm dòng tiêu đề cột")}</span>
              </label>
            </div>
          )}
        </div>

        {/* 3. Live Preview */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              {bi("Preview", "Xem trước nội dung")}
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {exportResult.filename}
            </span>
          </div>

          {exportResult.cardCount > 0 ? (
            <pre className="h-44 w-full overflow-auto rounded-2xl bg-slate-950 text-slate-100 p-3.5 text-xs font-mono leading-relaxed border border-slate-800 whitespace-pre">
              {exportResult.previewText}
            </pre>
          ) : (
            <div className="h-32 w-full rounded-2xl bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center text-center p-4 text-xs text-slate-500 dark:text-slate-400 gap-1">
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {bi("No words match this filter", "Không có từ nào phù hợp bộ lọc này")}
              </span>
              <span>
                {bi(
                  "Try switching to 'All words in deck' to export everything.",
                  "Hãy thử chuyển phạm vi sang 'Tất cả từ trong bộ' để xuất toàn bộ."
                )}
              </span>
            </div>
          )}
        </div>

        {/* 4. Footer Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {bi("Ready to export ", "Sẵn sàng xuất ")}
            <strong className="text-slate-800 dark:text-slate-100">
              {exportResult.cardCount}
            </strong>
            {bi(" words", " từ vựng")}
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={exportResult.cardCount === 0}
              className="btn-tactile-secondary py-2.5 px-4 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {bi("Copied!", "Đã sao chép!")}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{bi("Copy", "Sao chép")}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={exportResult.cardCount === 0}
              className="btn-tactile-primary py-2.5 px-5 text-xs inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Download className="h-4 w-4" />
              <span>
                {bi(
                  `Download .${exportResult.extension}`,
                  `Tải file .${exportResult.extension}`
                )}
              </span>
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
