import { createClient } from "@/utils/supabase/client";
import type { CardItem } from "@/lib/store/use-game-store";
import type { DeckItem } from "@/lib/data/roadmaps";

export interface RemoteUserDeck {
  id: string;
  name: string;
  category: "roadmap" | "personal";
  tag: string;
  level: string;
  description: string;
  cover_gradient: string;
}

export interface RemoteUserCard {
  id: string;
  deck_id: string;
  word: string;
  phonetic_ipa: string;
  meaning: string;
  part_of_speech: string;
  cefr_level: string | null;
  example_en: string;
  example_vi: string;
  image_url: string | null;
  custom_fields?: Record<string, string> | null;
}

let supportsCustomFieldsColumn = true;

function isMissingCustomFieldsColumnError(errorMessage?: string): boolean {
  if (!errorMessage) return false;
  return errorMessage.toLowerCase().includes("custom_fields");
}

export interface SyncResult {
  ok: boolean;
  error?: string;
}

export interface BatchCardsSyncResult extends SyncResult {
  syncedCardIds: string[];
  failedCardIds: string[];
}

const PAGE_SIZE = 1000;
const WRITE_CHUNK_SIZE = 200;

/**
 * Tải toàn bộ bộ từ cá nhân và thẻ tự tạo/import của user từ Supabase (có phân trang >1000 dòng).
 * Nếu migration 004 chưa được chạy hoặc lỗi mạng, trả về available: false kèm thông báo lỗi.
 */
