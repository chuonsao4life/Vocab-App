import type { BlogVocabItem } from "@/lib/blog/types";

export interface ContentSegment {
  type: "text" | "vocab";
  text: string;
  vocab?: BlogVocabItem;
  vocabIndex?: number;
}

export interface VocabFilterResult {
  matched: BlogVocabItem[];
  skipped: BlogVocabItem[];
  totalOccurrences: number;
}

const ASCII_WORD_RE = /^[a-z]+$/i;
const CONSONANT_Y_RE = /[^aeiou]y$/i;
const ES_ENDING_RE = /(?:s|x|z|ch|sh|o)$/i;
// Single vowel followed by single consonant (not w/x/y), not preceded by another vowel (e.g. plan, stop, drop)
const CVC_DOUBLE_RE = /(?:^|[^aeiou])[aeiou]([bcdfghjklmnpqrstvz])$/i;
const SILENT_E_RE = /[^eoy]e$/i;

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function normalizeVocabKey(word: string): string {
  return word.trim().replace(/\s+/g, " ").toLowerCase();
}

/**
 * Generates basic English inflected forms (-s, -es, -ies, -ed, -d, -ied, -ing, CVC doubling)
 * for a single lowercase word of length >= 3.
 */
export function generateBasicInflections(word: string): string[] {
  const lower = word.trim().toLowerCase();
  if (!lower) return [];

  const forms = new Set<string>([lower]);

  // Only inflect plain alphabetic words with length >= 3 to avoid bogus forms on short function words
  if (lower.length < 3 || !ASCII_WORD_RE.test(lower)) {
    return Array.from(forms);
  }

  // Plural / 3rd-person singular: -s, -es, -ies
  forms.add(`${lower}s`);
  if (ES_ENDING_RE.test(lower)) {
    forms.add(`${lower}es`);
  }
  if (CONSONANT_Y_RE.test(lower)) {
    forms.add(`${lower.slice(0, -1)}ies`);
  }

  // Past / past participle: -ed, -d, -ied, doubled consonant + ed
  if (CONSONANT_Y_RE.test(lower)) {
    forms.add(`${lower.slice(0, -1)}ied`);
  } else if (lower.endsWith("e")) {
    forms.add(`${lower}d`);
  } else {
    forms.add(`${lower}ed`);
  }

  // Progressive / gerund: -ing, drop silent -e + ing, -ie -> -ying
  if (lower.endsWith("ie")) {
    forms.add(`${lower.slice(0, -2)}ying`);
  } else if (SILENT_E_RE.test(lower)) {
    forms.add(`${lower.slice(0, -1)}ing`);
  }
  forms.add(`${lower}ing`);

  // Basic CVC doubling (e.g. plan -> planned/planning, stop -> stopped/stopping)
  const cvcMatch = lower.match(CVC_DOUBLE_RE);
  if (cvcMatch) {
    const lastChar = cvcMatch[1];
    forms.add(`${lower}${lastChar}ed`);
    forms.add(`${lower}${lastChar}ing`);
  }

  return Array.from(forms);
}

/**
 * Generates surface variants for a vocabulary entry (single word or multi-word phrase).
 * For multi-word phrases, allows basic inflections on the first word (e.g. phrasal verbs:
 * "carry out" -> "carried out") or on the last word (e.g. noun phrases: "green corridor" -> "green corridors").
 */
export function generatePhraseVariants(rawWord: string): string[] {
  const normalized = normalizeVocabKey(rawWord);
  if (!normalized) return [];

  const parts = normalized.split(" ");
  if (parts.length === 1) {
    return generateBasicInflections(parts[0]);
  }

  const variants = new Set<string>([normalized]);

  // Inflect head word (phrasal verbs like "rely on" -> "relied on", "take care of" -> "taking care of")
  const firstVariants = generateBasicInflections(parts[0]);
  const restAfterFirst = parts.slice(1).join(" ");
  for (const fv of firstVariants) {
    variants.add(`${fv} ${restAfterFirst}`);
  }

  // Inflect final word (noun phrases like "green corridor" -> "green corridors")
  const lastIdx = parts.length - 1;
  const lastVariants = generateBasicInflections(parts[lastIdx]);
  const prefixBeforeLast = parts.slice(0, lastIdx).join(" ");
  for (const lv of lastVariants) {
    variants.add(`${prefixBeforeLast} ${lv}`);
  }

  return Array.from(variants);
}

interface CompiledMatcher {
  regex: RegExp;
  variantMap: Map<string, { item: BlogVocabItem; index: number }>;
}

