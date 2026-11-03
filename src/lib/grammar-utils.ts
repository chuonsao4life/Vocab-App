/**
 * Utility functions for Grammar Module & App-wide Normalization
 */

export function cleanUnitTitle(rawTitle: string): string {
  if (!rawTitle) return "";
  let clean = rawTitle.trim();
  let prev = "";
  while (clean !== prev) {
    prev = clean;
    clean = clean
      .replace(
        /^(?:Bộ Ngữ Pháp Cơ Bản|Destination\s+[A-Za-z0-9&+-]+|Essential Grammar in Use|English Grammar in Use|Grammar in Use|Ngữ pháp TOEIC|Ngữ pháp IELTS & Học thuật|Ngữ pháp IELTS|Câu điều kiện & Wish|So sánh|Bị động & Causative|Mệnh đề quan hệ|Liên từ & mạch lạc văn bản|Thì & phối hợp thì|Từ loại & Word form|V-ing \/ to-V|Câu tường thuật|Mạo từ, giới từ & lượng từ)\s*[-–—:]\s*/i,
        ""
      )
      .replace(/^(?:Unit|Bài)\s*\d+[\w]*\s*[-–—:]\s*/i, "")
      .replace(/^\d+[\.\)]\s*/, "")
      .trim();
  }
  // Strip redundant English translations in parentheses while preserving CEFR, symbols, or exam badges
  clean = clean
    .replace(/\s*\((?!(?:A[12]|B[12]|C[12]|IELTS|TOEIC|\+|\-|\?|\d+))[A-Za-z\s/&_:,-]+\)/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return clean || rawTitle;
}

export function cleanSectionTitle(rawTitle: string): string {
  if (!rawTitle) return "";
  let clean = rawTitle.trim();
  let prev = "";
  while (clean !== prev) {
    prev = clean;
    clean = clean
      .replace(
        /^(?:Bộ Ngữ Pháp Cơ Bản|Destination\s+[A-Za-z0-9&+-]+|Essential Grammar in Use|English Grammar in Use|Grammar in Use|Ngữ pháp TOEIC|Ngữ pháp IELTS & Học thuật|Ngữ pháp IELTS)\s*[-–—:]\s*/i,
        ""
      )
      .replace(/^(?:Unit|Bài)\s*\d+[\w]*\s*[-–—:]\s*/i, "")
      .replace(/^(?:Chủ điểm|Phần|Mục|Section)\s*\d+[\w]*\s*[-–—:]\s*/i, "")
      .replace(/^(?:[A-Z]|\d+)[\.\)\:\s—-]+/i, "")
      .trim();
  }
  // Strip redundant English translations in parentheses while preserving CEFR, symbols, or exam badges
  clean = clean
    .replace(/\s*\((?!(?:A[12]|B[12]|C[12]|IELTS|TOEIC|\+|\-|\?|\d+))[A-Za-z\s/&_:,-]+\)/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return clean || rawTitle;
}

/**
 * Standardize text normalization for scoring across typing, listening, dictation, grammar.
 * Trims, lowercases, standardizes apostrophes/quotes, removes trailing punctuation and collapses spaces.
 */
