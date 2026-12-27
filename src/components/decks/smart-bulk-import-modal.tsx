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
  SlidersHorizontal,
  GripVertical,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Plus,
  Sparkles,
  EyeOff,
  Tag,
} from "lucide-react";
import { CardItem } from "@/lib/store/use-game-store";
import { findMatchingCardIndex } from "@/lib/importer/card-matching";
import {
  BasePreviewRow,
  BuiltInColumnField,
  BuiltInPresetType,
  DEFAULT_CUSTOM_COLUMNS,
  ImportColumnField,
  PRESET_COLUMN_MAPS,
  PresetType,
  UNIQUE_DATA_FIELDS,
  VALID_PRESETS,
  areColumnStructuresEqual,
  buildDynamicPlaceholder,
  cleanCustomFieldsRecord,
  detectColumnsFromHeaderLine,
  getActiveColumns,
  getCustomColumnName,
  getCustomColumnNamesFromStructure,
  isCustomColumnField,
  makeCustomColumnField,
  normalizeCustomColumnName,
  parseBulkImportLines,
  sanitizeCustomColumns,
} from "@/lib/importer/bulk-import-config";
import { ModalPortal } from "@/components/ui/modal-portal";
import { CustomDropdown, DropdownOption } from "@/components/ui/custom-dropdown";
import { useI18n, Locale } from "@/lib/i18n";

export type { ImportColumnField, PresetType };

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

export type DelimiterType = "tab" | "comma" | "semicolon" | "pipe" | "dash" | "custom";
export type DuplicateMode = "skip" | "overwrite" | "keep_both";

interface BulkImportDefaultConfig {
  preset: PresetType;
  customColumns: ImportColumnField[];
  delimiterType: DelimiterType;
  customDelimiter: string;
  duplicateMode: DuplicateMode;
}

const BULK_IMPORT_DEFAULT_STORAGE_KEY = "vocabapp-bulk-import-default-config-v1";

const VALID_DELIMITERS: DelimiterType[] = ["tab", "comma", "semicolon", "pipe", "dash", "custom"];
const VALID_DUPLICATE_MODES: DuplicateMode[] = ["skip", "overwrite", "keep_both"];

