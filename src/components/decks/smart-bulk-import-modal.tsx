"use client";

import * as React from "react";
import {
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Copy,
  Edit2,
  Trash2,
  Check,
  RotateCcw,
  BookmarkCheck,
} from "lucide-react";
import { CardItem } from "@/lib/store/use-game-store";
import { stripHtmlTags } from "@/lib/importer/anki-excel-importer";
import { findMatchingCardIndex } from "@/lib/importer/card-matching";
import { ModalPortal } from "@/components/ui/modal-portal";
import { CustomDropdown, DropdownOption } from "@/components/ui/custom-dropdown";
import { useI18n, Locale } from "@/lib/i18n";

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
  existingCards?: CardItem[];
  onImport: (
    cards: Array<Omit<CardItem, "id" | "deckId">>,
    duplicateMode: "skip" | "overwrite" | "keep_both"
  ) => { addedCount: number; updatedCount: number; skippedCount: number };
}

export type PresetType = "basic" | "standard" | "pos_meaning" | "full" | "excel6";
export type DelimiterType = "tab" | "comma" | "semicolon" | "pipe" | "dash" | "custom";
export type DuplicateMode = "skip" | "overwrite" | "keep_both";

interface BulkImportDefaultConfig {
  preset: PresetType;
  delimiterType: DelimiterType;
  customDelimiter: string;
  duplicateMode: DuplicateMode;
}

const BULK_IMPORT_DEFAULT_STORAGE_KEY = "vocabapp-bulk-import-default-config-v1";

const VALID_PRESETS: PresetType[] = ["basic", "standard", "pos_meaning", "full", "excel6"];
const VALID_DELIMITERS: DelimiterType[] = ["tab", "comma", "semicolon", "pipe", "dash", "custom"];
const VALID_DUPLICATE_MODES: DuplicateMode[] = ["skip", "overwrite", "keep_both"];

const SYSTEM_DEFAULT_CONFIG: BulkImportDefaultConfig = {
  preset: "full",
  delimiterType: "pipe",
  customDelimiter: "",
  duplicateMode: "skip",
};

function loadSavedDefaultConfig(): BulkImportDefaultConfig {
  if (typeof window === "undefined") return SYSTEM_DEFAULT_CONFIG;
  try {
    const raw = window.localStorage.getItem(BULK_IMPORT_DEFAULT_STORAGE_KEY);
    if (!raw) return SYSTEM_DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<BulkImportDefaultConfig>;
    return {
      preset: VALID_PRESETS.includes(parsed.preset as PresetType)
        ? (parsed.preset as PresetType)
        : SYSTEM_DEFAULT_CONFIG.preset,
      delimiterType: VALID_DELIMITERS.includes(parsed.delimiterType as DelimiterType)
        ? (parsed.delimiterType as DelimiterType)
        : SYSTEM_DEFAULT_CONFIG.delimiterType,
      customDelimiter:
        typeof parsed.customDelimiter === "string" ? parsed.customDelimiter : "",
      duplicateMode: VALID_DUPLICATE_MODES.includes(parsed.duplicateMode as DuplicateMode)
        ? (parsed.duplicateMode as DuplicateMode)
        : SYSTEM_DEFAULT_CONFIG.duplicateMode,
    };
  } catch {
    return SYSTEM_DEFAULT_CONFIG;
  }
}

interface BasePreviewRow {
  rowId: string;
  rawText: string;
  word: string;
  phoneticIpa: string;
  meaning: string;
  partOfSpeech: string;
  exampleEn: string;
  exampleVi: string;
}

interface ParsedPreviewRow extends BasePreviewRow {
  index: number;
  isValid: boolean;
  isDuplicate: boolean;
  errorReason?: string;
}

interface EditRowDraft {
  word: string;
  phoneticIpa: string;
  partOfSpeech: string;
  meaning: string;
  exampleEn: string;
  exampleVi: string;
}