export function normalizeAnswer(str: string): string {
  if (!str) return "";
  return str
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/^['"“‘\s]+|['"”’,.?!:;\s]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Compare user input against expected answer, supporting multiple valid answers separated by '|'.
 */
export function isAnswerCorrect(userAns: string, targetAns: string): boolean {
  if (!userAns || !targetAns) return false;
  const normUser = normalizeAnswer(userAns);
  if (!normUser) return false;
  const candidates = targetAns.split("|").map((t) => normalizeAnswer(t));
  return candidates.includes(normUser);
}

export interface ParsedPrompt {
  instruction: string;
  sentence: string;
  hintWord: string | null;
}

/**
 * Intelligent parser separating raw exercise prompt into:
 * 1. instruction: Short prompt directive (e.g. "Điền dạng/từ đúng", "Chọn đáp án đúng")
 * 2. sentence: Main English sentence with normalized "___" blank
 * 3. hintWord: Base word or hint extracted from parentheses (e.g. "be", "have", "usually / go")
 */
export function parseQuestionPrompt(rawPrompt: string): ParsedPrompt {
  if (!rawPrompt) {
    return { instruction: "Chọn đáp án đúng", sentence: "", hintWord: null };
  }

  let text = rawPrompt.trim();
  let instruction = "Chọn đáp án đúng";
  let hintWord: string | null = null;

  // 1. Extract hint at end: (word) or (word1 / word2)
  const endParenMatch = text.match(/\(([^)]+)\)\s*$/);
  if (endParenMatch) {
    const inside = endParenMatch[1].trim();
    const isVietnamese = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(inside);
    if (!isVietnamese && inside.length <= 40) {
      hintWord = inside;
      text = text.substring(0, endParenMatch.index).trim();
    }
  }

  // 2. Extract embedded hint right after blank: e.g. "___ (construct) of"
  const midBlankHintMatch = text.match(/(___+)\s*\(([^)]+)\)/);
  if (midBlankHintMatch && !hintWord) {
    const inside = midBlankHintMatch[2].trim();
    const isVietnamese = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(inside);
    if (!isVietnamese && inside.length <= 30) {
      hintWord = inside;
      text = text.replace(midBlankHintMatch[0], midBlankHintMatch[1]);
    }
  }

  // 3. Extract instruction prefixes: e.g. "Chọn đáp án đúng: ", "Điền từ thích hợp: "
  const prefixMatch = text.match(/^([A-ZÀ-Ỹa-zà-ỹ0-9\s,/'"-]{3,65}?):\s*/);
  if (
    prefixMatch &&
    (prefixMatch[1].includes("Chọn") ||
      prefixMatch[1].includes("Điền") ||
      prefixMatch[1].includes("Hoàn thành") ||
      prefixMatch[1].includes("Viết") ||
      prefixMatch[1].includes("Nhập") ||
      prefixMatch[1].includes("Sửa") ||
      prefixMatch[1].includes("Sắp xếp") ||
      prefixMatch[1].includes("Chia") ||
      prefixMatch[1].includes("Tìm"))
  ) {
    instruction = prefixMatch[1].trim();
    text = text.substring(prefixMatch[0].length).trim();
  }

  // 4. Extract instruction suffixes: e.g. "Điền dạng/từ đúng vào chỗ trống.", "Chọn đáp án đúng."
  const suffixMatch = text.match(
    /\s*(Điền dạng\/từ đúng vào chỗ trống|Điền từ thích hợp vào chỗ trống|Chọn đáp án đúng|Điền đáp án đúng vào chỗ trống)\.?\s*$/i
  );
  if (suffixMatch) {
    instruction = suffixMatch[1].trim();
    text = text.substring(0, suffixMatch.index).trim();
  }

  // 5. If hint wasn't at end before stripping suffix, check again
  if (!hintWord) {
    const endParenMatch2 = text.match(/\(([^)]+)\)\s*$/);
    if (endParenMatch2) {
      const inside2 = endParenMatch2[1].trim();
      const isVietnamese2 = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(inside2);
      if (!isVietnamese2 && inside2.length <= 40) {
        hintWord = inside2;
        text = text.substring(0, endParenMatch2.index).trim();
      }
    }
  }

  // Normalize blanks: ____ or _____ or __ to ___
  let sentence = text.replace(/_{2,}/g, "___");

  return { instruction, sentence, hintWord };
}

/**
 * Generate 4 realistic, grammatically plausible options containing the correctAnswer.
 */
export function generateRealisticOptions(
  correctAnswer: string,
  hintWord?: string | null,
  siblingAnswers: string[] = []
): string[] {
  const cleanAns = (correctAnswer || "").split("|")[0].trim();
  if (!cleanAns) return ["A", "B", "C", "D"];

  const optionsSet = new Set<string>();
  optionsSet.add(cleanAns);

  const lowerAns = cleanAns.toLowerCase();
  const lowerHint = (hintWord || "").toLowerCase().trim();

  // 1. Verb 'to be' variations
  if (lowerHint === "be" || ["am", "is", "are", "was", "were", "been", "being"].includes(lowerAns)) {
    if (lowerAns === "was") ["were", "is", "has", "be"].forEach((o) => optionsSet.add(o));
    else if (lowerAns === "were") ["was", "are", "have", "been"].forEach((o) => optionsSet.add(o));
    else if (lowerAns === "is") ["are", "am", "was", "be"].forEach((o) => optionsSet.add(o));
    else if (lowerAns === "are") ["is", "were", "be", "am"].forEach((o) => optionsSet.add(o));
    else if (lowerAns === "am") ["is", "are", "be", "was"].forEach((o) => optionsSet.add(o));
    else ["is", "are", "was", "were"].forEach((o) => optionsSet.add(o));
  }
  // 2. Verb 'to have' variations
  else if (lowerHint === "have" || ["has", "have", "had", "having"].includes(lowerAns)) {
    if (lowerAns === "has") ["have", "had", "was", "is"].forEach((o) => optionsSet.add(o));
    else if (lowerAns === "have") ["has", "had", "are", "having"].forEach((o) => optionsSet.add(o));
    else if (lowerAns === "had") ["has", "have", "was", "having"].forEach((o) => optionsSet.add(o));
    else ["has", "have", "had", "was"].forEach((o) => optionsSet.add(o));
  }
  // 3. Verb 'to do' variations
  else if (lowerHint === "do" || ["do", "does", "did", "doing", "done"].includes(lowerAns)) {
    ["do", "does", "did", "is"].forEach((o) => optionsSet.add(o));
  }

  // 4. Multi-word hints with slashes: e.g. (usually / go) -> usually goes
  if (lowerHint.includes("/")) {
    const parts = lowerHint.split("/").map((p) => p.trim());
    if (parts.length === 2) {
      const [mod, v] = parts;
      if (mod === "usually" && v === "go") {
        ["usually goes", "usually go", "is usually going", "has usually gone"].forEach((o) => optionsSet.add(o));
      } else if (mod === "not" && v === "eat") {
        ["aren't eating", "isn't eating", "don't eat", "didn't eat"].forEach((o) => optionsSet.add(o));
      } else if (mod === "not") {
        optionsSet.add(`don't ${v}`);
        optionsSet.add(`doesn't ${v}`);
        optionsSet.add(`didn't ${v}`);
        optionsSet.add(`isn't ${v}ing`);
      } else {
        optionsSet.add(`${mod} ${v}`);
        optionsSet.add(`${mod} ${v}s`);
        optionsSet.add(`${mod} ${v}ed`);
        optionsSet.add(`is ${mod} ${v}ing`);
      }
    }
  }

  // 5. Word morphology from hint: e.g. construct -> construction
  if (lowerHint && !optionsSet.has(lowerHint) && optionsSet.size < 4) {
    optionsSet.add(lowerHint);
    if (lowerHint.endsWith("e")) {
      optionsSet.add(lowerHint + "d");
      optionsSet.add(lowerHint.slice(0, -1) + "ing");
      optionsSet.add(lowerHint.slice(0, -1) + "ion");
    } else {
      optionsSet.add(lowerHint + "s");
      optionsSet.add(lowerHint + "ed");
      optionsSet.add(lowerHint + "ing");
      optionsSet.add(lowerHint + "ion");
      optionsSet.add(lowerHint + "able");
    }
  }

  // 6. Draw from sibling answers in the same unit
  for (const ua of siblingAnswers) {
    if (optionsSet.size >= 4) break;
    const cleanUa = ua.split("|")[0].trim();
    if (cleanUa && cleanUa.length > 0 && cleanUa.length <= 25 && cleanUa.split(/\s+/).length <= 3) {
      optionsSet.add(cleanUa);
    }
  }

  // 7. Fallback grammatical inflections of ans if still under 4
  if (optionsSet.size < 4) {
    if (cleanAns.endsWith("s")) optionsSet.add(cleanAns.slice(0, -1));
    else optionsSet.add(cleanAns + "s");
    if (cleanAns.endsWith("ed")) optionsSet.add(cleanAns.slice(0, -2));
    else optionsSet.add(cleanAns + "ed");
    if (cleanAns.endsWith("ing")) optionsSet.add(cleanAns.slice(0, -3));
    else optionsSet.add(cleanAns + "ing");
  }

  // 8. Universal grammatical fallback options
  const universalFallbacks = [
    "is",
    "are",
    "was",
    "were",
    "has",
    "have",
    "had",
    "do",
    "does",
    "did",
    "will",
    "would",
    "can",
    "could",
  ];
  for (const g of universalFallbacks) {
    if (optionsSet.size >= 4) break;
    optionsSet.add(g);
  }

  const result = Array.from(optionsSet).slice(0, 4);
  if (!result.includes(cleanAns)) {
    result[0] = cleanAns;
  }

  // Deterministic shuffle
  let seed = 0;
  for (let i = 0; i < cleanAns.length; i++) {
    seed += cleanAns.charCodeAt(i);
  }
  return result.sort((a, b) => {
    const hA = ((a.charCodeAt(0) || 0) * 17 + seed) % 23;
    const hB = ((b.charCodeAt(0) || 0) * 17 + seed) % 23;
    return hA - hB;
  });
}
