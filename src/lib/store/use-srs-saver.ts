import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CardItem } from "./use-game-store";
import { INITIAL_DECKS, DeckItem } from "@/lib/data/roadmaps";
import { soundFX } from "@/lib/audio";
import { getTodayString, SrsScheduleResult } from "@/lib/srs-engine";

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

          const existingCardsMap = new Map<string, CardItem>();
          targetDeck.cards.forEach((c) => {
            const key = `${c.word.trim().toLowerCase()}|${(c.partOfSpeech || "").trim().toLowerCase()}`;
            existingCardsMap.set(key, c);
          });

          const nextCards: CardItem[] = [...targetDeck.cards];

          newCardsData.forEach((item) => {
            const key = `${item.word.trim().toLowerCase()}|${(item.partOfSpeech || "").trim().toLowerCase()}`;
            const existing = existingCardsMap.get(key);

            if (existing) {
              if (duplicateMode === "skip") {
                skippedCount++;
              } else if (duplicateMode === "overwrite") {
                const idx = nextCards.findIndex((c) => c.id === existing.id);
                if (idx !== -1) {
                  nextCards[idx] = {
                    ...existing,
                    ...item,
                    phoneticIpa: item.phoneticIpa || existing.phoneticIpa,
                    meaning: item.meaning || existing.meaning,
                  };
                  updatedCount++;
                }
              } else {
                // keep_both
                const cardToAdd: CardItem = {
                  id: `card_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
                  deckId,
                  ...item,
                  srsLevel: item.srsLevel ?? 0,
                  nextReviewDate: item.nextReviewDate || todayStr,
                };
                nextCards.unshift(cardToAdd);
                addedCount++;
              }
            } else {
              const cardToAdd: CardItem = {
                id: `card_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
                deckId,
                ...item,
                srsLevel: item.srsLevel ?? 0,
                nextReviewDate: item.nextReviewDate || todayStr,
              };
              nextCards.unshift(cardToAdd);
              existingCardsMap.set(key, cardToAdd);
              addedCount++;
            }
          });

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
