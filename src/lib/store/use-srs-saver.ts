import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CardItem } from "./use-game-store";
import { INITIAL_DECKS, DeckItem } from "@/lib/data/roadmaps";
import { soundFX } from "@/lib/audio";
import { getTodayString, SrsScheduleResult } from "@/lib/srs-engine";
import { findMatchingCardIndex } from "@/lib/importer/card-matching";
import {
  RemoteSrsProgressRecord,
  upsertCardSrsProgress,
  resetCardsSrsProgress,
} from "@/lib/supabase/progress-sync";
import {
  RemoteUserDeck,
  RemoteUserCard,
  upsertUserDeck,
  deleteUserDeckRemote,
  upsertUserCard,
  upsertUserCardsBatch,
  deleteUserCardsRemote,
} from "@/lib/supabase/decks-sync";

interface SrsSaverState {
  decks: DeckItem[];
  syncedUserId: string | null;
  savedNotification: { word: string; meaning: string } | null;

  saveWordToSrs: (params: {
    word: string;
    meaning: string;
    phoneticIpa?: string;
    partOfSpeech?: string;
    exampleEn?: string;
    exampleVi?: string;
    imageUrl?: string;
    deckId?: string;
  }) => CardItem;

  updateCardSrs: (cardId: string, schedule: SrsScheduleResult, isCorrect?: boolean) => void;

  hydrateSrsFromRemote: (userId: string, records: RemoteSrsProgressRecord[]) => void;

  hydrateCustomDecksFromRemote: (
    userId: string,
    remoteDecks: RemoteUserDeck[],
    remoteCards: RemoteUserCard[]
  ) => void;

  resetSrsProgressLocal: () => void;

  addCardToDeck: (deckId: string, cardData: Omit<CardItem, "id" | "deckId">) => CardItem;

  updateCardInDeck: (deckId: string, cardId: string, updatedFields: Partial<CardItem>) => void;

  bulkDeleteCardsFromDeck: (deckId: string, cardIds: string[]) => void;

  bulkResetCardsSrs: (deckId: string, cardIds: string[]) => void;

  bulkImportCardsToDeck: (
    deckId: string,
    cards: Array<Omit<CardItem, "id" | "deckId">>,
    duplicateMode: "skip" | "overwrite" | "keep_both"
  ) => { addedCount: number; updatedCount: number; skippedCount: number };

  deleteCardFromDeck: (deckId: string, cardId: string) => void;

  createDeck: (params: {
    name: string;
    tag: string;
    level: string;
    description: string;
  }) => DeckItem;

  deleteDeck: (deckId: string) => boolean;

  clearNotification: () => void;
}

