import { stripHtmlTags } from "@/lib/importer/anki-excel-importer";

export type BuiltInColumnField =
  | "word"
  | "meaning"
  | "phoneticIpa"
  | "partOfSpeech"
  | "cefrLevel"
  | "exampleEn"
  | "exampleVi"
  | "ignore";

export type CustomColumnField = `custom:${string}`;
export type ImportColumnField = BuiltInColumnField | CustomColumnField;

export type BuiltInPresetType =
  | "basic"
  | "standard"
  | "pos_meaning"
  | "full"
  | "excel6";

export type PresetType = BuiltInPresetType | "custom";

export interface BasePreviewRow {
  rowId: string;
  rawText: string;
  word: string;
  phoneticIpa: string;
  meaning: string;
  partOfSpeech: string;
  cefrLevel: string;
  exampleEn: string;
  exampleVi: string;
  customFields: Record<string, string>;
}

export const CUSTOM_COLUMN_PREFIX = "custom:";

export const ALL_BUILTIN_COLUMN_FIELDS: readonly BuiltInColumnField[] = [
  "word",
  "meaning",
  "phoneticIpa",
  "partOfSpeech",
  "cefrLevel",
  "exampleEn",
  "exampleVi",
  "ignore",
] as const;

export const UNIQUE_DATA_FIELDS: readonly Exclude<BuiltInColumnField, "ignore">[] = [
  "word",
  "meaning",
  "phoneticIpa",
  "partOfSpeech",
  "cefrLevel",
  "exampleEn",
  "exampleVi",
] as const;

export const PRESET_COLUMN_MAPS: Record<BuiltInPresetType, BuiltInColumnField[]> = {
  basic: ["word", "meaning"],
  standard: ["word", "phoneticIpa", "meaning"],
  pos_meaning: ["word", "partOfSpeech", "meaning"],
  full: ["word", "partOfSpeech", "phoneticIpa", "meaning", "exampleEn"],
  excel6: ["word", "phoneticIpa", "meaning", "partOfSpeech", "exampleEn", "exampleVi"],
};

export const DEFAULT_CUSTOM_COLUMNS: ImportColumnField[] = [
  "word",
  "partOfSpeech",
  "phoneticIpa",
  "meaning",
  "exampleEn",
];

export const VALID_PRESETS: PresetType[] = [
  "basic",
  "standard",
  "pos_meaning",
  "full",
  "excel6",
  "custom",
];

const VALID_BUILTIN_FIELD_SET = new Set<string>(ALL_BUILTIN_COLUMN_FIELDS);

export function normalizeCustomColumnName(name: string): string {
  return name.trim().replace(/\s+/g, " ").slice(0, 48);
}

export function isBuiltInColumnField(value: unknown): value is BuiltInColumnField {
  return typeof value === "string" && VALID_BUILTIN_FIELD_SET.has(value);
}

export function isCustomColumnField(value: unknown): value is CustomColumnField {
  if (typeof value !== "string" || !value.startsWith(CUSTOM_COLUMN_PREFIX)) return false;
  return normalizeCustomColumnName(value.slice(CUSTOM_COLUMN_PREFIX.length)).length > 0;
}

export function getCustomColumnName(field: CustomColumnField): string {
  return normalizeCustomColumnName(field.slice(CUSTOM_COLUMN_PREFIX.length));
}

export function makeCustomColumnField(name: string): CustomColumnField | null {
  const clean = normalizeCustomColumnName(name);
  if (!clean) return null;
  return `${CUSTOM_COLUMN_PREFIX}${clean}`;
}

export function isImportColumnField(value: unknown): value is ImportColumnField {
  return isBuiltInColumnField(value) || isCustomColumnField(value);
}

/**
 * Validate and sanitize a custom column list (e.g. loaded from localStorage).
 * Non-"ignore" built-in fields are deduplicated, and custom column names are deduplicated
 * case-insensitively while preserving order. Multiple "ignore" slots are allowed.
 */