export async function fetchUserDecksAndCards(userId: string): Promise<{
  decks: RemoteUserDeck[];
  cards: RemoteUserCard[];
  available: boolean;
  error?: string;
}> {
  if (!userId) return { decks: [], cards: [], available: false, error: "Missing userId" };
  try {
    const supabase = createClient();

    // Tải phân trang toàn bộ user_decks
    const allDecks: RemoteUserDeck[] = [];
    for (let from = 0; ; from += PAGE_SIZE) {
      const { data, error } = await supabase
        .from("user_decks")
        .select("id, name, category, tag, level, description, cover_gradient")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .range(from, from + PAGE_SIZE - 1);

      if (error) {
        console.warn("user_decks not ready or failed:", error.message);
        return { decks: [], cards: [], available: false, error: error.message };
      }
      const rows = (data || []) as RemoteUserDeck[];
      allDecks.push(...rows);
      if (rows.length < PAGE_SIZE) break;
    }

    // Tải phân trang toàn bộ user_cards (không bị cắt ở mốc 1000 thẻ mặc định của PostgREST)
    const allCards: RemoteUserCard[] = [];
    for (let from = 0; ; from += PAGE_SIZE) {
      let rows: RemoteUserCard[] = [];
      let queryError: { message: string } | null = null;

      if (supportsCustomFieldsColumn) {
        const res = await supabase
          .from("user_cards")
          .select(
            "id, deck_id, word, phonetic_ipa, meaning, part_of_speech, cefr_level, example_en, example_vi, image_url, custom_fields"
          )
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .range(from, from + PAGE_SIZE - 1);

        if (res.error && isMissingCustomFieldsColumnError(res.error.message)) {
          supportsCustomFieldsColumn = false;
        } else {
          rows = (res.data || []) as RemoteUserCard[];
          queryError = res.error;
        }
      }

      if (!supportsCustomFieldsColumn) {
        const res = await supabase
          .from("user_cards")
          .select(
            "id, deck_id, word, phonetic_ipa, meaning, part_of_speech, cefr_level, example_en, example_vi, image_url"
          )
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .range(from, from + PAGE_SIZE - 1);
        rows = (res.data || []) as RemoteUserCard[];
        queryError = res.error;
      }

      if (queryError) {
        console.warn("user_cards not ready or failed:", queryError.message);
        return { decks: [], cards: [], available: false, error: queryError.message };
      }
      allCards.push(...rows);
      if (rows.length < PAGE_SIZE) break;
    }

    return {
      decks: allDecks,
      cards: allCards,
      available: true,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch user decks/cards";
    console.warn("Failed to fetch user decks/cards:", err);
    return { decks: [], cards: [], available: false, error: message };
  }
}

function toRemoteDeckRow(userId: string, deck: DeckItem) {
  return {
    id: deck.id,
    user_id: userId,
    name: (deck.name || "").trim() || "Untitled Deck",
    category: deck.category === "roadmap" ? "roadmap" : "personal",
    tag: (deck.tag || "").trim() || "Personal",
    level: (deck.level || "").trim() || "Custom",
    description: deck.description || "",
    cover_gradient: deck.coverGradient || "from-teal-600 via-emerald-600 to-cyan-600",
    updated_at: new Date().toISOString(),
  };
}

export async function upsertUserDeck(userId: string, deck: DeckItem): Promise<SyncResult> {
  if (!userId || !deck.id) return { ok: false, error: "Missing userId or deck.id" };
  try {
    const supabase = createClient();
    const { error } = await supabase
      .from("user_decks")
      .upsert(toRemoteDeckRow(userId, deck), { onConflict: "user_id,id" });
    if (error) {
      console.warn("Could not upsert user_decks:", error.message);
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to upsert user_decks";
    console.warn("Failed to upsert user_decks:", err);
    return { ok: false, error: message };
  }
}

export async function upsertUserDecksBatch(
  userId: string,
  decks: DeckItem[]
): Promise<{ ok: boolean; syncedDeckIds: string[]; failedDeckIds: string[]; error?: string }> {
  if (!userId || decks.length === 0) {
    return { ok: true, syncedDeckIds: [], failedDeckIds: [] };
  }
  const syncedDeckIds: string[] = [];
  const failedDeckIds: string[] = [];
  let lastError: string | undefined;

  try {
    const supabase = createClient();
    for (let i = 0; i < decks.length; i += WRITE_CHUNK_SIZE) {
      const slice = decks.slice(i, i + WRITE_CHUNK_SIZE);
      const rows = slice.map((d) => toRemoteDeckRow(userId, d));
      const { error } = await supabase
        .from("user_decks")
        .upsert(rows, { onConflict: "user_id,id" });
      if (error) {
        console.warn("Could not batch upsert user_decks:", error.message);
        lastError = error.message;
        failedDeckIds.push(...slice.map((d) => d.id));
      } else {
        syncedDeckIds.push(...slice.map((d) => d.id));
      }
    }
  } catch (err) {
    lastError = err instanceof Error ? err.message : "Failed to batch upsert user_decks";
    console.warn("Failed to batch upsert user_decks:", err);
    const syncedSet = new Set(syncedDeckIds);
    for (const d of decks) {
      if (!syncedSet.has(d.id) && !failedDeckIds.includes(d.id)) {
        failedDeckIds.push(d.id);
      }
    }
  }

  return {
    ok: failedDeckIds.length === 0,
    syncedDeckIds,
    failedDeckIds,
    error: lastError,
  };
}

export async function deleteUserDeckRemote(userId: string, deckId: string): Promise<SyncResult> {
  if (!userId || !deckId) return { ok: false, error: "Missing userId or deckId" };
  try {
    const supabase = createClient();
    const cardsDel = await supabase
      .from("user_cards")
      .delete()
      .eq("user_id", userId)
      .eq("deck_id", deckId);
    if (cardsDel.error) {
      console.warn("Could not delete user_cards for deck:", cardsDel.error.message);
      return { ok: false, error: cardsDel.error.message };
    }
    const { error } = await supabase
      .from("user_decks")
      .delete()
      .eq("user_id", userId)
      .eq("id", deckId);
    if (error) {
      console.warn("Could not delete user_decks:", error.message);
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete user_decks";
    console.warn("Failed to delete user_decks:", err);
    return { ok: false, error: message };
  }
}

function toRemoteCardRow(userId: string, card: CardItem, includeCustomFields: boolean) {
  const safeWord = (card.word || "").trim();
  const safeMeaning = (card.meaning || "").trim();
  if (!safeWord || !safeMeaning) return null;

  const base = {
    id: card.id,
    user_id: userId,
    deck_id: card.deckId,
    word: safeWord,
    phonetic_ipa: (card.phoneticIpa || "").trim(),
    meaning: safeMeaning,
    part_of_speech: (card.partOfSpeech || "").trim(),
    cefr_level: card.cefrLevel?.trim() || null,
    example_en: (card.exampleEn || "").trim(),
    example_vi: (card.exampleVi || "").trim(),
    image_url: card.imageUrl?.trim() || null,
    updated_at: new Date().toISOString(),
  };

  if (!includeCustomFields) return base;
  return {
    ...base,
    custom_fields: card.customFields && Object.keys(card.customFields).length > 0
      ? card.customFields
      : {},
  };
}

export async function upsertUserCard(userId: string, card: CardItem): Promise<SyncResult> {
  if (!userId || !card.id) return { ok: false, error: "Missing userId or card.id" };
  const row = toRemoteCardRow(userId, card, supportsCustomFieldsColumn);
  if (!row) return { ok: false, error: "Card word and meaning must not be empty" };

  try {
    const supabase = createClient();
    let { error } = await supabase
      .from("user_cards")
      .upsert(row, { onConflict: "user_id,id" });

    if (error && supportsCustomFieldsColumn && isMissingCustomFieldsColumnError(error.message)) {
      supportsCustomFieldsColumn = false;
      const fallbackRow = toRemoteCardRow(userId, card, false);
      if (fallbackRow) {
        const retry = await supabase
          .from("user_cards")
          .upsert(fallbackRow, { onConflict: "user_id,id" });
        error = retry.error;
      }
    }

    if (error) {
      console.warn("Could not upsert user_cards:", error.message);
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to upsert user_cards";
    console.warn("Failed to upsert user_cards:", err);
    return { ok: false, error: message };
  }
}

export async function upsertUserCardsBatch(
  userId: string,
  cards: CardItem[]
): Promise<BatchCardsSyncResult> {
  if (!userId || cards.length === 0) {
    return { ok: true, syncedCardIds: [], failedCardIds: [] };
  }

  // Lọc các thẻ hợp lệ trước để 1 thẻ lỗi (word/meaning rỗng) không làm hỏng cả batch 200 thẻ
  const validCards: CardItem[] = [];
  const invalidCardIds: string[] = [];
  for (const c of cards) {
    if ((c.word || "").trim() && (c.meaning || "").trim()) {
      validCards.push(c);
    } else if (c.id) {
      invalidCardIds.push(c.id);
    }
  }

  const syncedCardIds: string[] = [];
  const failedCardIds: string[] = [];
  let lastError: string | undefined;

  try {
    const supabase = createClient();
    for (let i = 0; i < validCards.length; i += WRITE_CHUNK_SIZE) {
      const cardSlice = validCards.slice(i, i + WRITE_CHUNK_SIZE);
      const rows = cardSlice
        .map((c) => toRemoteCardRow(userId, c, supportsCustomFieldsColumn))
        .filter((r): r is NonNullable<typeof r> => r !== null);

      let { error } = await supabase
        .from("user_cards")
        .upsert(rows, { onConflict: "user_id,id" });

      if (error && supportsCustomFieldsColumn && isMissingCustomFieldsColumnError(error.message)) {
        supportsCustomFieldsColumn = false;
        const fallbackRows = cardSlice
          .map((c) => toRemoteCardRow(userId, c, false))
          .filter((r): r is NonNullable<typeof r> => r !== null);
        const retry = await supabase
          .from("user_cards")
          .upsert(fallbackRows, { onConflict: "user_id,id" });
        error = retry.error;
      }

      if (error) {
        console.warn("Could not batch upsert user_cards:", error.message);
        lastError = error.message;
        failedCardIds.push(...cardSlice.map((r) => r.id));
      } else {
        syncedCardIds.push(...cardSlice.map((r) => r.id));
      }
    }
  } catch (err) {
    lastError = err instanceof Error ? err.message : "Failed to batch upsert user_cards";
    console.warn("Failed to batch upsert user_cards:", err);
    const syncedSet = new Set(syncedCardIds);
    for (const c of validCards) {
      if (!syncedSet.has(c.id) && !failedCardIds.includes(c.id)) {
        failedCardIds.push(c.id);
      }
    }
  }

  // Các thẻ không hợp lệ (word/meaning rỗng) được coi như bỏ qua chứ không giữ mãi trong pending queue
  return {
    ok: failedCardIds.length === 0,
    syncedCardIds: [...syncedCardIds, ...invalidCardIds],
    failedCardIds,
    error: lastError,
  };
}

export async function deleteUserCardsRemote(
  userId: string,
  cardIds: string[]
): Promise<SyncResult> {
  if (!userId || cardIds.length === 0) return { ok: true };
  try {
    const supabase = createClient();
    for (let i = 0; i < cardIds.length; i += WRITE_CHUNK_SIZE) {
      const slice = cardIds.slice(i, i + WRITE_CHUNK_SIZE);
      const { error } = await supabase
        .from("user_cards")
        .delete()
        .eq("user_id", userId)
        .in("id", slice);
      if (error) {
        console.warn("Could not delete user_cards:", error.message);
        return { ok: false, error: error.message };
      }
    }
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete user_cards";
    console.warn("Failed to delete user_cards:", err);
    return { ok: false, error: message };
  }
}
