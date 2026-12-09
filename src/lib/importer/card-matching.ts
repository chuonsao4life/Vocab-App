export interface CardMatchCandidate {
  word: string;
  partOfSpeech?: string;
}

const POS_ALIAS_MAP: Record<string, string> = {
  n: "noun",
  "n.": "noun",
  noun: "noun",
  "danh từ": "noun",
  v: "verb",
  "v.": "verb",
  verb: "verb",
  "động từ": "verb",
  a: "adj",
  "a.": "adj",
  adj: "adj",
  "adj.": "adj",
  adjective: "adj",
  "tính từ": "adj",
  adv: "adv",
  "adv.": "adv",
  adverb: "adv",
  "trạng từ": "adv",
  prep: "prep",
  "prep.": "prep",
  preposition: "prep",
  conj: "conj",
  "conj.": "conj",
  conjunction: "conj",
  pron: "pron",
  "pron.": "pron",
  pronoun: "pron",
  phr: "phrase",
  "phr.": "phrase",
  phrase: "phrase",
  "cụm từ": "phrase",
  pv: "phrasal",
  "phr v": "phrasal",
  "phr. v": "phrasal",
  "phr. v.": "phrasal",
  "phrasal verb": "phrasal",
  phrasal: "phrasal",
  "cụm động từ": "phrasal",
  idiom: "idiom",
  idm: "idiom",
  "thành ngữ": "idiom",
};

/**
 * Chuẩn hóa từ vựng để so khớp trùng lặp:
 * bỏ khoảng trắng đầu/cuối, gom nhiều khoảng trắng liên tiếp thành 1, chuyển chữ thường.
 */
export function normalizeWord(word?: string): string {
  if (!word) return "";
  return word.trim().replace(/\s+/g, " ").toLowerCase();
}

/**
 * Chuẩn hóa từ loại (ví dụ: "n" / "n." -> "noun", "a" / "adjective" -> "adj").
 */
export function normalizePartOfSpeech(pos?: string): string {
  if (!pos) return "";
  const cleaned = pos.trim().replace(/\s+/g, " ").toLowerCase();
  return POS_ALIAS_MAP[cleaned] ?? cleaned;
}

/**
 * Tìm chỉ số của thẻ trùng khớp trong danh sách `cards` theo chiến lược 2 tầng:
 * 1. Nếu thẻ nhập vào có `partOfSpeech`:
 *    - Ưu tiên khớp chính xác cả `word` và `partOfSpeech` đã chuẩn hóa.
 *    - Nếu không có, fallback khớp thẻ cùng `word` nhưng `partOfSpeech` đang rỗng.
 *    - Nếu vẫn không có và bộ từ chỉ có duy nhất 1 thẻ cùng `word`, khớp thẻ đó
 *      (tránh trường hợp thẻ cũ có POS mặc định "noun" khi thêm tay và người dùng import lại để sửa POS).
 * 2. Nếu thẻ nhập vào KHÔNG có `partOfSpeech` (preset 2 cột / 3 cột cơ bản):
 *    - Khớp thẻ đầu tiên có cùng `word` đã chuẩn hóa.
 */
export function findMatchingCardIndex<T extends CardMatchCandidate>(
  cards: readonly T[],
  incoming: CardMatchCandidate
): number {
  const incomingWord = normalizeWord(incoming.word);
  if (!incomingWord) return -1;

  const incomingPos = normalizePartOfSpeech(incoming.partOfSpeech);

  // Tìm tất cả chỉ số có cùng từ vựng (đã chuẩn hóa)
  const sameWordIndices: number[] = [];
  for (let i = 0; i < cards.length; i++) {
    if (normalizeWord(cards[i].word) === incomingWord) {
      sameWordIndices.push(i);
    }
  }

  if (sameWordIndices.length === 0) return -1;

  // Nếu dữ liệu nhập không có từ loại -> khớp thẻ đầu tiên cùng từ
  if (!incomingPos) {
    return sameWordIndices[0];
  }

  // 1. Ưu tiên khớp chính xác cả từ vựng lẫn từ loại
  const exactMatch = sameWordIndices.find(
    (idx) => normalizePartOfSpeech(cards[idx].partOfSpeech) === incomingPos
  );
  if (exactMatch !== undefined) return exactMatch;

  // 2. Fallback: thẻ cũ chưa có từ loại
  const emptyPosMatch = sameWordIndices.find(
    (idx) => normalizePartOfSpeech(cards[idx].partOfSpeech) === ""
  );
  if (emptyPosMatch !== undefined) return emptyPosMatch;

  // 3. Fallback: chỉ có đúng 1 thẻ cùng từ trong danh sách
  if (sameWordIndices.length === 1) {
    return sameWordIndices[0];
  }

  return -1;
}