function compileVocabMatcher(vocabItems: readonly BlogVocabItem[]): CompiledMatcher | null {
  if (!vocabItems || vocabItems.length === 0) return null;

  const variantMap = new Map<string, { item: BlogVocabItem; index: number }>();

  // Pass 1: Register exact normalized forms first so an exact vocab item is never shadowed
  // by an inflected form of another word.
  for (let i = 0; i < vocabItems.length; i++) {
    const item = vocabItems[i];
    const exactKey = normalizeVocabKey(item.word || "");
    if (!exactKey) continue;
    if (!variantMap.has(exactKey)) {
      variantMap.set(exactKey, { item, index: i });
    }
  }

  // Pass 2: Register inflected variants (longer base entries first for deterministic precedence)
  const indexedItems = vocabItems
    .map((item, index) => ({ item, index, key: normalizeVocabKey(item.word || "") }))
    .filter((entry) => entry.key.length > 0)
    .sort((a, b) => b.key.length - a.key.length || a.index - b.index);

  for (const entry of indexedItems) {
    const variants = generatePhraseVariants(entry.key);
    for (const variant of variants) {
      if (!variantMap.has(variant)) {
        variantMap.set(variant, { item: entry.item, index: entry.index });
      }
    }
  }

  if (variantMap.size === 0) return null;

  // Sort all surface variants by descending length so longer phrases always match before shorter words
  const sortedVariants = Array.from(variantMap.keys()).sort((a, b) => b.length - a.length);

  const patternParts = sortedVariants.map((variant) => {
    const escaped = escapeRegExp(variant).replace(/ /g, "[ \\t]+");
    return escaped;
  });

  // Unicode-aware word boundaries: prevent matching inside another word (including accented letters)
  const masterPattern = `(?<![\\p{L}\\p{N}_])(?:${patternParts.join("|")})(?![\\p{L}\\p{N}_])`;
  const regex = new RegExp(masterPattern, "giu");

  return { regex, variantMap };
}

/**
 * Splits article `content` into plain text and highlighted vocabulary segments while preserving
 * all original casing, punctuation, spaces, and line breaks.
 */
export function segmentContentWithVocab(
  content: string,
  vocabItems: readonly BlogVocabItem[]
): ContentSegment[] {
  if (!content) return [];

  const compiled = compileVocabMatcher(vocabItems);
  if (!compiled) {
    return [{ type: "text", text: content }];
  }

  const { regex, variantMap } = compiled;
  const segments: ContentSegment[] = [];
  let lastIndex = 0;

  regex.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(content)) !== null) {
    const matchText = match[0];
    const start = match.index;
    const end = start + matchText.length;

    // Guard against zero-length matches
    if (matchText.length === 0) {
      regex.lastIndex++;
      continue;
    }

    if (start > lastIndex) {
      segments.push({
        type: "text",
        text: content.slice(lastIndex, start),
      });
    }

    const lookupKey = normalizeVocabKey(matchText);
    const resolved = variantMap.get(lookupKey);

    if (resolved) {
      segments.push({
        type: "vocab",
        text: matchText,
        vocab: resolved.item,
        vocabIndex: resolved.index,
      });
    } else {
      segments.push({
        type: "text",
        text: matchText,
      });
    }

    lastIndex = end;
  }

  if (lastIndex < content.length) {
    segments.push({
      type: "text",
      text: content.slice(lastIndex),
    });
  }

  return segments;
}

/**
 * Filters `vocabItems` to keep ONLY words that actually appear in `content` (exact or basic inflected form).
 * Words that do not occur in `content` are placed in `skipped` so callers can automatically skip them
 * during import/publish and inform the author.
 */
export function filterVocabPresentInContent(
  content: string,
  vocabItems: readonly BlogVocabItem[]
): VocabFilterResult {
  if (!vocabItems || vocabItems.length === 0) {
    return { matched: [], skipped: [], totalOccurrences: 0 };
  }
  if (!content || !content.trim()) {
    return { matched: [], skipped: [...vocabItems], totalOccurrences: 0 };
  }

  const segments = segmentContentWithVocab(content, vocabItems);
  const matchedIndices = new Set<number>();
  const matchedWordKeys = new Set<string>();
  let totalOccurrences = 0;

  for (const seg of segments) {
    if (seg.type === "vocab" && seg.vocab && seg.vocabIndex !== undefined) {
      totalOccurrences++;
      matchedIndices.add(seg.vocabIndex);
      matchedWordKeys.add(normalizeVocabKey(seg.vocab.word));
    }
  }

  const matched: BlogVocabItem[] = [];
  const skipped: BlogVocabItem[] = [];

  for (let i = 0; i < vocabItems.length; i++) {
    const item = vocabItems[i];
    const key = normalizeVocabKey(item.word || "");
    if (matchedIndices.has(i) || (key && matchedWordKeys.has(key))) {
      matched.push(item);
    } else {
      skipped.push(item);
    }
  }

  return { matched, skipped, totalOccurrences };
}

/**
 * Returns true if a single vocabulary item appears anywhere in `content`.
 */
export function isVocabPresentInContent(
  content: string,
  item: BlogVocabItem
): boolean {
  const { matched } = filterVocabPresentInContent(content, [item]);
  return matched.length > 0;
}