export const useSrsSaver = create<SrsSaverState>()(
  persist(
    (set, get) => ({
      decks: INITIAL_DECKS,
      syncedUserId: null,
      savedNotification: null,

      saveWordToSrs: ({
        word,
        meaning,
        phoneticIpa = "/.../",
        partOfSpeech = "noun",
        exampleEn = "",
        exampleVi = "",
        imageUrl,
        deckId,
      }) => {
        const targetDeckId = deckId || "personal-my-words";
        const newCard: CardItem = {
          id: `srs_saved_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
          deckId: targetDeckId,
          word: word.trim(),
          phoneticIpa: phoneticIpa.trim(),
          meaning: meaning.trim(),
          partOfSpeech: partOfSpeech.trim(),
          exampleEn: exampleEn.trim(),
          exampleVi: exampleVi.trim(),
          imageUrl: imageUrl?.trim() || undefined,
          srsLevel: 0, // Mới lưu vào Level 0
          nextReviewDate: getTodayString(), // Cần học ngay hôm nay
        };

        const updatedDecks = get().decks.map((deck) => {
          if (deck.id === targetDeckId || (targetDeckId === "personal-my-words" && deck.category === "personal")) {
            const exists = deck.cards.some(
              (c) => c.word.toLowerCase() === newCard.word.toLowerCase()
            );
            if (!exists) {
              return { ...deck, cards: [newCard, ...deck.cards] };
            }
          }
          return deck;
        });

        soundFX.playCorrect();

        set({
          decks: updatedDecks,
          savedNotification: { word: newCard.word, meaning: newCard.meaning },
        });

        const uid = get().syncedUserId;
        if (uid) {
          void upsertUserCard(uid, newCard);
        }

        setTimeout(() => {
          set({ savedNotification: null });
        }, 3500);

        return newCard;
      },

      updateCardSrs: (cardId: string, schedule: SrsScheduleResult, isCorrect?: boolean) => {
        const todayStr = getTodayString();
        let matchedDeckId = "personal-my-words";
        set((state) => ({
          decks: state.decks.map((deck) => ({
            ...deck,
            cards: deck.cards.map((c) => {
              if (c.id === cardId) {
                matchedDeckId = deck.id;
                return {
                  ...c,
                  srsLevel: schedule.newLevel,
                  lastReviewedAt: todayStr,
                  nextReviewDate: schedule.nextReviewDate,
                };
              }
              return c;
            }),
          })),
        }));

        const uid = get().syncedUserId;
        if (uid) {
          void upsertCardSrsProgress(uid, {
            cardId,
            deckId: matchedDeckId,
            srsLevel: schedule.newLevel,
            nextReviewDate: schedule.nextReviewDate,
            isCorrect,
          });
        }
      },

      hydrateSrsFromRemote: (userId: string, records: RemoteSrsProgressRecord[]) => {
        const progressMap = new Map<string, RemoteSrsProgressRecord>();
        for (const rec of records) {
          progressMap.set(rec.card_id, rec);
        }

        set((state) => ({
          syncedUserId: userId,
          decks: state.decks.map((deck) => ({
            ...deck,
            cards: deck.cards.map((card) => {
              const remote = progressMap.get(card.id);
              if (remote) {
                return {
                  ...card,
                  srsLevel: remote.srs_level,
                  nextReviewDate: remote.next_review_date,
                  lastReviewedAt: remote.last_reviewed_at
                    ? remote.last_reviewed_at.split("T")[0]
                    : undefined,
                };
              }
              // Reset tiến độ SRS cũ nếu user mới chưa học thẻ này (tránh lẫn tiến độ giữa 2 tài khoản)
              return {
                ...card,
                srsLevel: 0,
                lastReviewedAt: undefined,
                nextReviewDate: "",
              };
            }),
          })),
        }));
      },

      hydrateCustomDecksFromRemote: (
        userId: string,
        remoteDecks: RemoteUserDeck[],
        remoteCards: RemoteUserCard[]
      ) => {
        // Bắt đầu từ bản sao sạch của INITIAL_DECKS để không lẫn bộ từ giữa các tài khoản
        const baseDecks: DeckItem[] = INITIAL_DECKS.map((d) => ({
          ...d,
          cards: d.cards.map((c) => ({ ...c })),
        }));

        const deckMap = new Map<string, DeckItem>();
        for (const d of baseDecks) {
          deckMap.set(d.id, d);
        }

        const customDecks: DeckItem[] = [];
        for (const rd of remoteDecks) {
          const existing = deckMap.get(rd.id);
          if (existing) {
            existing.name = rd.name;
            existing.tag = rd.tag;
            existing.level = rd.level;
            existing.description = rd.description;
            existing.coverGradient = rd.cover_gradient;
          } else {
            const created: DeckItem = {
              id: rd.id,
              name: rd.name,
              category: rd.category === "roadmap" ? "roadmap" : "personal",
              tag: rd.tag,
              level: rd.level,
              description: rd.description,
              coverGradient: rd.cover_gradient,
              cards: [],
            };
            deckMap.set(created.id, created);
            customDecks.push(created);
          }
        }

        for (const rc of remoteCards) {
          const targetDeck = deckMap.get(rc.deck_id) || deckMap.get("personal-my-words");
          if (!targetDeck) continue;
          const cardObj: CardItem = {
            id: rc.id,
            deckId: targetDeck.id,
            word: rc.word,
            phoneticIpa: rc.phonetic_ipa || "",
            meaning: rc.meaning,
            partOfSpeech: rc.part_of_speech || "",
            cefrLevel: rc.cefr_level || undefined,
            exampleEn: rc.example_en || "",
            exampleVi: rc.example_vi || "",
            imageUrl: rc.image_url || undefined,
            srsLevel: 0,
            nextReviewDate: "",
          };
          const existingIdx = targetDeck.cards.findIndex((c) => c.id === cardObj.id);
          if (existingIdx !== -1) {
            targetDeck.cards[existingIdx] = cardObj;
          } else {
            targetDeck.cards.unshift(cardObj);
          }
        }

        set({
          syncedUserId: userId,
          decks: [...customDecks, ...baseDecks],
        });
      },

      resetSrsProgressLocal: () => {
        set({
          syncedUserId: null,
          decks: INITIAL_DECKS.map((d) => ({
            ...d,
            cards: d.cards.map((c) => ({
              ...c,
              srsLevel: 0,
              lastReviewedAt: undefined,
              nextReviewDate: "",
            })),
          })),
        });
      },

      addCardToDeck: (deckId: string, cardData) => {
        const newCard: CardItem = {
          id: `card_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
          deckId,
          ...cardData,
        };

        set((state) => ({
          decks: state.decks.map((d) =>
            d.id === deckId ? { ...d, cards: [newCard, ...d.cards] } : d
          ),
        }));

        soundFX.playCorrect();
        const uid = get().syncedUserId;
        if (uid) {
          void upsertUserCard(uid, newCard);
        }
        return newCard;
      },

      updateCardInDeck: (deckId, cardId, updatedFields) => {
        let updatedCard: CardItem | null = null;
        set((state) => ({
          decks: state.decks.map((d) =>
            d.id === deckId
              ? {
                  ...d,
                  cards: d.cards.map((c) => {
                    if (c.id === cardId) {
                      updatedCard = { ...c, ...updatedFields };
                      return updatedCard;
                    }
                    return c;
                  }),
                }
              : d
          ),
        }));
        soundFX.playCorrect();
        const uid = get().syncedUserId;
        if (uid && updatedCard) {
          void upsertUserCard(uid, updatedCard);
        }
      },

      bulkDeleteCardsFromDeck: (deckId, cardIds) => {
        const idSet = new Set(cardIds);
        set((state) => ({
          decks: state.decks.map((d) =>
            d.id === deckId ? { ...d, cards: d.cards.filter((c) => !idSet.has(c.id)) } : d
          ),
        }));
        soundFX.playWrong();
        const uid = get().syncedUserId;
        if (uid && cardIds.length > 0) {
          void deleteUserCardsRemote(uid, cardIds);
        }
      },

      bulkResetCardsSrs: (deckId, cardIds) => {
        const idSet = new Set(cardIds);
        const todayStr = getTodayString();
        set((state) => ({
          decks: state.decks.map((d) =>
            d.id === deckId
              ? {
                  ...d,
                  cards: d.cards.map((c) =>
                    idSet.has(c.id)
                      ? {
                          ...c,
                          srsLevel: 0,
                          nextReviewDate: todayStr,
                        }
                      : c
                  ),
                }
              : d
          ),
        }));
        soundFX.playCorrect();
        const uid = get().syncedUserId;
        if (uid && cardIds.length > 0) {
          void resetCardsSrsProgress(uid, cardIds);
        }
      },

      bulkImportCardsToDeck: (deckId, newCardsData, duplicateMode) => {
        const todayStr = getTodayString();
        let addedCount = 0;
        let updatedCount = 0;
        let skippedCount = 0;

        set((state) => {
          const targetDeck = state.decks.find((d) => d.id === deckId);
          if (!targetDeck) return state;

          const existingCards: CardItem[] = [...targetDeck.cards];
          const newlyAddedCards: CardItem[] = [];

          const mergeOverwrite = (
            existing: CardItem,
            incoming: Omit<CardItem, "id" | "deckId">
          ): CardItem => {
            const nextWord = incoming.word?.trim();
            const nextMeaning = incoming.meaning?.trim();
            const nextIpa = incoming.phoneticIpa?.trim();
            const nextPos = incoming.partOfSpeech?.trim();
            const nextCefr = incoming.cefrLevel?.trim();
            const nextExampleEn = incoming.exampleEn?.trim();
            const nextExampleVi = incoming.exampleVi?.trim();
            const nextImageUrl = incoming.imageUrl?.trim();

            return {
              ...existing,
              word: nextWord || existing.word,
              meaning: nextMeaning || existing.meaning,
              phoneticIpa: nextIpa || existing.phoneticIpa,
              partOfSpeech: nextPos || existing.partOfSpeech,
              cefrLevel: nextCefr || existing.cefrLevel,
              exampleEn: nextExampleEn || existing.exampleEn,
              exampleVi: nextExampleVi || existing.exampleVi,
              imageUrl: nextImageUrl || existing.imageUrl,
              // Bảo toàn id, deckId và tiến độ học SRS của thẻ cũ
              id: existing.id,
              deckId: existing.deckId,
              srsLevel: existing.srsLevel,
              lastReviewedAt: existing.lastReviewedAt,
              nextReviewDate: existing.nextReviewDate,
            };
          };

          const createCard = (item: Omit<CardItem, "id" | "deckId">): CardItem => ({
            id: `card_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            deckId,
            ...item,
            word: item.word.trim(),
            meaning: item.meaning.trim(),
            phoneticIpa: (item.phoneticIpa || "").trim(),
            partOfSpeech: (item.partOfSpeech || "").trim(),
            exampleEn: (item.exampleEn || "").trim(),
            exampleVi: (item.exampleVi || "").trim(),
            srsLevel: item.srsLevel ?? 0,
            nextReviewDate: item.nextReviewDate || todayStr,
          });

          newCardsData.forEach((item) => {
            const existingIdx = findMatchingCardIndex(existingCards, item);
            const addedIdx =
              existingIdx === -1 ? findMatchingCardIndex(newlyAddedCards, item) : -1;
            const hasMatch = existingIdx !== -1 || addedIdx !== -1;

            if (hasMatch) {
              if (duplicateMode === "skip") {
                skippedCount++;
              } else if (duplicateMode === "overwrite") {
                if (existingIdx !== -1) {
                  existingCards[existingIdx] = mergeOverwrite(existingCards[existingIdx], item);
                  updatedCount++;
                } else if (addedIdx !== -1) {
                  newlyAddedCards[addedIdx] = mergeOverwrite(newlyAddedCards[addedIdx], item);
                  updatedCount++;
                }
              } else {
                // keep_both
                newlyAddedCards.push(createCard(item));
                addedCount++;
              }
            } else {
              newlyAddedCards.push(createCard(item));
              addedCount++;
            }
          });

          const nextCards = [...newlyAddedCards, ...existingCards];

          return {
            decks: state.decks.map((d) => (d.id === deckId ? { ...d, cards: nextCards } : d)),
          };
        });

        soundFX.playCorrect();
        const uid = get().syncedUserId;
        if (uid && (addedCount > 0 || updatedCount > 0)) {
          const updatedDeck = get().decks.find((d) => d.id === deckId);
          if (updatedDeck) {
            void upsertUserCardsBatch(uid, updatedDeck.cards);
          }
        }
        return { addedCount, updatedCount, skippedCount };
      },

      deleteCardFromDeck: (deckId: string, cardId: string) => {
        set((state) => ({
          decks: state.decks.map((d) =>
            d.id === deckId ? { ...d, cards: d.cards.filter((c) => c.id !== cardId) } : d
          ),
        }));
        const uid = get().syncedUserId;
        if (uid) {
          void deleteUserCardsRemote(uid, [cardId]);
        }
      },

      createDeck: ({ name, tag, level, description }) => {
        const newDeck: DeckItem = {
          id: `deck_${Date.now()}`,
          name: name.trim(),
          category: "personal",
          tag: tag.trim() || "Cá nhân",
          level: level.trim() || "Tự chọn",
          description: description.trim() || "Bộ từ vựng do người học tự biên soạn.",
          coverGradient: "from-teal-600 via-emerald-600 to-cyan-600",
          cards: [],
        };

        set((state) => ({
          decks: [newDeck, ...state.decks],
        }));

        soundFX.playCorrect();
        const uid = get().syncedUserId;
        if (uid) {
          void upsertUserDeck(uid, newDeck);
        }
        return newDeck;
      },

      deleteDeck: (deckId: string) => {
        const currentDecks = get().decks;
        const target = currentDecks.find((d) => d.id === deckId);
        // Bảo vệ các bộ từ chuẩn hóa mặc định (category !== 'personal')
        if (!target || target.category !== "personal") return false;

        set((state) => ({
          decks: state.decks.filter((d) => d.id !== deckId),
        }));

        soundFX.playWrong();
        const uid = get().syncedUserId;
        if (uid) {
          void deleteUserDeckRemote(uid, deckId);
        }
        return true;
      },

      clearNotification: () => set({ savedNotification: null }),
    }),
    {
      name: "vocabapp-unified-decks-storage-v2",
      partialize: (state) => ({
        decks: state.decks,
      }),
    }
  )
);