export function sanitizeCustomColumns(
  input: unknown,
  fallback: ImportColumnField[] = DEFAULT_CUSTOM_COLUMNS
): ImportColumnField[] {
  if (!Array.isArray(input) || input.length === 0) {
    return [...fallback];
  }
  const seenBuiltIns = new Set<string>();
  const seenCustomNames = new Set<string>();
  const sanitized: ImportColumnField[] = [];

  for (const item of input) {
    if (isBuiltInColumnField(item)) {
      if (item === "ignore") {
        sanitized.push(item);
      } else if (!seenBuiltIns.has(item)) {
        seenBuiltIns.add(item);
        sanitized.push(item);
      }
    } else if (isCustomColumnField(item)) {
      const cleanName = getCustomColumnName(item);
      const lowerKey = cleanName.toLowerCase();
      if (!seenCustomNames.has(lowerKey)) {
        seenCustomNames.add(lowerKey);
        sanitized.push(`${CUSTOM_COLUMN_PREFIX}${cleanName}`);
      }
    }
  }

  return sanitized.length > 0 ? sanitized : [...fallback];
}

export function areColumnStructuresEqual(
  a: readonly ImportColumnField[],
  b: readonly ImportColumnField[]
): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export function getActiveColumns(
  preset: PresetType,
  customColumns: readonly ImportColumnField[]
): ImportColumnField[] {
  if (preset === "custom") {
    return customColumns.length > 0 ? [...customColumns] : [...DEFAULT_CUSTOM_COLUMNS];
  }
  return PRESET_COLUMN_MAPS[preset];
}

export function getCustomColumnNamesFromStructure(
  columns: readonly ImportColumnField[]
): string[] {
  const names: string[] = [];
  const seen = new Set<string>();
  for (const col of columns) {
    if (isCustomColumnField(col)) {
      const name = getCustomColumnName(col);
      const key = name.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        names.push(name);
      }
    }
  }
  return names;
}

export function cleanCustomFieldsRecord(
  record?: Record<string, string> | null
): Record<string, string> | undefined {
  if (!record || typeof record !== "object") return undefined;
  const cleaned: Record<string, string> = {};
  for (const [rawKey, rawVal] of Object.entries(record)) {
    const key = normalizeCustomColumnName(rawKey);
    const val = typeof rawVal === "string" ? rawVal.trim() : "";
    if (key && val) {
      cleaned[key] = val;
    }
  }
  return Object.keys(cleaned).length > 0 ? cleaned : undefined;
}

const HEADER_KEYWORD_TO_BUILTIN: Record<string, BuiltInColumnField> = {
  // Word
  word: "word",
  words: "word",
  vocab: "word",
  vocabulary: "word",
  term: "word",
  english: "word",
  front: "word",
  "từ": "word",
  "từ vựng": "word",
  "từ tiếng anh": "word",
  "mặt trước": "word",

  // Meaning
  meaning: "meaning",
  meanings: "meaning",
  definition: "meaning",
  def: "meaning",
  vietnamese: "meaning",
  translation: "meaning",
  back: "meaning",
  "nghĩa": "meaning",
  "nghĩa tiếng việt": "meaning",
  "định nghĩa": "meaning",
  "mặt sau": "meaning",

  // IPA
  ipa: "phoneticIpa",
  phonetic: "phoneticIpa",
  phonetics: "phoneticIpa",
  "phonetic ipa": "phoneticIpa",
  phonetic_ipa: "phoneticIpa",
  phoneticipa: "phoneticIpa",
  pronunciation: "phoneticIpa",
  "phiên âm": "phoneticIpa",
  "phiên âm ipa": "phoneticIpa",

  // Part of Speech
  pos: "partOfSpeech",
  "part of speech": "partOfSpeech",
  part_of_speech: "partOfSpeech",
  partofspeech: "partOfSpeech",
  type: "partOfSpeech",
  "word type": "partOfSpeech",
  "loại từ": "partOfSpeech",
  "từ loại": "partOfSpeech",

  // CEFR
  cefr: "cefrLevel",
  "cefr level": "cefrLevel",
  cefr_level: "cefrLevel",
  cefrlevel: "cefrLevel",
  level: "cefrLevel",
  "cấp độ": "cefrLevel",
  "cấp độ cefr": "cefrLevel",
  "trình độ": "cefrLevel",

  // Example EN
  example: "exampleEn",
  examples: "exampleEn",
  "example en": "exampleEn",
  "example (en)": "exampleEn",
  example_en: "exampleEn",
  exampleen: "exampleEn",
  sentence: "exampleEn",
  "example sentence": "exampleEn",
  "ví dụ": "exampleEn",
  "câu ví dụ": "exampleEn",
  "ví dụ en": "exampleEn",
  "ví dụ tiếng anh": "exampleEn",

  // Example VI
  "example vi": "exampleVi",
  "example (vi)": "exampleVi",
  example_vi: "exampleVi",
  examplevi: "exampleVi",
  "example translation": "exampleVi",
  exampletranslation: "exampleVi",
  "dịch ví dụ": "exampleVi",
  "dịch câu ví dụ": "exampleVi",
  "nghĩa ví dụ": "exampleVi",
  "ví dụ vi": "exampleVi",
  "ví dụ tiếng việt": "exampleVi",

  // Pure index/numbering columns default to ignore
  stt: "ignore",
  "#": "ignore",
  no: "ignore",
  "no.": "ignore",
  id: "ignore",
  index: "ignore",
  num: "ignore",
  number: "ignore",
};

