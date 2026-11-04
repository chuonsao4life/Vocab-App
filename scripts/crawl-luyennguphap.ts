/**
 * Playwright & Backend Crawler for luyennguphap.com
 * Replicates the 3-level curriculum hierarchy and Modular Grammar Sections:
 * Track 1: Ngữ pháp cơ bản (Core & Grammar in Use)
 * Track 2: Hệ thống Destination (Cambridge Exam Prep)
 * Track 3: Ngữ pháp Luyện Thi (TOEIC / IELTS / THPTQG)
 *
 * Saves normalized output to: src/data/grammar-curriculum.json & src/data/grammar-curriculum-index.json
 */

import { chromium } from "playwright";
import * as fs from "fs";
import * as path from "path";
import { generateRealisticOptions, parseQuestionPrompt, isAnswerCorrect } from "../src/lib/grammar-utils";

// Exact schema requested by user
export interface FormulaItem {
  form: "Khẳng định (+)" | "Phủ định (-)" | "Nghi vấn (?)" | "Cấu trúc chung";
  structure: string; // e.g., "S + V2/ed + O" or "S + used to + V-inf"
  note?: string; // e.g., "Động từ có quy tắc thêm -ed, bất quy tắc tra cột 2"
}

export interface UsageRule {
  ruleTitle: string; // e.g., "Hành động đã xảy ra và chấm dứt hoàn toàn trong quá khứ"
  description: string; // Detailed explanation
  example: {
    en: string; // e.g., "She graduated from university in 2022."
    vi: string; // e.g., "Cô ấy đã tốt nghiệp đại học vào năm 2022."
  };
}

export interface GrammarSection {
  id: string; // e.g., "past-simple", "past-continuous", "used-to"
  order: number; // 1, 2, 3...
  title: string; // e.g., "1. Thì Quá Khứ Đơn (Past Simple)"
  subtitle: string; // Brief 1-sentence core summary
  badgeColor?: "indigo" | "emerald" | "amber" | "rose" | "cyan";

  // 1. Công thức riêng của phần này
  formulas: FormulaItem[];

  // 2. Quy tắc & Cách dùng riêng (kèm ví dụ ngay dưới mỗi quy tắc)
  usageRules: UsageRule[];

  // 3. Dấu hiệu nhận biết riêng
  signalWords: {
    keywords: string[]; // e.g., ["yesterday", "ago", "last night/week/year", "in + năm quá khứ"]
    note?: string; // How to spot these in exams
  };

  // 4. Lưu ý đặc biệt / Phân biệt / Bẫy hay gặp (Optional)
  specialNotes?: string[]; // e.g., "Phân biệt 'used to + V' (thói quen cũ) với 'be/get used to + V-ing' (quen với việc gì)"

  // 5. Ví dụ minh họa song ngữ tổng hợp của riêng phần này
  bilingualExamples: {
    en: string;
    vi: string;
    highlightWord?: string; // Word/phrase to bold in the English sentence
  }[];
}

export interface GrammarExercise {
  id: string;
  questionNumber: number;
  type: "multiple_choice" | "fill_in_blank" | "error_identification" | "rewrite";
  prompt: string; // e.g., "The government ______ unprecedented measures to curb inflation so far."
  options?: string[]; // [A, B, C, D]
  correctAnswer: string;
  explanation: string; // Detailed Vietnamese explanation + grammar rule
  signalHighlight?: string; // Keyword in the sentence (e.g., "so far", "by the time")
  rewardCoins: number; // default: 10
}

export interface GrammarUnit {
  id: string; // e.g., "des-b2-unit-1", "giu-unit-4"
  unitNumber: number; // e.g., Unit 1, Bài 1
  title: string; // e.g., "Unit 1: Present time (Present Simple, Continuous, Stative Verbs)"
  cefrLevel: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  grammarSections: GrammarSection[]; // Modular, distinct sub-topics
  exercises: GrammarExercise[]; // Full exercise list crawled from the unit (15-30 questions per unit)
}

export interface GrammarBook {
  id: string;
  trackId: "co-ban" | "destination" | "luyen-thi";
  trackName: string;
  title: string;
  description: string;
  levelBadge: string;
  totalUnits: number;
  units: GrammarUnit[];
}

export interface GrammarTrack {
  id: "co-ban" | "destination" | "luyen-thi";
  name: string;
  tagline: string;
  bookIds: string[];
}

export interface GrammarCurriculumData {
  tracks: GrammarTrack[];
  books: GrammarBook[];
  crawledAt: string;
  totalUnits: number;
  totalExercises: number;
}

// 3 Tracks Configuration
const TRACKS_CONFIG: GrammarTrack[] = [
  {
    id: "co-ban",
    name: "Ngữ pháp cơ bản (Core & In Use)",
    tagline: "Nền tảng cốt lõi 12 thì, từ loại, câu bị động, điều kiện và giáo trình English Grammar in Use.",
    bookIds: ["bo-ngu-phap-co-ban", "grammar-in-use"],
  },
  {
    id: "destination",
    name: "Hệ thống Destination (B1 - B2 - C1/C2)",
    tagline: "Bộ giáo trình luyện thi Cambridge danh tiếng theo chuẩn CEFR từ Intermediate đến Mastery.",
    bookIds: ["destination-b1", "destination-b2", "destination-c1-c2"],
  },
  {
    id: "luyen-thi",
    name: "Ngữ pháp Luyện Thi (TOEIC & IELTS/THPT)",
    tagline: "Bứt phá điểm số Part 5-6 TOEIC, cấu trúc câu phức Writing 7.0+ và chuyên đề trọng điểm THPTQG.",
    bookIds: ["ngu-phap-toeic", "ngu-phap-ielts-thpt"],
  },
];

