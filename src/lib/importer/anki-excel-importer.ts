// ============================================================================
// ANKI & EXCEL / CSV IMPORTER & EXPORTER ENGINE
// Tương thích 100% với đặc tả trích xuất từ Luyentu.com (Words.Wi53LOQW.js)
// ============================================================================

import { CardItem } from "@/lib/store/use-game-store";
import { getTodayString } from "@/lib/srs-engine";

export interface ImportResult {
  validCards: CardItem[];
  totalRows: number;
  skippedDuplicates: number;
  warningMessage?: string;
}

// Hàm loại bỏ thẻ HTML do Anki sinh ra (<br>, <div>, <b>, &nbsp;)
export function stripHtmlTags(str: string): string {
  if (!str) return "";
  return str
    .replace(/<br\s*[\/]?>/gi, "\n")
    .replace(/<\/?[^>]+(>|$)/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .trim();
}

// Thuật toán parse CSV đơn giản xử lý dấu phẩy trong ngoặc kép
export function parseCSV(text: string): string[][] {
  const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
  const rows: string[][] = [];

  for (const line of lines) {
    const row: string[] = [];
    let current = "";
    let insideQuote = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        insideQuote = !insideQuote;
      } else if ((char === "," || char === "\t") && !insideQuote) {
        row.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }
    row.push(current.trim());
    rows.push(row);
  }

  return rows;
}

// Trình import chuẩn hóa
export function processAnkiOrExcelImport(csvOrTsvText: string, deckId = "personal-my-words"): ImportResult {
  const rawRows = parseCSV(csvOrTsvText);
  if (rawRows.length === 0) {
    throw new Error("File rỗng hoặc không có dữ liệu hợp lệ.");
  }

  // 1. Kiểm tra dòng đầu tiên có phải Header không
  let startIndex = 0;
  const firstCol = String(rawRows[0][0] || "").toLowerCase().trim();
  if (
    firstCol.includes("word") ||
    firstCol.includes("từ") ||
    firstCol.includes("front") ||
    firstCol.includes("mặt trước")
  ) {
    startIndex = 1;
  }

  const validCards: CardItem[] = [];
  const seenKeys = new Set<string>();
  let skippedDuplicates = 0;

  for (let i = startIndex; i < rawRows.length; i++) {
    const row = rawRows[i];
    if (!row || row.length === 0) continue;

    let word = "";
    let pronunciation = "";
    let meaning = "";
    let partOfSpeech = "";
    let exampleEn = "";
    let exampleVi = "";

    if (row.length === 2) {
      // Định dạng Anki Basic 2 cột (Front / Back)
      word = stripHtmlTags(row[0]);
      meaning = stripHtmlTags(row[1]);
    } else {
      // Định dạng 6 cột vị trí chuẩn:
      // [0: word, 1: pronunciation (IPA), 2: meaning, 3: partOfSpeech, 4: exampleEn, 5: exampleVi]
      word = stripHtmlTags(row[0] || "");
      pronunciation = stripHtmlTags(row[1] || "");
      meaning = stripHtmlTags(row[2] || "");
      partOfSpeech = stripHtmlTags(row[3] || "");
      exampleEn = stripHtmlTags(row[4] || "");
      exampleVi = stripHtmlTags(row[5] || "");
    }

    // Điều kiện hợp lệ: Bắt buộc có từ và nghĩa
    if (!word || !meaning) continue;

    // Deduplication Key: Chống trùng lặp từ cùng loại từ
    const dedupeKey = `${word.toLowerCase()}|${partOfSpeech.toLowerCase()}`;
    if (seenKeys.has(dedupeKey)) {
      skippedDuplicates++;
      continue;
    }
    seenKeys.add(dedupeKey);

    validCards.push({
      id: `imported_${Date.now()}_${validCards.length}`,
      deckId,
      word,
      phoneticIpa: pronunciation || `/.../`,
      meaning,
      partOfSpeech: partOfSpeech || "noun",
      exampleEn,
      exampleVi,
      srsLevel: 0, // Mới import tự động vào Level 0 (Ôn ngay)
      nextReviewDate: getTodayString(),
    });
  }

  let warningMessage: string | undefined;
  let finalCards = validCards;

  // Giới hạn 200 từ an toàn của hệ thống
  if (validCards.length > 200) {
    finalCards = validCards.slice(0, 200);
    warningMessage = `File có ${validCards.length} từ, vượt quá giới hạn an toàn 200 từ/lần. Hệ thống đã lấy 200 từ đầu tiên.`;
  }

  return {
    validCards: finalCards,
    totalRows: rawRows.length - startIndex,
    skippedDuplicates,
    warningMessage,
  };
}

// Xuất file CSV hỗ trợ tiếng Việt và tương thích Anki
export function exportCardsToCSV(cards: CardItem[]): string {
  const header = ["Word", "Pronunciation", "Meaning", "PartOfSpeech", "Example", "ExampleTranslation"];
  const rows = cards.map((c) => [
    `"${c.word.replace(/"/g, '""')}"`,
    `"${c.phoneticIpa.replace(/"/g, '""')}"`,
    `"${c.meaning.replace(/"/g, '""')}"`,
    `"${(c.partOfSpeech || "").replace(/"/g, '""')}"`,
    `"${(c.exampleEn || "").replace(/"/g, '""')}"`,
    `"${(c.exampleVi || "").replace(/"/g, '""')}"`,
  ]);

  // Thêm UTF-8 BOM để Excel hiển thị đúng dấu tiếng Việt
  const bom = "\uFEFF";
  return bom + [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
}
