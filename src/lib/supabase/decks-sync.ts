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
}

/**
 * Tải toàn bộ bộ từ cá nhân và thẻ tự tạo/import của user từ Supabase.
 * Nếu migration 004 chưa được chạy trên Supabase, trả về available: false an toàn.
 */
export async function fetchUserDecksAndCards(userId: string): Promise<{
  decks: RemoteUserDeck[];
  cards: RemoteUserCard[];
  available: boolean;
}> {
  if (!userId) return { decks: [], cards: [], available: false };
  try {
    const supabase = createClient();
    const [decksRes, cardsRes] = await Promise.all([
      supabase
        .from("user_decks")
        .select("id, name, category, tag, level, description, cover_gradient")
        .eq("user_id", userId)
        .order("created_at", { ascending: false }),
      supabase
        .from("user_cards")
        .select("id, deck_id, word, phonetic_ipa, meaning, part_of_speech, cefr_level, example_en, example_vi, image_url")
        .eq("user_id", userId)
        .order("created_at", { ascending: false }),
    ]);

    if (decksRes.error || cardsRes.error) {
      console.warn(
        "user_decks/user_cards not ready or failed:",
        decksRes.error?.message || cardsRes.error?.message
      );
      return { decks: [], cards: [], available: false };
    }

    return {
      decks: (decksRes.data || []) as RemoteUserDeck[],
      cards: (cardsRes.data || []) as RemoteUserCard[],
      available: true,
    };
  } catch (err) {
    console.warn("Failed to fetch user decks/cards:", err);
    return { decks: [], cards: [], available: false };
  }
}

export async function upsertUserDeck(userId: string, deck: DeckItem): Promise<void> {
  if (!userId || !deck.id) return;
  try {
    const supabase = createClient();
    const { error } = await supabase.from("user_decks").upsert(
      {
        id: deck.id,
        user_id: userId,
        name: deck.name,
        category: deck.category,
        tag: deck.tag,
        level: deck.level,
        description: deck.description,
        cover_gradient: deck.coverGradient,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,id" }
    );
    if (error) console.warn("Could not upsert user_decks:", error.message);
  } catch (err) {
    console.warn("Failed to upsert user_decks:", err);
  }
}

export async function deleteUserDeckRemote(userId: string, deckId: string): Promise<void> {
  if (!userId || !deckId) return;
  try {
    const supabase = createClient();
    await supabase.from("user_cards").delete().eq("user_id", userId).eq("deck_id", deckId);
    const { error } = await supabase
      .from("user_decks")
      .delete()
      .eq("user_id", userId)
      .eq("id", deckId);
    if (error) console.warn("Could not delete user_decks:", error.message);
  } catch (err) {
    console.warn("Failed to delete user_decks:", err);
  }
}

function toRemoteCardRow(userId: string, card: CardItem) {
  return {
    id: card.id,
    user_id: userId,
    deck_id: card.deckId,
    word: card.word,
    phonetic_ipa: card.phoneticIpa || "",
    meaning: card.meaning,
    part_of_speech: card.partOfSpeech || "",
    cefr_level: card.cefrLevel || null,
    example_en: card.exampleEn || "",
    example_vi: card.exampleVi || "",
    image_url: card.imageUrl || null,
    updated_at: new Date().toISOString(),
  };
}

export async function upsertUserCard(userId: string, card: CardItem): Promise<void> {
  if (!userId || !card.id) return;
  try {
    const supabase = createClient();
    const { error } = await supabase
      .from("user_cards")
      .upsert(toRemoteCardRow(userId, card), { onConflict: "user_id,id" });
    if (error) console.warn("Could not upsert user_cards:", error.message);
  } catch (err) {
    console.warn("Failed to upsert user_cards:", err);
  }
}

export async function upsertUserCardsBatch(userId: string, cards: CardItem[]): Promise<void> {
  if (!userId || cards.length === 0) return;
  try {
    const supabase = createClient();
    // Chunk theo batch 200 thẻ để an toàn khi import file Excel lớn
    const CHUNK = 200;
    for (let i = 0; i < cards.length; i += CHUNK) {
      const slice = cards.slice(i, i + CHUNK).map((c) => toRemoteCardRow(userId, c));
      const { error } = await supabase
        .from("user_cards")
        .upsert(slice, { onConflict: "user_id,id" });
      if (error) {
        console.warn("Could not batch upsert user_cards:", error.message);
        break;
      }
    }
  } catch (err) {
    console.warn("Failed to batch upsert user_cards:", err);
  }
}

export async function deleteUserCardsRemote(userId: string, cardIds: string[]): Promise<void> {
  if (!userId || cardIds.length === 0) return;
  try {
    const supabase = createClient();
    const { error } = await supabase
      .from("user_cards")
      .delete()
      .eq("user_id", userId)
      .in("id", cardIds);
    if (error) console.warn("Could not delete user_cards:", error.message);
  } catch (err) {
    console.warn("Failed to delete user_cards:", err);
  }
}