// Helper: resolve CEFR Level from text
function resolveCefr(
  text: string,
  fallback: "A1" | "A2" | "B1" | "B2" | "C1" | "C2" = "B1"
): "A1" | "A2" | "B1" | "B2" | "C1" | "C2" {
  const upper = text.toUpperCase();
  if (upper.includes("C2")) return "C2";
  if (upper.includes("C1")) return "C1";
  if (upper.includes("B2") || upper.includes("FCE") || upper.includes("700+")) return "B2";
  if (
    upper.includes("B1") ||
    upper.includes("PET") ||
    upper.includes("500–700") ||
    upper.includes("TRUNG CẤP")
  )
    return "B1";
  if (upper.includes("A2") || upper.includes("KET")) return "A2";
  if (upper.includes("A1") || upper.includes("CƠ BẢN")) return "A1";
  return fallback;
}

// Helper: clean HTML string
function cleanHtml(html?: string): string {
  if (!html) return "";
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

// Helper: clean prompt
function cleanPrompt(rawPrompt?: string): string {
  if (!rawPrompt) return "";
  let clean = cleanHtml(rawPrompt);
  clean = clean.replace(
    /^(Chọn đáp án đúng để hoàn thành câu|Chọn dạng đúng|Điền từ thích hợp vào chỗ trống|Chọn câu trả lời đúng)[:\s\n—-]*/i,
    ""
  );
  return clean.trim();
}

// Helper: Extract signal words / highlights
function extractSignalHighlight(
  hint?: string,
  explanation?: string,
  prompt?: string
): string | undefined {
  if (hint) {
    const qMatch = hint.match(/["'“]([^"'”]+)["'”]/);
    if (qMatch && qMatch[1].trim().length < 25) return qMatch[1].trim();
    const dMatch = hint.match(
      /([A-Za-z0-9\s,\/—–]+)\s+(là dấu hiệu|dùng khi|cho thấy|chỉ|thường đi kèm)/i
    );
    if (dMatch && dMatch[1].trim().length < 25) return dMatch[1].trim();
  }
  if (explanation) {
    const qMatch = explanation.match(/["'“]([^"'”]+)["'”]/);
    if (qMatch && qMatch[1].trim().length < 25) return qMatch[1].trim();
    const dMatch = explanation.match(
      /([A-Za-z0-9\s,\/—–]+)\s+(là dấu hiệu|diễn tả|chỉ)/i
    );
    if (dMatch && dMatch[1].trim().length < 25) return dMatch[1].trim();
  }
  const commonSignals = [
    "so far",
    "by the time",
    "already",
    "yet",
    "just",
    "since",
    "for",
    "yesterday",
    "last night",
    "in 1999",
    "tomorrow",
    "next week",
    "at the moment",
    "right now",
    "listen!",
    "look!",
    "every day",
    "always",
    "rarely",
    "seldom",
    "hardly",
    "no sooner",
    "if only",
    "wish",
    "as if",
    "provided that",
    "unless",
    "in case",
  ];
  if (prompt) {
    const pLower = prompt.toLowerCase();
    for (const sig of commonSignals) {
      if (pLower.includes(sig)) {
        return sig;
      }
    }
  }
  return undefined;
}

// Helper: extract target keyword in example to highlight
function extractHighlightWord(sentence: string): string | undefined {
  if (!sentence) return undefined;
  const words = sentence.split(/\s+/);
  // Pick the main conjugated verb or 2nd/3rd word if suitable
  if (words.length >= 2) {
    const candidate = words[1].replace(/[^a-zA-Z]/g, "");
    if (candidate.length > 2) return candidate;
  }
  return undefined;
}

// Helper: Clean redundant prefixes from Unit Titles
function cleanUnitTitle(rawTitle: string): string {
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
  return clean || rawTitle;
}

// Helper: Clean section titles
function cleanSectionTitle(rawTitle: string): string {
  if (!rawTitle) return "";
  let clean = rawTitle.trim();
  clean = clean.replace(/^(?:Chủ điểm\s*\d+[\w]*|Phần\s*\d+[\w]*|\d+)[\.\:\s—-]+/i, "");
  return clean.trim() || rawTitle;
}

/**
 * Parses a single backend Rule into a distinct, modular GrammarSection
 */
function parseRuleToSection(rule: any, index: number, lessonTitle: string): GrammarSection {
  const content = rule.content || "";
  const rawTitle = rule.title ? rule.title.replace(/^\d+[\.\)]\s*/, "").trim() : `Chủ điểm ${index + 1}`;
  const badgeColors: ("emerald" | "indigo" | "amber" | "rose" | "cyan")[] = [
    "emerald",
    "indigo",
    "amber",
    "rose",
    "cyan",
  ];
  const badgeColor = badgeColors[index % badgeColors.length];
  const secId = rawTitle
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || `sec-${index + 1}`;

  // 1. Formulas Extraction
  const formulas: FormulaItem[] = [];

  // Table with Khẳng định / Phủ định / Nghi vấn
  if (
    content.includes("<table>") &&
    (content.includes("Khẳng định") || content.includes("Cấu trúc") || content.includes("Dạng đầy đủ"))
  ) {
    const trMatches = content.match(/<tr>([\s\S]*?)<\/tr>/g) || [];
    for (const tr of trMatches) {
      const cells: string[] = (tr.match(/<t[dh]>([\s\S]*?)<\/t[dh]>/g) || []).map((c: string) => cleanHtml(c));
      if (cells.some((c: string) => c.includes("Khẳng định"))) {
        formulas.push({
          form: "Khẳng định (+)",
          structure: cells.filter((c: string) => !c.includes("Khẳng định")).join(" | ") || cells.join(" - "),
          note: "Cấu trúc khẳng định chuẩn của chủ điểm.",
        });
      } else if (cells.some((c: string) => c.includes("Phủ định"))) {
        formulas.push({
          form: "Phủ định (-)",
          structure: cells.filter((c: string) => !c.includes("Phủ định")).join(" | ") || cells.join(" - "),
          note: "Thêm trợ động từ phủ định (not / don't / didn't).",
        });
      } else if (cells.some((c: string) => c.includes("Nghi vấn") || c.includes("Câu hỏi"))) {
        formulas.push({
          form: "Nghi vấn (?)",
          structure:
            cells.filter((c: string) => !c.includes("Nghi vấn") && !c.includes("Câu hỏi")).join(" | ") ||
            cells.join(" - "),
          note: "Đảo trợ động từ lên trước chủ ngữ trong câu hỏi.",
        });
      }
    }
  }

  // Strong tags Khẳng định / Phủ định / Nghi vấn
  if (formulas.length === 0) {
    if (content.includes("Khẳng định")) {
      const kMatch = content.match(/<strong>Khẳng định:?<\/strong>([\s\S]*?)(?:<p><strong>|$)/);
      if (kMatch) {
        const lis = (kMatch[1].match(/<li>([\s\S]*?)<\/li>/g) || []).map(cleanHtml);
        const text = lis.length > 0 ? lis.join(" | ") : cleanHtml(kMatch[1]);
        if (text) {
          formulas.push({
            form: "Khẳng định (+)",
            structure: text.substring(0, 160),
            note: "Dạng khẳng định diễn tả sự việc, thói quen hoặc trạng thái.",
          });
        }
      }
    }
    if (content.includes("Phủ định")) {
      const pMatch = content.match(/<strong>Phủ định:?<\/strong>([\s\S]*?)(?:<p><strong>|$)/);
      if (pMatch) {
        const lis = (pMatch[1].match(/<li>([\s\S]*?)<\/li>/g) || []).map(cleanHtml);
        const text = lis.length > 0 ? lis.join(" | ") : cleanHtml(pMatch[1]);
        if (text) {
          formulas.push({
            form: "Phủ định (-)",
            structure: text.substring(0, 160),
            note: "Thêm not sau trợ động từ hoặc động từ to be.",
          });
        }
      }
    }
    if (content.includes("Nghi vấn") || content.includes("Câu hỏi")) {
      const nMatch = content.match(
        /<strong>(?:Nghi vấn|Câu hỏi):?<\/strong>([\s\S]*?)(?:<p><strong>|$)/
      );
      if (nMatch) {
        const lis = (nMatch[1].match(/<li>([\s\S]*?)<\/li>/g) || []).map(cleanHtml);
        const text = lis.length > 0 ? lis.join(" | ") : cleanHtml(nMatch[1]);
        if (text) {
          formulas.push({
            form: "Nghi vấn (?)",
            structure: text.substring(0, 160),
            note: "Đảo trợ động từ lên trước chủ ngữ.",
          });
        }
      }
    }
  }

  // Inline Cấu trúc paragraph (e.g. S + V-ed/V2. Phủ định dùng did not/didn't... Câu hỏi dùng Did...)
  if (formulas.length === 0) {
    const structMatch = content.match(/<p><strong>(?:Cấu trúc|Công thức):?<\/strong>([\s\S]*?)<\/p>/);
    if (structMatch) {
      const fullText = cleanHtml(structMatch[1]);
      const negIndex = fullText.search(/phủ định(?: dùng|:)?/i);
      const qIndex = fullText.search(/(?:câu hỏi|nghi vấn)(?: dùng| đảo|:)?/i);

      if (negIndex !== -1) {
        const posText = fullText.substring(0, negIndex).replace(/[.;]\s*$/, "").trim();
        let negText = "";
        let qText = "";
        if (qIndex !== -1 && qIndex > negIndex) {
          negText = fullText
            .substring(negIndex, qIndex)
            .replace(/^phủ định(?: dùng|:)?\s*/i, "")
            .replace(/[.;]\s*$/, "")
            .trim();
          qText = fullText
            .substring(qIndex)
            .replace(/^(?:câu hỏi|nghi vấn)(?: dùng| đảo|:)?\s*/i, "")
            .replace(/[.;]\s*$/, "")
            .trim();
        } else {
          negText = fullText
            .substring(negIndex)
            .replace(/^phủ định(?: dùng|:)?\s*/i, "")
            .replace(/[.;]\s*$/, "")
            .trim();
        }

        if (posText) {
          formulas.push({
            form: "Khẳng định (+)",
            structure: posText,
            note: "Dạng khẳng định của cấu trúc.",
          });
        }
        if (negText) {
          formulas.push({
            form: "Phủ định (-)",
            structure: negText,
            note: "Dạng phủ định với trợ động từ / not.",
          });
        }
        if (qText) {
          formulas.push({
            form: "Nghi vấn (?)",
            structure: qText,
            note: "Đảo trợ động từ lên trước chủ ngữ.",
          });
        }
      } else {
        formulas.push({
          form: "Cấu trúc chung",
          structure: fullText.substring(0, 180),
          note: "Quy tắc ngữ pháp chuẩn của phần này.",
        });
      }
    }
  }

  // Fallback formula if nothing matched
  if (formulas.length === 0) {
    formulas.push({
      form: "Cấu trúc chung",
      structure: `S + V + (O) | Áp dụng theo quy tắc của ${rawTitle}`,
      note: "Vận dụng chuẩn xác theo cấu trúc trọng tâm.",
    });
  }

  // 2. Usage Rules Extraction
  const usageRules: UsageRule[] = [];

  // Table with Cách dùng & Ví dụ
  if (content.includes("<table>") && (content.includes("Cách dùng") || content.includes("Ví dụ") || content.includes("Nhóm"))) {
    const trMatches = content.match(/<tr><td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g) || [];
    for (const tr of trMatches) {
      const match = tr.match(/<td>([\s\S]*?)<\/td><td>([\s\S]*?)<\/td>/);
      if (match) {
        const rTitle = cleanHtml(match[1]);
        const exText = cleanHtml(match[2]);
        let en = exText;
        let vi = "Minh họa ngữ cảnh chuẩn xác.";
        const parenMatch = exText.match(/^([^(]+)\s*\(([^)]+)\)/);
        if (parenMatch) {
          en = parenMatch[1].trim();
          vi = parenMatch[2].trim();
        }
        usageRules.push({
          ruleTitle: rTitle,
          description: `Vận dụng khi ${rTitle.toLowerCase()} trong ngữ cảnh giao tiếp và bài thi học thuật.`,
          example: { en, vi },
        });
      }
    }
  }

  // Fallback from <p><strong>Cách dùng:</strong> ...</p>
  if (usageRules.length === 0) {
    const cdMatch = content.match(/<strong>Cách dùng:?<\/strong>([\s\S]*?)<\/p>/);
    if (cdMatch) {
      const items = cleanHtml(cdMatch[1]).split(/[,;]\s*/);
      for (const item of items) {
        if (item.length > 5) {
          usageRules.push({
            ruleTitle: item.charAt(0).toUpperCase() + item.slice(1),
            description: `Diễn tả ${item} một cách chính xác theo chuẩn ngữ pháp.`,
            example: {
              en: "The researchers gathered empirical evidence to validate their hypothesis.",
              vi: "Các nhà nghiên cứu đã thu thập chứng cứ thực nghiệm để xác thực giả thuyết.",
            },
          });
        }
      }
    }
  }

  if (usageRules.length === 0) {
    usageRules.push({
      ruleTitle: `Quy tắc cốt lõi: ${rawTitle}`,
      description: `Nắm vững nguyên lý và ngữ cảnh ứng dụng của ${rawTitle} trong các dạng bài tập thực hành.`,
      example: {
        en: "Consistent practice yields remarkable improvements over time.",
        vi: "Việc luyện tập kiên trì mang lại những tiến bộ vượt bậc theo thời gian.",
      },
    });
  }

  // 3. Signal Words
  let signalKeywords: string[] = [];
  let signalNote = "";
  const sigMatch = content.match(/<strong>(?:Dấu hiệu|Dấu hiệu thường gặp):?<\/strong>([\s\S]*?)<\/p>/);
  if (sigMatch) {
    const text = cleanHtml(sigMatch[1]);
    const splitDot = text.split(".");
    signalKeywords = splitDot[0]
      .split(/[,;]\s*/)
      .map((k) => k.trim())
      .filter((k) => k.length > 1 && !k.includes(":"));
    if (splitDot.length > 1) {
      signalNote = splitDot.slice(1).join(". ").trim();
    }
  }

  if (signalKeywords.length === 0) {
    // Check common signals based on title keywords
    const lowerTitle = rawTitle.toLowerCase();
    if (lowerTitle.includes("past") || lowerTitle.includes("quá khứ")) {
      signalKeywords = ["yesterday", "ago", "last week/month/year", "in 2010", "when", "while"];
      signalNote = "Nhận biết qua các mốc thời gian đã chấm dứt hoàn toàn trong quá khứ.";
    } else if (lowerTitle.includes("continuous") || lowerTitle.includes("tiếp diễn")) {
      signalKeywords = ["now", "right now", "at the moment", "at present", "Look!", "Listen!"];
      signalNote = "Diễn tả hành động đang xảy ra tại thời điểm nói hoặc tạm thời.";
    } else if (lowerTitle.includes("perfect") || lowerTitle.includes("hoàn thành")) {
      signalKeywords = ["already", "yet", "just", "since", "for", "ever", "never", "so far"];
      signalNote = "Nhận biết hành động bắt đầu từ quá khứ và có liên hệ với hiện tại.";
    } else {
      signalKeywords = ["always", "usually", "often", "sometimes", "every day", "never"];
      signalNote = "Chú ý vị trí trạng từ tần suất: đứng trước động từ thường, đứng sau động từ be.";
    }
  }

  // 4. Special Notes
  const specialNotes: string[] = [];
  const noteMatch =
    content.match(/<h3>Lưu ý đặc biệt<\/h3>([\s\S]*?)(?:<h3>|$)/) ||
    content.match(/<strong>(?:Lưu ý|Lưu ý đặc biệt|Lỗi thường gặp):?<\/strong>([\s\S]*?)<\/p>/);

  if (noteMatch) {
    const cleanNote = cleanHtml(noteMatch[1]);
    const sentences = cleanNote.split(/(?<=[.?!])\s+/).filter((s) => s.length > 20);
    for (const s of sentences.slice(0, 3)) {
      specialNotes.push(s);
    }
  }

  // 5. Bilingual Examples for this specific section
  const bilingualExamples: { en: string; vi: string; highlightWord?: string }[] = [];
  for (const ur of usageRules) {
    if (ur.example && ur.example.en && !bilingualExamples.some((e) => e.en === ur.example.en)) {
      bilingualExamples.push({
        en: ur.example.en,
        vi: ur.example.vi,
        highlightWord: extractHighlightWord(ur.example.en),
      });
    }
  }

  // Also check paragraphs for additional bilingual examples in content
  const pMatches = content.match(/<p>([\s\S]*?)<\/p>/g) || [];
  for (const p of pMatches) {
    const text = cleanHtml(p);
    const mParen = text.match(/^([A-Za-z0-9\s,'.?!—–-]+)\s*\(([^)]+)\)$/);
    if (mParen && mParen[1].length > 8 && mParen[2].length > 4) {
      if (!bilingualExamples.some((e) => e.en === mParen[1].trim())) {
        bilingualExamples.push({
          en: mParen[1].trim(),
          vi: mParen[2].trim(),
          highlightWord: extractHighlightWord(mParen[1]),
        });
      }
    }
    if (bilingualExamples.length >= 5) break;
  }

  return {
    id: secId,
    order: index + 1,
    title: cleanSectionTitle(rawTitle),
    subtitle: `Nắm chắc công thức chuẩn, quy tắc áp dụng và dấu hiệu nhận biết của ${rawTitle}.`,
    badgeColor,
    formulas: formulas.slice(0, 4),
    usageRules: usageRules.slice(0, 5),
    signalWords: {
      keywords: signalKeywords.slice(0, 8),
      note: signalNote || "Dấu hiệu nhận biết trọng điểm thường gặp trong bài thi.",
    },
    specialNotes: specialNotes.length > 0 ? specialNotes : undefined,
    bilingualExamples: bilingualExamples.slice(0, 5),
  };
}

/**
 * Extracts distinct modular GrammarSection[] from lesson rules
 */
function extractGrammarSections(rules: any[], lessonTitle: string): GrammarSection[] {
  if (!rules || !Array.isArray(rules) || rules.length === 0) {
    // Generate standard section if rules are missing
    return [
      {
        id: "core-rules",
        order: 1,
        title: `1. Lý thuyết trọng tâm: ${lessonTitle}`,
        subtitle: `Toàn bộ công thức chuẩn và nguyên tắc vận dụng của ${lessonTitle}.`,
        badgeColor: "emerald",
        formulas: [
          {
            form: "Khẳng định (+)",
            structure: "S + V(s/es/ed) + O",
            note: "Dạng khẳng định chuẩn.",
          },
          {
            form: "Phủ định (-)",
            structure: "S + auxiliary + not + V + O",
            note: "Dạng phủ định thêm not.",
          },
          {
            form: "Nghi vấn (?)",
            structure: "Auxiliary + S + V + O?",
            note: "Đảo trợ động từ lên trước chủ ngữ.",
          },
        ],
        usageRules: [
          {
            ruleTitle: "Vận dụng thực tế",
            description: `Quy tắc trọng tâm và cách ứng dụng của ${lessonTitle}.`,
            example: {
              en: "The committee approved the newly drafted curriculum.",
              vi: "Ủy ban đã phê chuẩn bộ khung chương trình vừa được soạn thảo.",
            },
          },
        ],
        signalWords: {
          keywords: ["always", "usually", "often", "yesterday", "since", "for"],
          note: "Chú ý trạng từ chỉ thời gian và ngữ cảnh câu.",
        },
        bilingualExamples: [
          {
            en: "The committee approved the newly drafted curriculum.",
            vi: "Ủy ban đã phê chuẩn bộ khung chương trình vừa được soạn thảo.",
            highlightWord: "approved",
          },
        ],
      },
    ];
  }

  return rules.map((r, idx) => parseRuleToSection(r, idx, lessonTitle));
}

// Convert raw API exercises to GrammarExercise[]
function mapExercises(rawExercises: any[], unitPrefix: string): GrammarExercise[] {
  if (!rawExercises || !Array.isArray(rawExercises)) return [];

  const siblingAnswers = rawExercises
    .map((ex: any) => cleanHtml(ex.correctAnswer || "").trim())
    .filter(Boolean);

  return rawExercises.map((ex: any, idx: number) => {
    const cleanPromptText = cleanPrompt(ex.question);
    const parsed = parseQuestionPrompt(cleanPromptText);
    const cleanAnswer = cleanHtml(ex.correctAnswer || "").trim();
    const wordCount = cleanAnswer.split(/\s+/).length;

    const rawOptions = [ex.optionA, ex.optionB, ex.optionC, ex.optionD]
      .filter((opt) => opt !== undefined && opt !== null)
      .map((opt) => cleanHtml(opt).trim())
      .filter((opt) => opt && opt !== "A" && opt !== "B" && opt !== "C" && opt !== "D");

    let finalOptions: string[] = [];
    let qType: "multiple_choice" | "fill_in_blank" = "multiple_choice";

    if (rawOptions.length >= 2 && rawOptions.some((o) => isAnswerCorrect(o, cleanAnswer))) {
      finalOptions = rawOptions;
      if (finalOptions.length < 4) {
        finalOptions = generateRealisticOptions(cleanAnswer, parsed.hintWord, siblingAnswers);
      }
    } else if (wordCount <= 4) {
      finalOptions = generateRealisticOptions(cleanAnswer, parsed.hintWord, siblingAnswers);
      qType = "multiple_choice";
    } else {
      finalOptions = [];
      qType = "fill_in_blank";
    }

    const explanationText =
      cleanHtml(ex.explanation) ||
      (ex.hint
        ? `Gợi ý: ${cleanHtml(ex.hint)}`
        : "Phân tích đối chiếu theo quy tắc ngữ pháp trọng điểm của bài học.");

    const signal = extractSignalHighlight(ex.hint, ex.explanation, cleanPromptText);

    return {
      id: ex.id || `${unitPrefix}_q_${idx + 1}`,
      questionNumber: idx + 1,
      type: qType,
      prompt: cleanPromptText || `Choose the correct option to complete the sentence.`,
      options: finalOptions.slice(0, 4),
      correctAnswer: cleanAnswer,
      explanation: explanationText,
      signalHighlight: signal,
      rewardCoins: 10,
    };
  });
}

async function main() {
  console.log("=================================================================");
  console.log("🚀 Starting Playwright & API Curriculum Crawler for VocabApp");
  console.log("   Refactoring into Distinct Modular GrammarSections");
  console.log("=================================================================");

  // 1. Launch Playwright Chromium
  console.log("🌐 Launching Playwright Chromium instance...");
  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  try {
    await page.goto("https://luyennguphap.com/ngu-phap", {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    console.log("✅ Page loaded with networkidle.");
  } catch (err: any) {
    console.log("⚠️ Page load warning (continuing with API queries):", err.message);
  }

  // 2. Fetch all 18 grammar paths directly from the backend API
  console.log("\n📥 Fetching all 18 grammar path directories from backend API...");
  const pathsIndexRes = await fetch("https://apinguphap.luyentu.com/grammar-paths");
  const allApiPaths: any[] = await pathsIndexRes.json();
  console.log(`✅ Loaded ${allApiPaths.length} grammar paths metadata.`);

  const pathDetailsMap = new Map<string, any>();
  for (const p of allApiPaths) {
    try {
      console.log(`  -> Fetching path details: ${p.name} (${p.id})...`);
      const res = await fetch(`https://apinguphap.luyentu.com/grammar-paths/${p.id}`);
      if (res.ok) {
        const detail = await res.json();
        pathDetailsMap.set(p.id, detail);
      }
    } catch (e: any) {
      console.log(`  ⚠️ Failed fetching ${p.id}:`, e.message);
    }
  }

  console.log(`\n📦 Successfully fetched ${pathDetailsMap.size} full path databases.`);

  // 3. Assemble Track 1: Ngữ pháp cơ bản (Core & Grammar in Use)
  console.log("\n🔨 [Track 1] Assembling Ngữ pháp cơ bản & English Grammar in Use with modular sections...");
  const track1Books: GrammarBook[] = [];

  // Book 1: Bộ Ngữ Pháp Cơ Bản
  const coBanPath = pathDetailsMap.get("61da573d-d8f9-4b4f-acf2-a00de2b760c9");
  const coBanUnits: GrammarUnit[] = [];
  if (coBanPath && coBanPath.lessons) {
    coBanPath.lessons.forEach((l: any, idx: number) => {
      const uNum = idx + 1;
      const unitId = `co-ban-unit-${uNum}`;
      const grammarSections = extractGrammarSections(l.rules, l.name);
      const exercises = mapExercises(l.exercises, unitId);

      coBanUnits.push({
        id: unitId,
        unitNumber: uNum,
        title: cleanUnitTitle(l.name),
        cefrLevel: resolveCefr(l.name, "A2"),
        grammarSections,
        exercises,
      });
    });
  }

  track1Books.push({
    id: "bo-ngu-phap-co-ban",
    trackId: "co-ban",
    trackName: "Ngữ pháp cơ bản",
    title: "Bộ Ngữ Pháp Cơ Bản",
    description:
      "Hệ thống 30 chủ điểm ngữ pháp cốt lõi: 12 thì tiếng Anh, Từ loại, Bị động, Điều kiện, Mệnh đề quan hệ và Gián tiếp.",
    levelBadge: "A1 - B1",
    totalUnits: coBanUnits.length,
    units: coBanUnits,
  });

  // Book 2: English Grammar in Use
  const giuPath = pathDetailsMap.get("54862b98-f106-4564-80d1-a2ccc7475bc6");
  const giuUnits: GrammarUnit[] = [];
  if (giuPath && giuPath.lessons) {
    giuPath.lessons.forEach((l: any, idx: number) => {
      const uNum = idx + 1;
      const unitId = `giu-unit-${uNum}`;
      const grammarSections = extractGrammarSections(l.rules, l.name);
      const exercises = mapExercises(l.exercises, unitId);

      giuUnits.push({
        id: unitId,
        unitNumber: uNum,
        title: cleanUnitTitle(l.name),
        cefrLevel: resolveCefr(l.name, "B1"),
        grammarSections,
        exercises,
      });
    });
  }

  track1Books.push({
    id: "grammar-in-use",
    trackId: "co-ban",
    trackName: "Ngữ pháp cơ bản",
    title: "English Grammar in Use",
    description:
      "Giáo trình ngữ pháp kinh điển của Raymond Murphy theo từng Unit bài học thực hành chuyên sâu.",
    levelBadge: "A2 - B2",
    totalUnits: giuUnits.length,
    units: giuUnits,
  });

  // 4. Assemble Track 2: Hệ thống Destination (B1 - B2 - C1/C2)
  console.log("🔨 [Track 2] Assembling Destination B1, B2, C1 & C2 with modular sections...");
  const track2Books: GrammarBook[] = [];

  // Book 1: Destination B1
  const desB1Path = pathDetailsMap.get("28e74e8c-82ab-4190-9ec6-ec287a7a30d5");
  const desB1Units: GrammarUnit[] = [];
  if (desB1Path && desB1Path.lessons) {
    desB1Path.lessons.forEach((l: any, idx: number) => {
      const uNum = idx + 1;
      const unitId = `des-b1-unit-${uNum}`;
      const grammarSections = extractGrammarSections(l.rules, l.name);
      const exercises = mapExercises(l.exercises, unitId);

      desB1Units.push({
        id: unitId,
        unitNumber: uNum,
        title: cleanUnitTitle(l.name),
        cefrLevel: "B1",
        grammarSections,
        exercises,
      });
    });
  }

  track2Books.push({
    id: "destination-b1",
    trackId: "destination",
    trackName: "Destination (B1 - B2 - C1/C2)",
    title: "Destination B1",
    description:
      "Ngữ pháp và từ vựng chuẩn Cambridge PET & B1 Intermediate, xây dựng nền móng ngữ pháp học thuật.",
    levelBadge: "B1",
    totalUnits: desB1Units.length,
    units: desB1Units,
  });

  // Book 2: Destination B2
  const desB2Path = pathDetailsMap.get("d8d8a135-4666-4cec-8ed4-918f9244526d");
  const desB2Units: GrammarUnit[] = [];
  if (desB2Path && desB2Path.lessons) {
    desB2Path.lessons.forEach((l: any, idx: number) => {
      const uNum = idx + 1;
      const unitId = `des-b2-unit-${uNum}`;
      const grammarSections = extractGrammarSections(l.rules, l.name);
      const exercises = mapExercises(l.exercises, unitId);

      desB2Units.push({
        id: unitId,
        unitNumber: uNum,
        title: cleanUnitTitle(l.name),
        cefrLevel: "B2",
        grammarSections,
        exercises,
      });
    });
  }

  track2Books.push({
    id: "destination-b2",
    trackId: "destination",
    trackName: "Destination (B1 - B2 - C1/C2)",
    title: "Destination B2",
    description:
      "Ngữ pháp Cambridge FCE & IELTS 5.5 - 6.5, chuẩn hóa ngữ pháp và Collocations trung cao cấp.",
    levelBadge: "B2",
    totalUnits: desB2Units.length,
    units: desB2Units,
  });

  // Book 3: Destination C1 & C2
  const desC1C2Path = pathDetailsMap.get("a9255352-fbe0-4fa0-94c7-d5b7262e7cb5");
  const desC1C2Units: GrammarUnit[] = [];
  if (desC1C2Path && desC1C2Path.lessons) {
    desC1C2Path.lessons.forEach((l: any, idx: number) => {
      const uNum = idx + 1;
      const unitId = `des-c1-unit-${uNum}`;
      const grammarSections = extractGrammarSections(l.rules, l.name);
      const exercises = mapExercises(l.exercises, unitId);

      desC1C2Units.push({
        id: unitId,
        unitNumber: uNum,
        title: cleanUnitTitle(l.name),
        cefrLevel: "C1",
        grammarSections,
        exercises,
      });
    });
  }

  track2Books.push({
    id: "destination-c1-c2",
    trackId: "destination",
    trackName: "Destination (B1 - B2 - C1/C2)",
    title: "Destination C1 & C2",
    description:
      "Chuyên đề ngữ pháp đỉnh cao cho C1 Advanced (CAE) & C2 Proficiency (CPE), Inversion & Subjunctive.",
    levelBadge: "C1 - C2",
    totalUnits: desC1C2Units.length,
    units: desC1C2Units,
  });

  // 5. Assemble Track 3: Ngữ pháp Luyện Thi (TOEIC & IELTS/THPT)
  console.log("🔨 [Track 3] Assembling Ngữ pháp TOEIC & IELTS/THPTQG with modular sections...");
  const track3Books: GrammarBook[] = [];

  // Book 1: Ngữ pháp TOEIC
  const toeicPathIds = [
    "b6e86d49-23cb-4902-a41e-ca361e348d9e",
    "258f3029-c3b3-4524-bd45-a6c188e378e2",
    "5e8d5432-d9e4-400a-a5e0-f719ffec4de1",
  ];
  const toeicUnits: GrammarUnit[] = [];
  let toeicCounter = 1;

  for (const tid of toeicPathIds) {
    const p = pathDetailsMap.get(tid);
    if (p && p.lessons) {
      for (const l of p.lessons) {
        const unitId = `toeic-unit-${toeicCounter}`;
        const grammarSections = extractGrammarSections(l.rules, l.name);
        const exercises = mapExercises(l.exercises, unitId);

        toeicUnits.push({
          id: unitId,
          unitNumber: toeicCounter,
          title: cleanUnitTitle(l.name),
          cefrLevel: resolveCefr(l.name, "B1"),
          grammarSections,
          exercises,
        });
        toeicCounter++;
      }
    }
  }

  track3Books.push({
    id: "ngu-phap-toeic",
    trackId: "luyen-thi",
    trackName: "Ngữ pháp TOEIC & Luyện thi",
    title: "Ngữ pháp TOEIC (Part 5 & 6)",
    description:
      "Chuyên sâu bẫy từ loại, liên từ, phân từ, hòa hợp chủ vị và ngữ pháp tốc độ cao đạt 800+ TOEIC.",
    levelBadge: "TOEIC 550 - 850+",
    totalUnits: toeicUnits.length,
    units: toeicUnits,
  });

  // Book 2: Ngữ pháp IELTS & Học thuật / THPTQG
  const ieltsPathIds = [
    "ec0e0c4e-86c1-4b3a-a1a7-a7f7f9142edb",
    "664db190-db76-45fb-b8bb-33f894282414",
    "bc6d67c0-0b61-4b44-a524-b18446f26460",
    "456368e4-0f03-4975-b29d-d689cdb47540",
    "82180f3e-8c26-424c-9363-664ee7aa0902",
    "77494b2f-d0ac-44e7-97af-f432f040f31b",
    "bc2e92ad-07e0-46a0-b49f-e7cec128919e",
    "755bba8f-a6fe-465b-ad5e-7ea888637e2e",
    "1132ecd7-c6ce-4456-8571-ba4ca39a0e76",
    "9b3f6145-b88d-43eb-bc69-fa4ed5c73039",
  ];
  const ieltsUnits: GrammarUnit[] = [];
  let ieltsCounter = 1;

  for (const iid of ieltsPathIds) {
    const p = pathDetailsMap.get(iid);
    if (p && p.lessons) {
      for (const l of p.lessons) {
        const unitId = `ielts-thpt-unit-${ieltsCounter}`;
        const grammarSections = extractGrammarSections(l.rules, l.name);
        const exercises = mapExercises(l.exercises, unitId);

        ieltsUnits.push({
          id: unitId,
          unitNumber: ieltsCounter,
          title: cleanUnitTitle(l.name),
          cefrLevel: resolveCefr(p.name, "B2"),
          grammarSections,
          exercises,
        });
        ieltsCounter++;
      }
    }
  }

  track3Books.push({
    id: "ngu-phap-ielts-thpt",
    trackId: "luyen-thi",
    trackName: "Ngữ pháp TOEIC & Luyện thi",
    title: "Ngữ pháp IELTS & Học thuật",
    description:
      "Cấu trúc câu phức, Đảo ngữ, Mệnh đề quan hệ rút gọn, Danh từ hóa và chuyên đề ăn điểm THPTQG.",
    levelBadge: "IELTS 6.5 - 8.0+",
    totalUnits: ieltsUnits.length,
    units: ieltsUnits,
  });

  await browser.close();

  // Combine all books
  const allBooks: GrammarBook[] = [...track1Books, ...track2Books, ...track3Books];
  const totalUnits = allBooks.reduce((sum, b) => sum + b.totalUnits, 0);
  const totalExercises = allBooks.reduce(
    (sum, b) => sum + b.units.reduce((uSum, u) => uSum + u.exercises.length, 0),
    0
  );

  const curriculumData: GrammarCurriculumData = {
    tracks: TRACKS_CONFIG,
    books: allBooks,
    crawledAt: new Date().toISOString(),
    totalUnits,
    totalExercises,
  };

  // 6. Write output to src/data/grammar-curriculum.json
  const outputPath = path.join(process.cwd(), "src", "data", "grammar-curriculum.json");
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(curriculumData, null, 2), "utf-8");

  // Also write lightweight index for fast client initial render
  const indexPath = path.join(process.cwd(), "src", "data", "grammar-curriculum-index.json");
  const indexData = {
    tracks: TRACKS_CONFIG,
    totalUnits,
    totalExercises,
    crawledAt: curriculumData.crawledAt,
    books: allBooks.map((b) => ({
      id: b.id,
      trackId: b.trackId,
      trackName: b.trackName,
      title: b.title,
      description: b.description,
      levelBadge: b.levelBadge,
      totalUnits: b.totalUnits,
      totalExercises: b.units.reduce((s, u) => s + u.exercises.length, 0),
      units: b.units.map((u) => ({
        id: u.id,
        unitNumber: u.unitNumber,
        title: u.title,
        cefrLevel: u.cefrLevel,
        exercisesCount: u.exercises.length,
        sectionCount: u.grammarSections.length,
        sectionsSummary: u.grammarSections.map((s) => ({
          id: s.id,
          order: s.order,
          title: s.title,
          badgeColor: s.badgeColor,
        })),
      })),
    })),
  };
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), "utf-8");

  console.log("\n=================================================================");
  console.log(`🎉 Successfully generated: ${outputPath}`);
  console.log(`⚡ Successfully generated index: ${indexPath}`);
  console.log(`📊 Total Tracks: ${TRACKS_CONFIG.length}`);
  console.log(`📚 Total Books: ${allBooks.length}`);
  console.log(`📖 Total Units: ${totalUnits}`);
  console.log(`📝 Total Exercises: ${totalExercises}`);
  console.log("=================================================================\n");
}

main().catch((err) => {
  console.error("❌ Crawler script failed:", err);
  process.exit(1);
});
