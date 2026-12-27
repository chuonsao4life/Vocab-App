import { DeckItem } from "@/lib/data/roadmaps";
import { CardItem } from "@/lib/store/use-game-store";
import { getTodayString, isCardDue } from "@/lib/srs-engine";

export type ExportFormat = "csv" | "text" | "anki" | "json";
export type ExportScope = "all" | "due" | "unmastered";
export type ExportColumnPreset = "basic" | "standard" | "pos_meaning" | "full" | "excel6";
export type ExportDelimiterType = "pipe" | "tab" | "comma" | "semicolon" | "dash";

export interface DeckExportOptions {
  format: ExportFormat;
  scope: ExportScope;
  preset: ExportColumnPreset;
  delimiter: ExportDelimiterType;
  includeHeader: boolean;
  includeSrs: boolean;
}

export interface DeckExportResult {
  content: string;
  previewText: string;
  cardCount: number;
  filename: string;
  mimeType: string;
  extension: string;
}

export function filterCardsByExportScope(
  cards: CardItem[],
  scope: ExportScope,
  todayStr: string = getTodayString()
): CardItem[] {
  switch (scope) {
    case "due":
      return cards.filter((c) => isCardDue(c, todayStr));
    case "unmastered":
      return cards.filter((c) => (c.srsLevel || 0) < 5);
    case "all":
    default:
      return cards;
  }
}

function getDelimiterString(delimiter: ExportDelimiterType): string {
  switch (delimiter) {
    case "pipe":
      return " | ";
    case "tab":
      return "\t";
    case "comma":
      return ", ";
    case "semicolon":
      return "; ";
    case "dash":
      return " - ";
  }
}

function getRawDelimiterChar(delimiter: ExportDelimiterType): string {
  switch (delimiter) {
    case "pipe":
      return "|";
    case "tab":
      return "\t";
    case "comma":
      return ",";
    case "semicolon":
      return ";";
    case "dash":
      return " - ";
  }
}

function getPresetHeaders(preset: ExportColumnPreset): string[] {
  switch (preset) {
    case "basic":
      return ["Word", "Meaning"];
    case "standard":
      return ["Word", "IPA", "Meaning"];
    case "pos_meaning":
      return ["Word", "PartOfSpeech", "Meaning"];
    case "full":
      return ["Word", "PartOfSpeech", "IPA", "Meaning", "Example"];
    case "excel6":
      return ["Word", "IPA", "Meaning", "PartOfSpeech", "Example", "ExampleTranslation"];
  }
}

function getCardRowValues(card: CardItem, preset: ExportColumnPreset): string[] {
  const word = (card.word || "").trim();
  const ipa = (card.phoneticIpa || "").trim();
  const pos = (card.partOfSpeech || "").trim();
  const meaning = (card.meaning || "").trim();
  const exampleEn = (card.exampleEn || "").trim();
  const exampleVi = (card.exampleVi || "").trim();

  switch (preset) {
    case "basic":
      return [word, meaning];
    case "standard":
      return [word, ipa, meaning];
    case "pos_meaning":
      return [word, pos, meaning];
    case "full":
      return [word, pos, ipa, meaning, exampleEn];
    case "excel6":
      return [word, ipa, meaning, pos, exampleEn, exampleVi];
  }
}

