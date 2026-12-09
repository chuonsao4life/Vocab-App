import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CardItem } from "./use-game-store";
import { INITIAL_DECKS, DeckItem } from "@/lib/data/roadmaps";
import { soundFX } from "@/lib/audio";
import { getTodayString, SrsScheduleResult } from "@/lib/srs-engine";
import { findMatchingCardIndex } from "@/lib/importer/card-matching";

interface SrsSaverState {
  decks: DeckItem[];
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

  updateCardSrs: (cardId: string, schedule: SrsScheduleResult) => void;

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

        setTimeout(() => {
          set({ savedNotification: null });
        }, 3500);

        return newCard;
      },

      updateCardSrs: (cardId: string, schedule: SrsScheduleResult) => {
        const todayStr = getTodayString();
        set((state) => ({
          decks: state.decks.map((deck) => ({
            ...deck,
            cards: deck.cards.map((c) =>
              c.id === cardId
                ? {
                    ...c,
                    srsLevel: schedule.newLevel,
                    lastReviewedAt: todayStr,
                    nextReviewDate: schedule.nextReviewDate,
                  }
                : c
            ),
          })),
        }));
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
        return newCard;
      },

      updateCardInDeck: (deckId, cardId, updatedFields) => {
        set((state) => ({
          decks: state.decks.map((d) =>
            d.id === deckId
              ? {
                  ...d,
                  cards: d.cards.map((c) => (c.id === cardId ? { ...c, ...updatedFields } : c)),
                }
              : d
          ),
        }));
        soundFX.playCorrect();
      },

      bulkDeleteCardsFromDeck: (deckId, cardIds) => {
        const idSet = new Set(cardIds);
        set((state) => ({
          decks: state.decks.map((d) =>
            d.id === deckId ? { ...d, cards: d.cards.filter((c) => !idSet.has(c.id)) } : d
          ),
        }));
        soundFX.playWrong();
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
        return { addedCount, updatedCount, skippedCount };
      },

      deleteCardFromDeck: (deckId: string, cardId: string) => {
        set((state) => ({
          decks: state.decks.map((d) =>
            d.id === deckId ? { ...d, cards: d.cards.filter((c) => c.id !== cardId) } : d
          ),
        }));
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
        return true;
      },

      clearNotification: () => set({ savedNotification: null }),
    }),
    {
      name: "vocabapp-unified-decks-storage-v2",
    }
  )
);