const SYSTEM_DEFAULT_CONFIG: BulkImportDefaultConfig = {
  preset: "full",
  customColumns: [...DEFAULT_CUSTOM_COLUMNS],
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
      customColumns: sanitizeCustomColumns(
        parsed.customColumns,
        SYSTEM_DEFAULT_CONFIG.customColumns
      ),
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
  cefrLevel: string;
  meaning: string;
  exampleEn: string;
  exampleVi: string;
  customFields: Record<string, string>;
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

  // 1. Compact 3 Configuration Dropdowns (loaded from user's saved default)
  const [savedDefaultConfig, setSavedDefaultConfig] = React.useState<BulkImportDefaultConfig>(() =>
    loadSavedDefaultConfig()
  );
  const [preset, setPreset] = React.useState<PresetType>(() => savedDefaultConfig.preset);
  const [customColumns, setCustomColumns] = React.useState<ImportColumnField[]>(
    () => savedDefaultConfig.customColumns
  );
  const [hasCustomizedColumns, setHasCustomizedColumns] = React.useState<boolean>(
    () => savedDefaultConfig.preset === "custom"
  );
  const [draggedColIndex, setDraggedColIndex] = React.useState<number | null>(null);
  const [dragOverColIndex, setDragOverColIndex] = React.useState<number | null>(null);
  const [newColumnName, setNewColumnName] = React.useState<string>("");
  const [newColumnError, setNewColumnError] = React.useState<string | null>(null);
  const [renamingColIndex, setRenamingColIndex] = React.useState<number | null>(null);
  const [renameColumnDraft, setRenameColumnDraft] = React.useState<string>("");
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

  const builtInColumnMeta = React.useMemo<
    Record<
      BuiltInColumnField,
      {
        label: string;
        shortLabel: string;
        required?: boolean;
        chipClass: string;
        badgeClass: string;
      }
    >
  >(
    () => ({
      word: {
        label: bi("Word", "Từ vựng"),
        shortLabel: bi("Word", "Từ"),
        required: true,
        chipClass:
          "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200",
        badgeClass: "bg-emerald-600 text-white",
      },
      meaning: {
        label: bi("Meaning", "Nghĩa"),
        shortLabel: bi("Meaning", "Nghĩa"),
        required: true,
        chipClass:
          "bg-indigo-50 dark:bg-indigo-950/50 border-indigo-300 dark:border-indigo-700 text-indigo-900 dark:text-indigo-200",
        badgeClass: "bg-indigo-600 text-white",
      },
      phoneticIpa: {
        label: bi("IPA", "Phiên âm IPA"),
        shortLabel: "IPA",
        chipClass:
          "bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-200",
        badgeClass: "bg-teal-600 text-white",
      },
      partOfSpeech: {
        label: bi("POS", "Loại từ"),
        shortLabel: bi("POS", "Loại từ"),
        chipClass:
          "bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-200",
        badgeClass: "bg-sky-600 text-white",
      },
      cefrLevel: {
        label: bi("CEFR Level", "Cấp độ CEFR"),
        shortLabel: "CEFR",
        chipClass:
          "bg-violet-50 dark:bg-violet-950/40 border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200",
        badgeClass: "bg-violet-600 text-white",
      },
      exampleEn: {
        label: bi("Example (EN)", "Ví dụ (EN)"),
        shortLabel: bi("Ex EN", "Ví dụ"),
        chipClass:
          "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200",
        badgeClass: "bg-amber-600 text-white",
      },
      exampleVi: {
        label: bi("Example (VI)", "Dịch ví dụ"),
        shortLabel: bi("Ex VI", "Dịch VD"),
        chipClass:
          "bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-200",
        badgeClass: "bg-orange-600 text-white",
      },
      ignore: {
        label: bi("Skip column", "Bỏ qua cột"),
        shortLabel: bi("Skip", "Bỏ qua"),
        chipClass:
          "bg-slate-100/90 dark:bg-slate-800/80 border-dashed border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300",
        badgeClass: "bg-slate-500 text-white",
      },
    }),
    [bi]
  );

  const getColumnDisplayMeta = React.useCallback(
    (col: ImportColumnField) => {
      if (isCustomColumnField(col)) {
        const customName = getCustomColumnName(col);
        return {
          label: customName,
          shortLabel: customName,
          required: false,
          isCustom: true,
          chipClass:
            "bg-cyan-50 dark:bg-cyan-950/50 border-cyan-300 dark:border-cyan-700 text-cyan-900 dark:text-cyan-200",
          badgeClass: "bg-cyan-600 text-white",
        };
      }
      return {
        ...builtInColumnMeta[col],
        isCustom: false,
      };
    },
    [builtInColumnMeta]
  );

  const customStructureSummary = React.useMemo(
    () => customColumns.map((col) => getColumnDisplayMeta(col).shortLabel).join(" → "),
    [customColumns, getColumnDisplayMeta]
  );

  // Suggest existing custom columns already used by cards in this deck
  const deckExistingCustomColumns = React.useMemo(() => {
    const names: string[] = [];
    const seen = new Set<string>();
    for (const card of existingCards) {
      if (!card.customFields) continue;
      for (const key of Object.keys(card.customFields)) {
        const clean = normalizeCustomColumnName(key);
        const lower = clean.toLowerCase();
        if (clean && !seen.has(lower)) {
          seen.add(lower);
          names.push(clean);
        }
      }
    }
    return names;
  }, [existingCards]);

  const presetOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "basic", label: bi("Basic: Word → Meaning (2 cols)", "Cơ bản: Từ vựng → Nghĩa (2 cột)") },
      { value: "standard", label: bi("Standard: Word → IPA → Meaning (3 cols)", "Tiêu chuẩn: Từ → IPA → Nghĩa (3 cột)") },
      { value: "pos_meaning", label: bi("POS: Word → POS → Meaning (3 cols)", "Từ loại: Từ → Loại từ → Nghĩa (3 cột)") },
      { value: "full", label: bi("Full: Word → POS → IPA → Meaning → Example (5 cols)", "Đầy đủ: Từ → Loại từ → IPA → Nghĩa → Ví dụ (5 cột)") },
      { value: "excel6", label: bi("Excel 6-Col: Word → IPA → Meaning → POS → Example", "Excel 6 cột: Từ → IPA → Nghĩa → Loại từ → Ví dụ (5-6 cột)") },
      {
        value: "custom",
        label: bi(
          `Custom: ${customStructureSummary} (${customColumns.length} cols)`,
          `Tùy chỉnh: ${customStructureSummary} (${customColumns.length} cột)`
        ),
        description: bi("Choose, add, skip & reorder any columns", "Tự chọn, bỏ qua & sắp xếp thứ tự cột tùy ý"),
        icon: <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />,
      },
    ],
    [bi, customStructureSummary, customColumns.length]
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

  // Sync saved defaults whenever the modal opens
  React.useEffect(() => {
    if (!isOpen) return;
    const loaded = loadSavedDefaultConfig();
    setSavedDefaultConfig(loaded);
    setPreset(loaded.preset);
    setCustomColumns(loaded.customColumns);
    setHasCustomizedColumns(loaded.preset === "custom");
    setDelimiterType(loaded.delimiterType);
    setCustomDelimiter(loaded.customDelimiter);
    setDuplicateMode(loaded.duplicateMode);
    setDefaultSavedFeedback(false);
  }, [isOpen]);

  const handleSelectPreset = (nextPreset: PresetType) => {
    if (nextPreset === "custom" && preset !== "custom" && !hasCustomizedColumns) {
      // Seed custom columns from the preset the user was just viewing for smooth tweaking
      setCustomColumns([...PRESET_COLUMN_MAPS[preset as BuiltInPresetType]]);
    }
    setPreset(nextPreset);
  };

  const handleAddCustomColumn = (field: ImportColumnField) => {
    setCustomColumns((prev) => {
      if (field === "ignore") return [...prev, field];
      if (isCustomColumnField(field)) {
        const lower = getCustomColumnName(field).toLowerCase();
        const exists = prev.some(
          (c) => isCustomColumnField(c) && getCustomColumnName(c).toLowerCase() === lower
        );
        if (exists) return prev;
        return [...prev, field];
      }
      if (prev.includes(field)) return prev;
      return [...prev, field];
    });
    setNewColumnError(null);
    setHasCustomizedColumns(true);
  };

  const handleCreateNamedColumn = (rawName?: string) => {
    const clean = normalizeCustomColumnName(rawName ?? newColumnName);
    if (!clean) {
      setNewColumnError(bi("Please enter a column name.", "Vui lòng nhập tên cột mới."));
      return;
    }

    const lower = clean.toLowerCase();
    const alreadyExists = customColumns.some(
      (c) => isCustomColumnField(c) && getCustomColumnName(c).toLowerCase() === lower
    );
    if (alreadyExists) {
      setNewColumnError(
        bi(`Column "${clean}" is already in the list.`, `Cột "${clean}" đã có trong danh sách.`)
      );
      return;
    }

    const nextField = makeCustomColumnField(clean);
    if (!nextField) return;

    setCustomColumns((prev) => [...prev, nextField]);
    setNewColumnName("");
    setNewColumnError(null);
    setHasCustomizedColumns(true);
  };

  const handleStartRenameColumn = (index: number, currentField: ImportColumnField) => {
    if (!isCustomColumnField(currentField)) return;
    setRenamingColIndex(index);
    setRenameColumnDraft(getCustomColumnName(currentField));
    setNewColumnError(null);
  };

  const handleCommitRenameColumn = () => {
    if (renamingColIndex === null) return;
    const clean = normalizeCustomColumnName(renameColumnDraft);
    const targetIdx = renamingColIndex;
    setRenamingColIndex(null);
    setRenameColumnDraft("");

    if (!clean) return;
    const lower = clean.toLowerCase();
    const duplicate = customColumns.some(
      (c, idx) =>
        idx !== targetIdx &&
        isCustomColumnField(c) &&
        getCustomColumnName(c).toLowerCase() === lower
    );
    if (duplicate) {
      setNewColumnError(
        bi(`Column "${clean}" already exists.`, `Tên cột "${clean}" bị trùng với cột khác.`)
      );
      return;
    }

    const renamedField = makeCustomColumnField(clean);
    if (!renamedField) return;
    setCustomColumns((prev) => prev.map((c, idx) => (idx === targetIdx ? renamedField : c)));
    setHasCustomizedColumns(true);
  };

  const handleRemoveCustomColumn = (index: number) => {
    if (renamingColIndex === index) {
      setRenamingColIndex(null);
      setRenameColumnDraft("");
    }
    setCustomColumns((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((_, idx) => idx !== index);
    });
    setHasCustomizedColumns(true);
  };

  const handleMoveCustomColumn = (fromIndex: number, toIndex: number) => {
    setCustomColumns((prev) => {
      if (
        fromIndex === toIndex ||
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= prev.length ||
        toIndex >= prev.length
      ) {
        return prev;
      }
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
    setHasCustomizedColumns(true);
  };

  const handleResetCustomColumns = () => {
    setCustomColumns([...DEFAULT_CUSTOM_COLUMNS]);
    setHasCustomizedColumns(true);
  };

  const isCurrentMatchingDefault =
    preset === savedDefaultConfig.preset &&
    (preset !== "custom" ||
      areColumnStructuresEqual(customColumns, savedDefaultConfig.customColumns)) &&
    delimiterType === savedDefaultConfig.delimiterType &&
    (delimiterType !== "custom" || customDelimiter === savedDefaultConfig.customDelimiter) &&
    duplicateMode === savedDefaultConfig.duplicateMode;

  const handleSaveAsDefault = () => {
    const nextConfig: BulkImportDefaultConfig = {
      preset,
      customColumns: [...customColumns],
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
    setCustomColumns([...savedDefaultConfig.customColumns]);
    setHasCustomizedColumns(savedDefaultConfig.preset === "custom");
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

  const activeColumns = React.useMemo(
    () => getActiveColumns(preset, customColumns),
    [preset, customColumns]
  );

  // Detect column structure automatically when line 1 looks like a header row
  const detectedHeaderColumns = React.useMemo(
    () => detectColumnsFromHeaderLine(rawText, actualDelimiter),
    [rawText, actualDelimiter]
  );

  const canApplyDetectedHeader =
    detectedHeaderColumns !== null &&
    !areColumnStructuresEqual(detectedHeaderColumns, activeColumns);

  const handleApplyDetectedHeader = () => {
    if (!detectedHeaderColumns) return;
    setCustomColumns(detectedHeaderColumns);
    setHasCustomizedColumns(true);
    setPreset("custom");
  };

  // Dynamic placeholder based on current delimiter & active column structure
  const dynamicPlaceholder = React.useMemo(() => {
    const s = delimiterType === "tab" ? "\t" : actualDelimiter;
    return buildDynamicPlaceholder(preset, activeColumns, s);
  }, [preset, activeColumns, delimiterType, actualDelimiter]);

  // Real-time Parser with strict delimiter splitting (NO spaces splitting, NO .filter(Boolean) on split columns)
  const rawParsedRows: BasePreviewRow[] = React.useMemo(
    () => parseBulkImportLines(rawText, actualDelimiter, activeColumns),
    [rawText, actualDelimiter, activeColumns]
  );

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
    activeColumns.includes("phoneticIpa") || draftRows.some((r) => Boolean(r.phoneticIpa));
  const showPosCol =
    activeColumns.includes("partOfSpeech") || draftRows.some((r) => Boolean(r.partOfSpeech));
  const showCefrCol =
    activeColumns.includes("cefrLevel") || draftRows.some((r) => Boolean(r.cefrLevel));
  const showExampleCol =
    activeColumns.includes("exampleEn") || draftRows.some((r) => Boolean(r.exampleEn));
  const showExampleViCol =
    activeColumns.includes("exampleVi") || draftRows.some((r) => Boolean(r.exampleVi));

  const activeCustomFieldNames = React.useMemo(() => {
    const names = getCustomColumnNamesFromStructure(activeColumns);
    const seen = new Set(names.map((n) => n.toLowerCase()));
    for (const row of draftRows) {
      for (const [k, v] of Object.entries(row.customFields || {})) {
        if (!v) continue;
        const lower = k.toLowerCase();
        if (!seen.has(lower)) {
          seen.add(lower);
          names.push(k);
        }
      }
    }
    return names;
  }, [activeColumns, draftRows]);

  const customMissingWord = preset === "custom" && !customColumns.includes("word");
  const customMissingMeaning = preset === "custom" && !customColumns.includes("meaning");
  const availableFieldsToAdd = UNIQUE_DATA_FIELDS.filter(
    (field) => !customColumns.includes(field)
  );
  const availableDeckCustomColumns = React.useMemo(() => {
    const activeCustomLower = new Set(
      getCustomColumnNamesFromStructure(customColumns).map((n) => n.toLowerCase())
    );
    return deckExistingCustomColumns.filter((name) => !activeCustomLower.has(name.toLowerCase()));
  }, [deckExistingCustomColumns, customColumns]);

  const handleStartEdit = (row: ParsedPreviewRow) => {
    setEditingRowId(row.rowId);
    setEditDraft({
      word: row.word,
      phoneticIpa: row.phoneticIpa,
      partOfSpeech: row.partOfSpeech,
      cefrLevel: row.cefrLevel,
      meaning: row.meaning,
      exampleEn: row.exampleEn,
      exampleVi: row.exampleVi,
      customFields: { ...(row.customFields || {}) },
    });
  };

  const handleCancelEdit = () => {
    setEditingRowId(null);
    setEditDraft(null);
  };

  const handleSaveEdit = () => {
    if (!editingRowId || !editDraft) return;
    const trimmedCustomFields: Record<string, string> = {};
    for (const [k, v] of Object.entries(editDraft.customFields || {})) {
      trimmedCustomFields[k] = v.trim();
    }
    setDraftRows((prev) =>
      prev.map((row) =>
        row.rowId === editingRowId
          ? {
              ...row,
              word: editDraft.word.trim(),
              phoneticIpa: editDraft.phoneticIpa.trim(),
              partOfSpeech: editDraft.partOfSpeech.trim(),
              cefrLevel: editDraft.cefrLevel.trim(),
              meaning: editDraft.meaning.trim(),
              exampleEn: editDraft.exampleEn.trim(),
              exampleVi: editDraft.exampleVi.trim(),
              customFields: trimmedCustomFields,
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
      const trimmedCustomFields: Record<string, string> = {};
      for (const [k, v] of Object.entries(editDraft.customFields || {})) {
        trimmedCustomFields[k] = v.trim();
      }
      const updatedDrafts = draftRows.map((row) =>
        row.rowId === editingRowId
          ? {
              ...row,
              word: editDraft.word.trim(),
              phoneticIpa: editDraft.phoneticIpa.trim(),
              partOfSpeech: editDraft.partOfSpeech.trim(),
              cefrLevel: editDraft.cefrLevel.trim(),
              meaning: editDraft.meaning.trim(),
              exampleEn: editDraft.exampleEn.trim(),
              exampleVi: editDraft.exampleVi.trim(),
              customFields: trimmedCustomFields,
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

    const cardsPayload = finalValidRows.map((r) => {
      const cleanedCustomFields = cleanCustomFieldsRecord(r.customFields);
      return {
        word: r.word,
        phoneticIpa: r.phoneticIpa || "",
        meaning: r.meaning,
        partOfSpeech: r.partOfSpeech || "",
        ...(r.cefrLevel?.trim() ? { cefrLevel: r.cefrLevel.trim() } : {}),
        exampleEn: r.exampleEn || "",
        exampleVi: r.exampleVi || "",
        ...(cleanedCustomFields ? { customFields: cleanedCustomFields } : {}),
        srsLevel: 0,
        nextReviewDate: new Date().toISOString().split("T")[0],
      };
    });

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
                onChange={(val) => handleSelectPreset(val as PresetType)}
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

          {/* Custom Column Structure Builder */}
          {preset === "custom" && (
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#121826] border border-emerald-200/80 dark:border-emerald-900/60 space-y-3 animate-in fade-in duration-150">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{bi("Custom Column Order", "Thứ tự cột tùy chỉnh")}</span>
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
                    {bi(`${customColumns.length} cols`, `${customColumns.length} cột`)}
                  </span>
                  <span className="hidden sm:inline text-[11px] text-slate-400">
                    {bi("Drag or use arrows to reorder", "Kéo thả hoặc nhấn mũi tên để đổi vị trí")}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {canApplyDetectedHeader && detectedHeaderColumns && (
                    <button
                      type="button"
                      onClick={handleApplyDetectedHeader}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-950 border border-indigo-200 dark:border-indigo-800 transition-colors cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{bi("Detect from header", "Nhận diện từ dòng đầu")}</span>
                    </button>
                  )}
                  {!areColumnStructuresEqual(customColumns, DEFAULT_CUSTOM_COLUMNS) && (
                    <button
                      type="button"
                      onClick={handleResetCustomColumns}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>{bi("Reset", "Đặt lại")}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Ordered Draggable Column Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {customColumns.map((col, idx) => {
                  const meta = getColumnDisplayMeta(col);
                  const isDragged = draggedColIndex === idx;
                  const isDragTarget =
                    dragOverColIndex === idx && draggedColIndex !== null && draggedColIndex !== idx;
                  const isRenamingThis = renamingColIndex === idx;

                  return (
                    <React.Fragment key={`${col}-${idx}`}>
                      <div
                        draggable={!isRenamingThis}
                        onDragStart={(e) => {
                          if (isRenamingThis) return;
                          setDraggedColIndex(idx);
                          e.dataTransfer.effectAllowed = "move";
                          e.dataTransfer.setData("text/plain", String(idx));
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          e.dataTransfer.dropEffect = "move";
                          if (dragOverColIndex !== idx) setDragOverColIndex(idx);
                        }}
                        onDragLeave={() => {
                          if (dragOverColIndex === idx) setDragOverColIndex(null);
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          const fromIdx =
                            draggedColIndex !== null
                              ? draggedColIndex
                              : Number(e.dataTransfer.getData("text/plain"));
                          if (!Number.isNaN(fromIdx)) {
                            handleMoveCustomColumn(fromIdx, idx);
                          }
                          setDraggedColIndex(null);
                          setDragOverColIndex(null);
                        }}
                        onDragEnd={() => {
                          setDraggedColIndex(null);
                          setDragOverColIndex(null);
                        }}
                        className={`inline-flex items-center gap-1.5 pl-1.5 pr-1 py-1 rounded-xl border text-xs font-semibold transition-all select-none ${
                          meta.chipClass
                        } ${isDragged ? "opacity-45 scale-95" : ""} ${
                          isDragTarget
                            ? "ring-2 ring-emerald-500 ring-offset-1 dark:ring-offset-[#121826]"
                            : ""
                        }`}
                      >
                        <span
                          className="cursor-grab active:cursor-grabbing opacity-50 hover:opacity-100"
                          title={bi("Drag to reorder", "Kéo để đổi vị trí")}
                        >
                          <GripVertical className="h-3.5 w-3.5" />
                        </span>
                        <span
                          className={`h-4 min-w-[16px] px-1 rounded-md text-[10px] font-mono font-bold inline-flex items-center justify-center ${meta.badgeClass}`}
                        >
                          {idx + 1}
                        </span>

                        {isRenamingThis ? (
                          <input
                            type="text"
                            autoFocus
                            value={renameColumnDraft}
                            onChange={(e) => setRenameColumnDraft(e.target.value)}
                            onBlur={handleCommitRenameColumn}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                handleCommitRenameColumn();
                              } else if (e.key === "Escape") {
                                e.preventDefault();
                                setRenamingColIndex(null);
                                setRenameColumnDraft("");
                              }
                            }}
                            className="w-28 h-5 px-1.5 rounded bg-white dark:bg-slate-900 border border-cyan-400 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none"
                          />
                        ) : (
                          <span
                            onDoubleClick={() => {
                              if (meta.isCustom) handleStartRenameColumn(idx, col);
                            }}
                            className={`inline-flex items-center gap-1 whitespace-nowrap ${
                              meta.isCustom ? "cursor-text" : ""
                            }`}
                            title={
                              meta.isCustom
                                ? bi("Custom column (double-click to rename)", "Cột tự tạo (nhấp đúp để đổi tên)")
                                : undefined
                            }
                          >
                            {col === "ignore" && <EyeOff className="h-3 w-3 opacity-70" />}
                            {meta.isCustom && <Tag className="h-3 w-3 opacity-80" />}
                            <span>{meta.label}</span>
                            {meta.required && (
                              <span className="text-rose-500 font-bold" title={bi("Required", "Bắt buộc")}>
                                *
                              </span>
                            )}
                          </span>
                        )}

                        <div className="inline-flex items-center gap-0.5 ml-0.5 pl-1 border-l border-current/15">
                          {meta.isCustom && !isRenamingThis && (
                            <button
                              type="button"
                              onClick={() => handleStartRenameColumn(idx, col)}
                              className="h-5 w-5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 inline-flex items-center justify-center transition-colors cursor-pointer"
                              title={bi("Rename column", "Đổi tên cột")}
                              aria-label={bi("Rename column", "Đổi tên cột")}
                            >
                              <Edit2 className="h-2.5 w-2.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveCustomColumn(idx, idx - 1)}
                            className="h-5 w-5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 disabled:opacity-25 disabled:pointer-events-none inline-flex items-center justify-center transition-colors cursor-pointer"
                            title={bi("Move left", "Dịch sang trái")}
                            aria-label={bi("Move column left", "Dịch cột sang trái")}
                          >
                            <ChevronLeft className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === customColumns.length - 1}
                            onClick={() => handleMoveCustomColumn(idx, idx + 1)}
                            className="h-5 w-5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 disabled:opacity-25 disabled:pointer-events-none inline-flex items-center justify-center transition-colors cursor-pointer"
                            title={bi("Move right", "Dịch sang phải")}
                            aria-label={bi("Move column right", "Dịch cột sang phải")}
                          >
                            <ChevronRight className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            disabled={customColumns.length <= 1}
                            onClick={() => handleRemoveCustomColumn(idx)}
                            className="h-5 w-5 rounded-md hover:bg-rose-500/15 hover:text-rose-600 dark:hover:text-rose-400 disabled:opacity-25 disabled:pointer-events-none inline-flex items-center justify-center transition-colors cursor-pointer"
                            title={bi("Remove column", "Xóa cột này")}
                            aria-label={bi("Remove column", "Xóa cột")}
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      {idx < customColumns.length - 1 && (
                        <ArrowRight className="h-3 w-3 text-slate-300 dark:text-slate-600 flex-shrink-0" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Create Arbitrary New Column Row */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800/90 space-y-2">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="relative flex-1">
                    <Tag className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={newColumnName}
                      onChange={(e) => {
                        setNewColumnName(e.target.value);
                        if (newColumnError) setNewColumnError(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleCreateNamedColumn();
                        }
                      }}
                      placeholder={bi(
                        "Create any new column (e.g. Synonyms, Collocation, Note, Topic...)",
                        "Nhập tên cột mới tùy ý (VD: Đồng nghĩa, Collocation, Mẹo nhớ, Ghi chú...)"
                      )}
                      className="w-full h-8 pl-8 pr-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/60 focus:border-cyan-400"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCreateNamedColumn()}
                    disabled={!newColumnName.trim()}
                    className="h-8 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 bg-cyan-600 hover:bg-cyan-700 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{bi("Add new column", "Thêm cột mới")}</span>
                  </button>
                </div>

                {newColumnError && (
                  <div className="text-[11px] font-medium text-rose-600 dark:text-rose-400 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3 flex-shrink-0" />
                    <span>{newColumnError}</span>
                  </div>
                )}

                {/* Quick-add Built-in, Deck Existing Custom & Skip Columns */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-0.5">
                    {bi("Quick add:", "Thêm nhanh:")}
                  </span>

                  {availableFieldsToAdd.map((field) => {
                    const meta = builtInColumnMeta[field];
                    const isMissingRequired = Boolean(meta.required);
                    return (
                      <button
                        key={field}
                        type="button"
                        onClick={() => handleAddCustomColumn(field)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                          isMissingRequired
                            ? "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-700 hover:bg-rose-100 dark:hover:bg-rose-950"
                            : "bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30"
                        }`}
                      >
                        <Plus className="h-3 w-3" />
                        <span>{meta.label}</span>
                        {meta.required && <span className="text-rose-500">*</span>}
                      </button>
                    );
                  })}

                  {availableDeckCustomColumns.map((colName) => (
                    <button
                      key={`deck-col-${colName}`}
                      type="button"
                      onClick={() => handleCreateNamedColumn(colName)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border border-cyan-200 dark:border-cyan-800 bg-cyan-50/60 dark:bg-cyan-950/30 text-cyan-800 dark:text-cyan-300 hover:bg-cyan-100/70 dark:hover:bg-cyan-950/60 transition-colors cursor-pointer"
                      title={bi("Custom column already used in this deck", "Cột tùy chỉnh đã có trong bộ thẻ này")}
                    >
                      <Plus className="h-3 w-3" />
                      <Tag className="h-2.5 w-2.5 opacity-80" />
                      <span>{colName}</span>
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => handleAddCustomColumn("ignore")}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border border-dashed border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 bg-slate-50/70 dark:bg-slate-900/50 hover:border-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    title={bi(
                      "Ignore an extra column (e.g. row number, tag, or date)",
                      "Bỏ qua một cột thừa trong dữ liệu (ví dụ: STT, ghi chú, ngày tháng)"
                    )}
                  >
                    <Plus className="h-3 w-3" />
                    <span>{bi("Skip column", "Bỏ qua cột")}</span>
                  </button>
                </div>
              </div>

              {(customMissingWord || customMissingMeaning) && (
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/70 text-[11px] font-medium text-rose-700 dark:text-rose-300">
                  <AlertCircle className="h-3.5 w-3.5 text-rose-500 flex-shrink-0" />
                  <span>
                    {customMissingWord && customMissingMeaning
                      ? bi(
                          'Add both "Word" and "Meaning" columns so rows can be imported.',
                          'Cần có cả cột "Từ vựng" và "Nghĩa" để import thẻ hợp lệ.'
                        )
                      : customMissingWord
                      ? bi(
                          'Missing required "Word" column — click "+ Word *" above to add it.',
                          'Thiếu cột bắt buộc "Từ vựng" — bấm "+ Từ vựng *" ở trên để thêm.'
                        )
                      : bi(
                          'Missing required "Meaning" column — click "+ Meaning *" above to add it.',
                          'Thiếu cột bắt buộc "Nghĩa" — bấm "+ Nghĩa *" ở trên để thêm.'
                        )}
                  </span>
                </div>
              )}
            </div>
          )}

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
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
            <div className="flex flex-wrap items-center gap-2">
              <span>{bi("Paste raw data here:", "Dán dữ liệu thô vào đây:")}</span>
              {canApplyDetectedHeader && detectedHeaderColumns && preset !== "custom" && (
                <button
                  type="button"
                  onClick={handleApplyDetectedHeader}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-950 transition-colors cursor-pointer"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>
                    {bi(
                      `Auto-map header (${detectedHeaderColumns.length} cols)`,
                      `Tự khớp dòng tiêu đề (${detectedHeaderColumns.length} cột)`
                    )}
                  </span>
                </button>
              )}
            </div>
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
                    {showCefrCol && (
                      <th className="py-2.5 px-3 whitespace-nowrap min-w-[76px]">CEFR</th>
                    )}
                    <th className="py-2.5 px-4 whitespace-nowrap min-w-[180px]">{bi("Meaning", "Nghĩa tiếng Việt")}</th>
                    {showExampleCol && (
                      <th className="py-2.5 px-4 whitespace-nowrap min-w-[180px]">{bi("Example", "Câu ví dụ")}</th>
                    )}
                    {showExampleViCol && (
                      <th className="py-2.5 px-4 whitespace-nowrap min-w-[180px]">{bi("Example (VI)", "Dịch ví dụ")}</th>
                    )}
                    {activeCustomFieldNames.map((colName) => (
                      <th
                        key={`th-custom-${colName}`}
                        className="py-2.5 px-3 whitespace-nowrap min-w-[140px] text-cyan-700 dark:text-cyan-300"
                      >
                        <span className="inline-flex items-center gap-1">
                          <Tag className="h-3 w-3 opacity-80" />
                          <span>{colName}</span>
                        </span>
                      </th>
                    ))}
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

                        {/* Cấp độ CEFR */}
                        {showCefrCol && (
                          <td className="py-2 px-3 whitespace-nowrap">
                            {isEditing ? (
                              <input
                                type="text"
                                value={editDraft.cefrLevel}
                                onChange={(e) =>
                                  setEditDraft((prev) =>
                                    prev ? { ...prev, cefrLevel: e.target.value } : prev
                                  )
                                }
                                onKeyDown={handleEditKeyDown}
                                placeholder="B2"
                                className="w-full min-w-[56px] h-7 px-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-[11px] font-mono text-violet-700 dark:text-violet-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                            ) : row.cefrLevel ? (
                              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800">
                                {row.cefrLevel}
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
                                placeholder={bi("Example sentence...", "Câu ví dụ...")}
                                className="w-full min-w-[150px] h-7 px-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-[11px] text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                            ) : (
                              row.exampleEn || <span className="text-slate-400 font-mono">—</span>
                            )}
                          </td>
                        )}

                        {/* Dịch câu ví dụ */}
                        {showExampleViCol && (
                          <td className="py-2 pl-4 pr-6 text-slate-600 dark:text-slate-300 text-[11px] whitespace-nowrap">
                            {isEditing ? (
                              <input
                                type="text"
                                value={editDraft.exampleVi}
                                onChange={(e) =>
                                  setEditDraft((prev) =>
                                    prev ? { ...prev, exampleVi: e.target.value } : prev
                                  )
                                }
                                onKeyDown={handleEditKeyDown}
                                placeholder={bi("Example translation...", "Dịch câu ví dụ...")}
                                className="w-full min-w-[150px] h-7 px-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-[11px] text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                              />
                            ) : (
                              row.exampleVi || <span className="text-slate-400 font-mono">—</span>
                            )}
                          </td>
                        )}

                        {/* Các cột tùy chỉnh do người dùng tự tạo */}
                        {activeCustomFieldNames.map((colName) => {
                          const cellVal = row.customFields?.[colName] || "";
                          return (
                            <td
                              key={`td-custom-${row.rowId}-${colName}`}
                              className="py-2 px-3 text-slate-700 dark:text-slate-200 text-[11px] whitespace-nowrap"
                            >
                              {isEditing ? (
                                <input
                                  type="text"
                                  value={editDraft.customFields?.[colName] ?? ""}
                                  onChange={(e) => {
                                    const nextVal = e.target.value;
                                    setEditDraft((prev) =>
                                      prev
                                        ? {
                                            ...prev,
                                            customFields: {
                                              ...(prev.customFields || {}),
                                              [colName]: nextVal,
                                            },
                                          }
                                        : prev
                                    );
                                  }}
                                  onKeyDown={handleEditKeyDown}
                                  placeholder={`${colName}...`}
                                  className="w-full min-w-[120px] h-7 px-2 rounded-lg bg-white dark:bg-slate-900 border border-cyan-300 dark:border-cyan-700 text-[11px] text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                />
                              ) : (
                                <div className="truncate max-w-[200px]" title={cellVal || undefined}>
                                  {cellVal || <span className="text-slate-400 font-mono">—</span>}
                                </div>
                              )}
                            </td>
                          );
                        })}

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