function escapeCsvCell(value: string): string {
  const normalized = value.replace(/\r?\n/g, " ");
  if (/[",\r\n]/.test(normalized)) {
    return `"${normalized.replace(/"/g, '""')}"`;
  }
  return normalized;
}

function sanitizeFlatCell(value: string, forbiddenDelimiter?: string): string {
  let clean = value.replace(/\r?\n/g, " ").replace(/\t/g, " ").trim();
  if (forbiddenDelimiter && forbiddenDelimiter !== "\t" && clean.includes(forbiddenDelimiter)) {
    clean = clean.split(forbiddenDelimiter).join("/");
  }
  return clean;
}

export function formatDeckAsCSV(
  cards: CardItem[],
  preset: ExportColumnPreset,
  includeHeader: boolean
): string {
  const lines: string[] = [];
  if (includeHeader) {
    lines.push(getPresetHeaders(preset).map(escapeCsvCell).join(","));
  }
  for (const card of cards) {
    lines.push(getCardRowValues(card, preset).map(escapeCsvCell).join(","));
  }
  // UTF-8 BOM so Microsoft Excel renders Vietnamese diacritics accurately
  return "\uFEFF" + lines.join("\n");
}

export function formatDeckAsDelimitedText(
  cards: CardItem[],
  preset: ExportColumnPreset,
  delimiter: ExportDelimiterType,
  includeHeader: boolean
): string {
  const sep = getDelimiterString(delimiter);
  const rawDelim = getRawDelimiterChar(delimiter);
  const lines: string[] = [];

  if (includeHeader) {
    lines.push(getPresetHeaders(preset).join(sep));
  }
  for (const card of cards) {
    const row = getCardRowValues(card, preset).map((cell) =>
      sanitizeFlatCell(cell, rawDelim)
    );
    lines.push(row.join(sep));
  }
  return lines.join("\n");
}

export function formatDeckAsAnkiTSV(
  cards: CardItem[],
  preset: ExportColumnPreset,
  includeHeader: boolean
): string {
  const lines: string[] = [];
  if (includeHeader) {
    lines.push(getPresetHeaders(preset).join("\t"));
  }
  for (const card of cards) {
    const row = getCardRowValues(card, preset).map((cell) => sanitizeFlatCell(cell, "\t"));
    lines.push(row.join("\t"));
  }
  return lines.join("\n");
}

export function formatDeckAsJSON(
  deck: DeckItem,
  cards: CardItem[],
  includeSrs: boolean
): string {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    deck: {
      id: deck.id,
      name: deck.name,
      tag: deck.tag || "",
      level: deck.level || "",
      description: deck.description || "",
    },
    cardCount: cards.length,
    cards: cards.map((c) => {
      const base = {
        word: c.word,
        phoneticIpa: c.phoneticIpa || "",
        partOfSpeech: c.partOfSpeech || "",
        meaning: c.meaning,
        cefrLevel: c.cefrLevel || undefined,
        exampleEn: c.exampleEn || "",
        exampleVi: c.exampleVi || "",
        ...(c.customFields && Object.keys(c.customFields).length > 0
          ? { customFields: c.customFields }
          : {}),
      };
      if (!includeSrs) return base;
      return {
        ...base,
        srsLevel: c.srsLevel ?? 0,
        nextReviewDate: c.nextReviewDate || "",
      };
    }),
  };
  return JSON.stringify(payload, null, 2);
}

export function sanitizeExportFilename(deckName: string, extension: string): string {
  const dateStr = getTodayString();
  const slug = deckName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  const baseName = slug || "vocab-deck";
  return `${baseName}-${dateStr}.${extension}`;
}

export function buildDeckExport(
  deck: DeckItem,
  options: DeckExportOptions,
  todayStr: string = getTodayString()
): DeckExportResult {
  const filteredCards = filterCardsByExportScope(deck.cards, options.scope, todayStr);

  let content = "";
  let extension = "txt";
  let mimeType = "text/plain;charset=utf-8";

  switch (options.format) {
    case "csv":
      content = formatDeckAsCSV(filteredCards, options.preset, options.includeHeader);
      extension = "csv";
      mimeType = "text/csv;charset=utf-8";
      break;
    case "text":
      content = formatDeckAsDelimitedText(
        filteredCards,
        options.preset,
        options.delimiter,
        options.includeHeader
      );
      extension = "txt";
      mimeType = "text/plain;charset=utf-8";
      break;
    case "anki":
      content = formatDeckAsAnkiTSV(filteredCards, options.preset, options.includeHeader);
      extension = "txt";
      mimeType = "text/tab-separated-values;charset=utf-8";
      break;
    case "json":
      content = formatDeckAsJSON(deck, filteredCards, options.includeSrs);
      extension = "json";
      mimeType = "application/json;charset=utf-8";
      break;
  }

  const strippedForPreview = content.startsWith("\uFEFF") ? content.slice(1) : content;
  const previewLines = strippedForPreview.split("\n");
  const maxPreviewLines = options.format === "json" ? 18 : 10;
  const previewText =
    previewLines.length > maxPreviewLines
      ? `${previewLines.slice(0, maxPreviewLines).join("\n")}\n... (+${
          previewLines.length - maxPreviewLines
        } lines)`
      : strippedForPreview;

  return {
    content,
    previewText,
    cardCount: filteredCards.length,
    filename: sanitizeExportFilename(deck.name, extension),
    mimeType,
    extension,
  };
}

export function triggerFileDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