function normalizeHeaderCell(cell: string): string {
  return cell
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[*:#]+$/g, "")
    .trim();
}

export function splitDelimitedLine(rawLine: string, delimiter: string): string[] {
  return rawLine.split(delimiter).map((cell) => {
    let cleaned = cell.trim();
    if (
      (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
      (cleaned.startsWith("'") && cleaned.endsWith("'"))
    ) {
      cleaned = cleaned.slice(1, -1).trim();
    }
    return stripHtmlTags(cleaned);
  });
}

/**
 * Returns true if the first non-empty line appears to be a column header row.
 */
export function isLikelyHeaderRow(
  rawParts: string[],
  customColumnNames: readonly string[] = []
): boolean {
  if (rawParts.length === 0) return false;

  const customNameSet = new Set(customColumnNames.map((n) => n.toLowerCase()));
  let recognizedCount = 0;

  for (const part of rawParts) {
    const key = normalizeHeaderCell(part);
    if (!key) continue;
    if (HEADER_KEYWORD_TO_BUILTIN[key] !== undefined || customNameSet.has(key)) {
      recognizedCount++;
    }
  }

  if (recognizedCount >= 2) return true;

  // Fallback for single-keyword header prefixes on col 0 (preserving legacy behavior)
  const firstNorm = normalizeHeaderCell(rawParts[0] || "");
  if (
    firstNorm === "word" ||
    firstNorm === "từ" ||
    firstNorm === "từ vựng" ||
    firstNorm === "front" ||
    firstNorm === "mặt trước"
  ) {
    return true;
  }

  return false;
}

/**
 * Attempts to infer a custom column structure from the first non-empty line
 * when it looks like a header row (e.g. "STT | Word | Meaning | Synonyms | Note").
 * Unknown non-empty headers are automatically promoted to user custom columns (`custom:<Header>`).
 */
export function detectColumnsFromHeaderLine(
  rawText: string,
  delimiter: string
): ImportColumnField[] | null {
  const firstNonEmpty = rawText
    .split(/\r?\n/)
    .find((line) => line.trim() !== "");
  if (!firstNonEmpty) return null;

  const rawParts = splitDelimitedLine(firstNonEmpty, delimiter);
  if (rawParts.length < 2) return null;

  let recognizedBuiltInCount = 0;
  let recognizedCoreDataCount = 0;
  const seenBuiltIn = new Set<string>();
  const seenCustom = new Set<string>();
  const detected: ImportColumnField[] = [];

  for (const part of rawParts) {
    const key = normalizeHeaderCell(part);
    const mapped = key ? HEADER_KEYWORD_TO_BUILTIN[key] : undefined;
    if (mapped) {
      recognizedBuiltInCount++;
      if (mapped !== "ignore") recognizedCoreDataCount++;

      if (mapped === "ignore") {
        detected.push("ignore");
      } else if (!seenBuiltIn.has(mapped)) {
        seenBuiltIn.add(mapped);
        detected.push(mapped);
      } else {
        detected.push("ignore");
      }
    } else {
      const cleanName = normalizeCustomColumnName(part);
      const customField = cleanName ? makeCustomColumnField(cleanName) : null;
      if (customField && !seenCustom.has(cleanName.toLowerCase())) {
        seenCustom.add(cleanName.toLowerCase());
        detected.push(customField);
      } else {
        detected.push("ignore");
      }
    }
  }

  // Require at least 2 recognized built-in header keywords (and at least 1 core data field)
  // so regular vocabulary data lines are never mistaken for headers.
  if (recognizedBuiltInCount < 2 || recognizedCoreDataCount < 1) return null;

  return detected;
}

const SAMPLE_ROWS: Array<Record<BuiltInColumnField, string>> = [
  {
    word: "resilient",
    phoneticIpa: "/rɪˈzɪl.jənt/",
    partOfSpeech: "adj",
    cefrLevel: "C1",
    meaning: "kiên cường, phục hồi nhanh",
    exampleEn: "Babies are far more resilient.",
    exampleVi: "Trẻ nhỏ thường kiên cường hơn nhiều.",
    ignore: "1",
  },
  {
    word: "unprecedented",
    phoneticIpa: "/ʌnˈpres.ɪ.den.tɪd/",
    partOfSpeech: "adj",
    cefrLevel: "C1",
    meaning: "chưa từng có tiền lệ",
    exampleEn: "The government took unprecedented measures.",
    exampleVi: "Chính phủ đã áp dụng các biện pháp chưa từng có.",
    ignore: "2",
  },
];

export function buildDynamicPlaceholder(
  preset: PresetType,
  columns: readonly ImportColumnField[],
  delimiter: string
): string {
  if (preset === "basic") {
    return `wao${delimiter}bất ngờ\nomg${delimiter}bất ngờ vãi chưởng\nwtf${delimiter}khó hiểu, ngạc nhiên\nresilient${delimiter}kiên cường, có khả năng phục hồi nhanh`;
  }
  if (preset === "standard") {
    return `resilient${delimiter}/rɪˈzɪl.jənt/${delimiter}kiên cường, phục hồi nhanh\nunprecedented${delimiter}/ʌnˈpres.ɪ.den.tɪd/${delimiter}chưa từng có tiền lệ\nmitigate${delimiter}/ˈmɪt.ɪ.ɡeɪt/${delimiter}giảm nhẹ hậu quả`;
  }
  if (preset === "pos_meaning") {
    return `resilient${delimiter}adj${delimiter}kiên cường, phục hồi nhanh\nunprecedented${delimiter}adj${delimiter}chưa từng có tiền lệ\nmitigate${delimiter}verb${delimiter}giảm nhẹ hậu quả tiêu cực`;
  }

  const effectiveCols = columns.length > 0 ? columns : DEFAULT_CUSTOM_COLUMNS;
  return SAMPLE_ROWS.map((sample, rowIdx) =>
    effectiveCols
      .map((col) => {
        if (isCustomColumnField(col)) {
          return `${getCustomColumnName(col)} ${rowIdx + 1}`;
        }
        return sample[col];
      })
      .join(delimiter)
  ).join("\n");
}

/**
 * Strictly split raw text by `delimiter` and map positional columns according to `columns`.
 * Preserves empty slots (no .filter(Boolean) on columns) and joins trailing overflow
 * cells into the final column when the final column is a non-ignored data field.
 */
export function parseBulkImportLines(
  rawText: string,
  delimiter: string,
  columns: readonly ImportColumnField[]
): BasePreviewRow[] {
  if (!rawText.trim()) return [];

  const effectiveColumns = columns.length > 0 ? columns : DEFAULT_CUSTOM_COLUMNS;
  const customColumnNames = getCustomColumnNamesFromStructure(effectiveColumns);
  const lines = rawText.split(/\r?\n/);
  const results: BasePreviewRow[] = [];
  let lineIdx = 0;

  for (const rawLine of lines) {
    if (rawLine.trim() === "") continue;
    lineIdx++;

    const rawParts = splitDelimitedLine(rawLine, delimiter);

    if (lineIdx === 1 && isLikelyHeaderRow(rawParts, customColumnNames)) {
      continue;
    }

    const rowData: Omit<BasePreviewRow, "rowId" | "rawText"> = {
      word: "",
      phoneticIpa: "",
      meaning: "",
      partOfSpeech: "",
      cefrLevel: "",
      exampleEn: "",
      exampleVi: "",
      customFields: {},
    };

    const lastColIdx = effectiveColumns.length - 1;

    for (let colIdx = 0; colIdx < effectiveColumns.length; colIdx++) {
      const field = effectiveColumns[colIdx];
      if (field === "ignore") continue;

      let value = "";
      if (colIdx < lastColIdx) {
        value = rawParts[colIdx] || "";
      } else if (rawParts.length >= effectiveColumns.length) {
        if (rawParts[colIdx] === "") {
          value = "";
        } else {
          const trailing = rawParts.slice(colIdx).filter((p) => p !== "");
          value = trailing.join(delimiter).trim();
        }
      }

      if (isCustomColumnField(field)) {
        const colName = getCustomColumnName(field);
        rowData.customFields[colName] = value;
      } else {
        rowData[field] = value;
      }
    }

    results.push({
      rowId: `row_${lineIdx}`,
      rawText: rawLine,
      ...rowData,
    });
  }

  return results;
}