function validatePreviewRow(
  word: string,
  meaning: string,
  locale: Locale = "en"
): { isValid: boolean; errorReason: string } {
  const isVi = locale === "vi";
  const cleanWord = word.trim();
  const cleanMeaning = meaning.trim();
  if (!cleanWord && !cleanMeaning) {
    return { isValid: false, errorReason: isVi ? "Thiếu từ & nghĩa" : "Missing word & meaning" };
  }
  if (!cleanWord) {
    return { isValid: false, errorReason: isVi ? "Thiếu từ vựng" : "Missing word" };
  }
  if (!cleanMeaning) {
    return { isValid: false, errorReason: isVi ? "Thiếu nghĩa" : "Missing meaning" };
  }
  return { isValid: true, errorReason: "" };
}

export function SmartBulkImportModal({
  isOpen,
  onClose,
  deckName,
  existingCards = [],
  onImport,
}: SmartBulkImportModalProps) {
  const { locale, bi } = useI18n();

  const presetOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "basic", label: bi("Basic: Word → Meaning (2 cols)", "Cơ bản: Từ vựng → Nghĩa (2 cột)") },
      { value: "standard", label: bi("Standard: Word → IPA → Meaning (3 cols)", "Tiêu chuẩn: Từ → IPA → Nghĩa (3 cột)") },
      { value: "pos_meaning", label: bi("POS: Word → POS → Meaning (3 cols)", "Từ loại: Từ → Loại từ → Nghĩa (3 cột)") },
      { value: "full", label: bi("Full: Word → POS → IPA → Meaning → Example (5 cols)", "Đầy đủ: Từ → Loại từ → IPA → Nghĩa → Ví dụ (5 cột)") },
      { value: "excel6", label: bi("Excel 6-Col: Word → IPA → Meaning → POS → Example", "Excel 6 cột: Từ → IPA → Nghĩa → Loại từ → Ví dụ (5-6 cột)") },
    ],
    [bi]
  );

  const delimiterOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "tab", label: bi("Tab (Excel / Google Sheets)", "Tab (Excel / Google Sheets)") },
      { value: "comma", label: bi("Comma (,)", "Dấu phẩy (,)") },
      { value: "semicolon", label: bi("Semicolon (;)", "Chấm phẩy (;)") },
      { value: "pipe", label: bi("Pipe (|)", "Gạch đứng (|)") },
      { value: "dash", label: bi("Dash ( - )", "Gạch ngang ( - )") },
      { value: "custom", label: bi("Custom...", "Tùy chỉnh...") },
    ],
    [bi]
  );

  const duplicateOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "skip", label: bi("Skip existing words", "Bỏ qua từ đã có") },
      { value: "overwrite", label: bi("Overwrite existing words", "Ghi đè cập nhật từ cũ") },
      { value: "keep_both", label: bi("Keep both (add duplicate)", "Vẫn thêm mới") },
    ],
    [bi]
  );
  // 1. Compact 3 Configuration Dropdowns (loaded from user's saved default)
  const [savedDefaultConfig, setSavedDefaultConfig] = React.useState<BulkImportDefaultConfig>(() =>
    loadSavedDefaultConfig()
  );
  const [preset, setPreset] = React.useState<PresetType>(() => savedDefaultConfig.preset);
  const [delimiterType, setDelimiterType] = React.useState<DelimiterType>(
    () => savedDefaultConfig.delimiterType
  );
  const [customDelimiter, setCustomDelimiter] = React.useState<string>(
    () => savedDefaultConfig.customDelimiter
  );
  const [duplicateMode, setDuplicateMode] = React.useState<DuplicateMode>(
    () => savedDefaultConfig.duplicateMode
  );
  const [defaultSavedFeedback, setDefaultSavedFeedback] = React.useState<boolean>(false);

  // Sync saved defaults whenever the modal opens
  React.useEffect(() => {
    if (!isOpen) return;
    const loaded = loadSavedDefaultConfig();
    setSavedDefaultConfig(loaded);
    setPreset(loaded.preset);
    setDelimiterType(loaded.delimiterType);
    setCustomDelimiter(loaded.customDelimiter);
    setDuplicateMode(loaded.duplicateMode);
    setDefaultSavedFeedback(false);
  }, [isOpen]);

  const isCurrentMatchingDefault =
    preset === savedDefaultConfig.preset &&
    delimiterType === savedDefaultConfig.delimiterType &&
    (delimiterType !== "custom" || customDelimiter === savedDefaultConfig.customDelimiter) &&
    duplicateMode === savedDefaultConfig.duplicateMode;

  const handleSaveAsDefault = () => {
    const nextConfig: BulkImportDefaultConfig = {
      preset,
      delimiterType,
      customDelimiter: delimiterType === "custom" ? customDelimiter : "",
      duplicateMode,
    };
    try {
      window.localStorage.setItem(BULK_IMPORT_DEFAULT_STORAGE_KEY, JSON.stringify(nextConfig));
    } catch {
      // Ignore storage quota errors
    }
    setSavedDefaultConfig(nextConfig);
    setDefaultSavedFeedback(true);
    setTimeout(() => setDefaultSavedFeedback(false), 2000);
  };

  const handleRestoreDefaultConfig = () => {
    setPreset(savedDefaultConfig.preset);
    setDelimiterType(savedDefaultConfig.delimiterType);
    setCustomDelimiter(savedDefaultConfig.customDelimiter);
    setDuplicateMode(savedDefaultConfig.duplicateMode);
  };

  // Raw Input & Status Notice
  const [rawText, setRawText] = React.useState<string>("");
  const [statusNotice, setStatusNotice] = React.useState<string | null>(null);

  // Editable Preview State
  const [draftRows, setDraftRows] = React.useState<BasePreviewRow[]>([]);
  const [hasManualPreviewChanges, setHasManualPreviewChanges] = React.useState<boolean>(false);
  const [editingRowId, setEditingRowId] = React.useState<string | null>(null);
  const [editDraft, setEditDraft] = React.useState<EditRowDraft | null>(null);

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
  const rawParsedRows: BasePreviewRow[] = React.useMemo(() => {
    if (!rawText.trim()) return [];

    const lines = rawText.split(/\r?\n/);
    const results: BasePreviewRow[] = [];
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

      results.push({
        rowId: `row_${lineIdx}`,
        rawText: rawLine,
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

  // Đồng bộ lại bản preview khi người dùng thay đổi dữ liệu thô, preset hoặc ký tự ngăn cách
  React.useEffect(() => {
    setDraftRows(rawParsedRows);
    setEditingRowId(null);
    setEditDraft(null);
    setHasManualPreviewChanges(false);
    setStatusNotice(null);
  }, [rawParsedRows]);

  // Tính toán lại STT, tính hợp lệ & trạng thái trùng lặp theo thời gian thực khi sửa/xóa trên Preview
  const parsedRows: ParsedPreviewRow[] = React.useMemo(() => {
    const seenValidCandidates: Array<{ word: string; partOfSpeech?: string }> = [];

    return draftRows.map((row, idx) => {
      const { isValid, errorReason } = validatePreviewRow(row.word, row.meaning, locale);
      let isDuplicate = false;

      if (isValid) {
        const candidate = { word: row.word, partOfSpeech: row.partOfSpeech };
        isDuplicate =
          findMatchingCardIndex(existingCards, candidate) !== -1 ||
          findMatchingCardIndex(seenValidCandidates, candidate) !== -1;
        seenValidCandidates.push(candidate);
      }

      return {
        ...row,
        index: idx + 1,
        isValid,
        isDuplicate,
        errorReason,
      };
    });
  }, [draftRows, existingCards, locale]);

  const validRows = parsedRows.filter((r) => r.isValid);
  const errorRows = parsedRows.filter((r) => !r.isValid);
  const duplicateRows = validRows.filter((r) => r.isDuplicate);

  const showIpaCol =
    preset === "standard" ||
    preset === "full" ||
    preset === "excel6" ||
    draftRows.some((r) => Boolean(r.phoneticIpa));
  const showPosCol =
    preset === "pos_meaning" ||
    preset === "full" ||
    preset === "excel6" ||
    draftRows.some((r) => Boolean(r.partOfSpeech));
  const showExampleCol =
    preset === "full" ||
    preset === "excel6" ||
    draftRows.some((r) => Boolean(r.exampleEn));

  const handleStartEdit = (row: ParsedPreviewRow) => {
    setEditingRowId(row.rowId);
    setEditDraft({
      word: row.word,
      phoneticIpa: row.phoneticIpa,
      partOfSpeech: row.partOfSpeech,
      meaning: row.meaning,
      exampleEn: row.exampleEn,
      exampleVi: row.exampleVi,
    });
  };

  const handleCancelEdit = () => {
    setEditingRowId(null);
    setEditDraft(null);
  };

  const handleSaveEdit = () => {
    if (!editingRowId || !editDraft) return;
    setDraftRows((prev) =>
      prev.map((row) =>
        row.rowId === editingRowId
          ? {
              ...row,
              word: editDraft.word.trim(),
              phoneticIpa: editDraft.phoneticIpa.trim(),
              partOfSpeech: editDraft.partOfSpeech.trim(),
              meaning: editDraft.meaning.trim(),
              exampleEn: editDraft.exampleEn.trim(),
              exampleVi: editDraft.exampleVi.trim(),
            }
          : row
      )
    );
    setHasManualPreviewChanges(true);
    setEditingRowId(null);
    setEditDraft(null);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSaveEdit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      handleCancelEdit();
    }
  };

  const handleDeleteRow = (rowId: string) => {
    setDraftRows((prev) => prev.filter((row) => row.rowId !== rowId));
    if (editingRowId === rowId) {
      setEditingRowId(null);
      setEditDraft(null);
    }
    setHasManualPreviewChanges(true);
  };

  const handleDeleteErrorRows = () => {
    const errorIds = new Set(errorRows.map((r) => r.rowId));
    setDraftRows((prev) => prev.filter((row) => !errorIds.has(row.rowId)));
    if (editingRowId && errorIds.has(editingRowId)) {
      setEditingRowId(null);
      setEditDraft(null);
    }
    setHasManualPreviewChanges(true);
  };

  const handleResetPreview = () => {
    setDraftRows(rawParsedRows);
    setEditingRowId(null);
    setEditDraft(null);
    setHasManualPreviewChanges(false);
  };

  const handleExecuteImport = () => {
    // Tự động áp dụng dòng đang sửa dở nếu người dùng bấm Import luôn
    let effectiveRows = parsedRows;
    if (editingRowId && editDraft) {
      const updatedDrafts = draftRows.map((row) =>
        row.rowId === editingRowId
          ? {
              ...row,
              word: editDraft.word.trim(),
              phoneticIpa: editDraft.phoneticIpa.trim(),
              partOfSpeech: editDraft.partOfSpeech.trim(),
              meaning: editDraft.meaning.trim(),
              exampleEn: editDraft.exampleEn.trim(),
              exampleVi: editDraft.exampleVi.trim(),
            }
          : row
      );
      setDraftRows(updatedDrafts);
      setEditingRowId(null);
      setEditDraft(null);
      effectiveRows = updatedDrafts.map((row, idx) => {
        const { isValid, errorReason } = validatePreviewRow(row.word, row.meaning, locale);
        return { ...row, index: idx + 1, isValid, isDuplicate: false, errorReason };
      });
    }

    const finalValidRows = effectiveRows.filter((r) => r.isValid);
    if (finalValidRows.length === 0) return;

    const cardsPayload = finalValidRows.map((r) => ({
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
    const summaryParts: string[] = [];
    if (result.addedCount > 0)
      summaryParts.push(bi(`added ${result.addedCount} new`, `thêm mới ${result.addedCount} từ`));
    if (result.updatedCount > 0)
      summaryParts.push(bi(`overwrote ${result.updatedCount}`, `ghi đè ${result.updatedCount} từ`));
    if (result.skippedCount > 0)
      summaryParts.push(
        bi(`skipped ${result.skippedCount} duplicate`, `bỏ qua ${result.skippedCount} từ trùng`)
      );

    setStatusNotice(
      summaryParts.length > 0
        ? bi(`Import complete: ${summaryParts.join(", ")}.`, `Hoàn tất import: ${summaryParts.join(", ")}.`)
        : bi("No changes were applied.", "Không có thay đổi nào được áp dụng.")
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
                <span>{bi("Bulk Vocabulary Import", "Import từ vựng hàng loạt")}</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {bi("Quickly import words into deck: ", "Nhập danh sách từ nhanh vào bộ: ")}
                <strong className="text-slate-700 dark:text-slate-200">"{deckName}"</strong>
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
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Select 1: Column Preset */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {bi("Column Structure", "Cấu trúc thứ tự cột")}
              </label>
              <CustomDropdown
                value={preset}
                onChange={(val) => setPreset(val as PresetType)}
                options={presetOptions}
              />
            </div>

            {/* Select 2: Delimiter */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {bi("Delimiter", "Ký tự ngăn cách")}
              </label>
              <div className="flex gap-2">
                <CustomDropdown
                  value={delimiterType}
                  onChange={(val) => setDelimiterType(val as DelimiterType)}
                  options={delimiterOptions}
                  className="flex-1"
                />

                {delimiterType === "custom" && (
                  <input
                    type="text"
                    value={customDelimiter}
                    onChange={(e) => setCustomDelimiter(e.target.value)}
                    placeholder={bi("Char...", "Ký tự...")}
                    className="w-24 h-10 px-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-center focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs"
                  />
                )}
              </div>
            </div>

            {/* Select 3: Duplicate Handling */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {bi("Duplicate Handling", "Xử lý từ trùng lặp")}
              </label>
              <CustomDropdown
                value={duplicateMode}
                onChange={(val) => setDuplicateMode(val as DuplicateMode)}
                options={duplicateOptions}
              />
            </div>
          </div>

          {/* Default Config Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-200/70 dark:border-slate-800">
            <div className="text-[11px] flex items-center gap-1.5">
              {defaultSavedFeedback ? (
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                  <Check className="h-3.5 w-3.5" />
                  {bi("Saved as your default import configuration!", "Đã lưu làm cấu hình import mặc định!")}
                </span>
              ) : isCurrentMatchingDefault ? (
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <BookmarkCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  {bi("Using your saved default configuration", "Đang dùng cấu hình mặc định")}
                </span>
              ) : (
                <span className="text-amber-700 dark:text-amber-400 font-medium">
                  {bi("Configuration modified from default", "Cấu hình đã thay đổi so với mặc định")}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {!isCurrentMatchingDefault && (
                <>
                  <button
                    type="button"
                    onClick={handleRestoreDefaultConfig}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{bi("Restore default", "Về mặc định")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveAsDefault}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 transition-colors cursor-pointer"
                  >
                    <BookmarkCheck className="h-3 w-3" />
                    <span>{bi("Set as default", "Đặt làm mặc định")}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3.1 RAW INPUT TEXTAREA (FIXED HEIGHT & 2-WAY SCROLL) */}
        {/* ========================================================================= */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>{bi("Paste raw data here:", "Dán dữ liệu thô vào đây:")}</span>
            <span className="text-[11px] text-slate-400 font-normal">
              {bi("Supports ", "Hỗ trợ phím tắt ")}
              <kbd className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono">Ctrl + V</kbd>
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
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                {bi(`${validRows.length} valid`, `${validRows.length} từ hợp lệ`)}
              </span>

              {duplicateRows.length > 0 && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold border border-amber-200 dark:border-amber-800">
                  <RefreshCw className="h-3.5 w-3.5 text-amber-600" />
                  {bi(`${duplicateRows.length} duplicate`, `${duplicateRows.length} từ trùng`)} (
                  {duplicateMode === "overwrite"
                    ? bi("will overwrite", "sẽ ghi đè")
                    : duplicateMode === "skip"
                    ? bi("will skip", "sẽ bỏ qua")
                    : bi("add new", "thêm mới")}
                  )
                </span>
              )}

              {errorRows.length > 0 && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 font-bold border border-rose-200 dark:border-rose-800">
                  <AlertCircle className="h-3.5 w-3.5 text-rose-600" />
                  {bi(`${errorRows.length} invalid`, `${errorRows.length} dòng lỗi`)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {errorRows.length > 0 && (
                <button
                  type="button"
                  onClick={handleDeleteErrorRows}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/70 border border-rose-200 dark:border-rose-800/60 transition-colors"
                  title={bi("Remove all invalid rows from preview", "Xóa tất cả các dòng bị lỗi khỏi bảng xem trước")}
                >
                  <Trash2 className="h-3 w-3" />
                  <span>{bi("Remove invalid", "Xóa dòng lỗi")}</span>
                </button>
              )}

              {hasManualPreviewChanges && (
                <button
                  type="button"
                  onClick={handleResetPreview}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
                  title={bi("Restore preview from original raw text", "Khôi phục bảng xem trước từ dữ liệu thô ban đầu")}
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{bi("Reset preview", "Khôi phục gốc")}</span>
                </button>
              )}

              {!hasManualPreviewChanges && errorRows.length === 0 && (
                <span className="text-[11px] text-slate-400 font-normal">
                  {bi("Double-click any row to quick edit", "Nhấp đúp vào dòng để sửa nhanh")}
                </span>
              )}
            </div>
          </div>

          <div className="h-56 min-h-[224px] max-h-[224px] w-full overflow-auto border border-slate-200 dark:border-slate-800 rounded-xl relative bg-white dark:bg-[#121826]">
            {parsedRows.length > 0 ? (
              <table className="w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 z-20 shadow-xs border-b border-slate-200 dark:border-slate-800 font-semibold text-[11px]">
                  <tr>
                    <th className="py-2.5 px-3 w-12 whitespace-nowrap">#</th>
                    <th className="py-2.5 px-3 whitespace-nowrap min-w-[160px]">{bi("Word", "Từ vựng")}</th>
                    {showIpaCol && (
                      <th className="py-2.5 px-3 whitespace-nowrap min-w-[120px]">{bi("IPA", "Phiên âm")}</th>
                    )}
                    {showPosCol && (
                      <th className="py-2.5 px-3 whitespace-nowrap min-w-[90px]">{bi("POS", "Loại từ")}</th>
                    )}
                    <th className="py-2.5 px-4 whitespace-nowrap min-w-[180px]">{bi("Meaning", "Nghĩa tiếng Việt")}</th>
                    {showExampleCol && (
                      <th className="py-2.5 px-4 whitespace-nowrap min-w-[180px]">{bi("Example", "Câu ví dụ")}</th>
                    )}
                    <th className="sticky right-0 z-30 py-2.5 px-3 w-20 text-right whitespace-nowrap bg-slate-50 dark:bg-slate-900 border-l border-slate-200/80 dark:border-slate-800 shadow-[-6px_0_12px_-6px_rgba(15,23,42,0.12)]">
                      {bi("Actions", "Thao tác")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-[#121826]">
                  {parsedRows.map((row) => {
                    const isEditing = editingRowId === row.rowId && editDraft !== null;
                    const stickyActionBg = isEditing
                      ? "bg-indigo-50 dark:bg-[#1a2238]"
                      : !row.isValid
                      ? "bg-rose-50 dark:bg-[#231724]"
                      : "bg-white dark:bg-[#121826] group-hover:bg-slate-50 dark:group-hover:bg-[#171f30]";

                    const statusTitle = isEditing
                      ? bi("Editing...", "Đang sửa...")
                      : !row.isValid
                      ? row.errorReason || bi("Invalid", "Lỗi")
                      : row.isDuplicate
                      ? duplicateMode === "overwrite"
                        ? bi("Duplicate • Will overwrite", "Trùng • Sẽ ghi đè")
                        : duplicateMode === "skip"
                        ? bi("Duplicate • Will skip", "Trùng • Sẽ bỏ qua")
                        : bi("Duplicate • Will add new", "Trùng • Sẽ thêm mới")
                      : bi("Valid", "Hợp lệ");

                    return (
                      <tr
                        key={row.rowId}
                        onDoubleClick={() => {
                          if (!isEditing) handleStartEdit(row);
                        }}
                        className={`group ${
                          isEditing
                            ? "bg-indigo-50/70 dark:bg-indigo-950/30"
                            : row.isValid
                            ? "hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors"
                            : "bg-rose-50/50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400"
                        }`}
                      >
                        <td className="py-2 px-3 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                          {row.index}
                        </td>

                        {/* Từ vựng + Icon trạng thái */}
                        <td className="py-2 px-3 font-bold font-display text-slate-900 dark:text-white">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="inline-flex items-center flex-shrink-0"
                              title={statusTitle}
                              aria-label={statusTitle}
                            >
                              {isEditing ? (
                                <Edit2 className="h-3.5 w-3.5 text-indigo-500" />
                              ) : !row.isValid ? (
                                <AlertCircle className="h-3.5 w-3.5 text-rose-500" />
                              ) : row.isDuplicate ? (
                                duplicateMode === "overwrite" ? (
                                  <RefreshCw className="h-3.5 w-3.5 text-amber-500" />
                                ) : duplicateMode === "skip" ? (
                                  <AlertCircle className="h-3.5 w-3.5 text-slate-400" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5 text-indigo-500" />
                                )
                              ) : (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                              )}
                            </span>

                            {isEditing ? (
                              <input
                                type="text"
                                autoFocus={!editDraft.word || Boolean(editDraft.meaning)}
                                value={editDraft.word}
                                onChange={(e) =>
                                  setEditDraft((prev) => (prev ? { ...prev, word: e.target.value } : prev))
                                }
                                onKeyDown={handleEditKeyDown}
                                placeholder="Từ vựng..."
                                className="w-full min-w-[115px] h-7 px-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                            ) : (
                              <span
                                className="truncate max-w-[180px]"
                                title={row.word || undefined}
                              >
                                {row.word || (
                                  <span className="text-rose-500 italic">
                                    {bi("Empty", "Trống")}
                                  </span>
                                )}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Phiên âm */}
                        {showIpaCol && (
                          <td className="py-2 px-3 font-mono text-emerald-600 dark:text-emerald-400 text-[11px]">
                            {isEditing ? (
                              <input
                                type="text"
                                value={editDraft.phoneticIpa}
                                onChange={(e) =>
                                  setEditDraft((prev) =>
                                    prev ? { ...prev, phoneticIpa: e.target.value } : prev
                                  )
                                }
                                onKeyDown={handleEditKeyDown}
                                placeholder="/ipa/"
                                className="w-full min-w-[100px] h-7 px-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                            ) : (
                              <div className="truncate max-w-[140px]" title={row.phoneticIpa || undefined}>
                                {row.phoneticIpa || <span className="text-slate-400 font-mono">—</span>}
                              </div>
                            )}
                          </td>
                        )}

                        {/* Loại từ */}
                        {showPosCol && (
                          <td className="py-2 px-3 whitespace-nowrap">
                            {isEditing ? (
                              <input
                                type="text"
                                value={editDraft.partOfSpeech}
                                onChange={(e) =>
                                  setEditDraft((prev) =>
                                    prev ? { ...prev, partOfSpeech: e.target.value } : prev
                                  )
                                }
                                onKeyDown={handleEditKeyDown}
                                placeholder="noun/verb..."
                                className="w-full min-w-[72px] h-7 px-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-[11px] font-mono text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                            ) : row.partOfSpeech ? (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                {row.partOfSpeech}
                              </span>
                            ) : (
                              <span className="text-slate-400 font-mono">—</span>
                            )}
                          </td>
                        )}

                        {/* Nghĩa tiếng Việt */}
                        <td className="py-2 px-4 text-slate-800 dark:text-slate-200 font-medium">
                          {isEditing ? (
                            <input
                              type="text"
                              autoFocus={Boolean(editDraft.word) && !editDraft.meaning}
                              value={editDraft.meaning}
                              onChange={(e) =>
                                setEditDraft((prev) =>
                                  prev ? { ...prev, meaning: e.target.value } : prev
                                )
                              }
                              onKeyDown={handleEditKeyDown}
                              placeholder="Nghĩa tiếng Việt..."
                              className="w-full min-w-[170px] h-7 px-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                          ) : (
                            <div className="truncate max-w-[280px]" title={row.meaning || undefined}>
                              {row.meaning || (
                                <span className="text-rose-500 italic">
                                  {bi("Empty", "Trống")}
                                </span>
                              )}
                            </div>
                          )}
                        </td>

                        {/* Câu ví dụ */}
                        {showExampleCol && (
                          <td className="py-2 pl-4 pr-6 text-slate-600 dark:text-slate-300 italic text-[11px] whitespace-nowrap">
                            {isEditing ? (
                              <input
                                type="text"
                                value={editDraft.exampleEn}
                                onChange={(e) =>
                                  setEditDraft((prev) =>
                                    prev ? { ...prev, exampleEn: e.target.value } : prev
                                  )
                                }
                                onKeyDown={handleEditKeyDown}
                                placeholder="Câu ví dụ..."
                                className="w-full min-w-[150px] h-7 px-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-[11px] text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                            ) : (
                              row.exampleEn || <span className="text-slate-400 font-mono">—</span>
                            )}
                          </td>
                        )}

                        {/* Thao tác Sửa / Xóa (Sticky bên phải) */}
                        <td
                          className={`sticky right-0 z-10 py-2 px-3 text-right whitespace-nowrap border-l border-slate-100 dark:border-slate-800/80 shadow-[-6px_0_12px_-6px_rgba(15,23,42,0.08)] transition-colors ${stickyActionBg}`}
                        >
                          {isEditing ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={handleSaveEdit}
                                className="h-6 w-6 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-colors"
                                title={bi("Save changes (Enter)", "Lưu thay đổi (Enter)")}
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={handleCancelEdit}
                                className="h-6 w-6 rounded-md bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-200 flex items-center justify-center transition-colors"
                                title={bi("Cancel edit (Esc)", "Hủy sửa (Esc)")}
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleStartEdit(row)}
                                className="h-6 w-6 rounded-md text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 flex items-center justify-center transition-colors"
                                title={bi("Edit this row (or double-click)", "Sửa dòng này (hoặc nhấp đúp)")}
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteRow(row.rowId)}
                                className="h-6 w-6 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 flex items-center justify-center transition-colors"
                                title={bi("Remove row from preview", "Xóa dòng này khỏi bản xem trước")}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-xs gap-1 p-4">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  {bi("No preview data yet", "Chưa có dữ liệu xem trước")}
                </span>
                <span className="text-[11px] text-slate-400">
                  {bi(
                    "Paste your word list above to inspect real-time parsing results",
                    "Dán danh sách từ vào ô phía trên để kiểm tra kết quả phân tích theo thời gian thực"
                  )}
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
                {bi("Ready to import ", "Sẵn sàng import ")}
                <strong>{validRows.length}</strong>
                {bi(" words into this deck", " từ vựng vào bộ thẻ")}
              </span>
            ) : (
              <span>
                {bi("Paste a word list matching the format above to begin", "Dán danh sách từ theo định dạng trên để bắt đầu")}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-tactile-secondary py-2.5 px-4 text-xs font-semibold"
            >
              {bi("Cancel", "Hủy")}
            </button>
            <button
              type="button"
              onClick={handleExecuteImport}
              disabled={validRows.length === 0}
              className="btn-tactile-primary py-2.5 px-5 text-xs inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Upload className="h-4 w-4" />
              <span>
                {bi(`Import ${validRows.length} words`, `Import ${validRows.length} từ vào bộ thẻ`)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
