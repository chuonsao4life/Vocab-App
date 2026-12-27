import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CardItem } from "./use-game-store";
import { INITIAL_DECKS, DeckItem } from "@/lib/data/roadmaps";
import { soundFX } from "@/lib/audio";
import { getTodayString, SrsScheduleResult } from "@/lib/srs-engine";
import { findMatchingCardIndex } from "@/lib/importer/card-matching";
import { cleanCustomFieldsRecord } from "@/lib/importer/bulk-import-config";
import {
  RemoteSrsProgressRecord,
  upsertCardSrsProgress,
  resetCardsSrsProgress,
} from "@/lib/supabase/progress-sync";
import {
  RemoteUserDeck,
  RemoteUserCard,
  upsertUserDeck,
  upsertUserDecksBatch,
  deleteUserDeckRemote,
  upsertUserCard,
  upsertUserCardsBatch,
  deleteUserCardsRemote,
} from "@/lib/supabase/decks-sync";

export interface PendingSyncQueue {
  upsertDeckIds: string[];
  deleteDeckIds: string[];
  upsertCardIds: string[];
  deleteCardIds: string[];
}

export type DeckSyncStatus = "idle" | "syncing" | "synced" | "error";

export interface DeckFolder {
  id: string;
  name: string;
  createdAt: string;
}

/**
 * Trả về danh sách các bộ từ đang nằm trong khu vực ôn tập của người dùng:
 * gồm toàn bộ bộ từ cá nhân + các bộ từ Thư viện đã được người dùng chủ động thêm vào.
 */
export function getActiveStudyDecks(
  decks: DeckItem[],
  enrolledLibraryDeckIds: string[] = []
): DeckItem[] {
  const enrolledSet = new Set(enrolledLibraryDeckIds);
  return decks.filter((d) => d.category === "personal" || enrolledSet.has(d.id));
}

const EMPTY_PENDING_SYNC: PendingSyncQueue = {
  upsertDeckIds: [],
  deleteDeckIds: [],
  upsertCardIds: [],
  deleteCardIds: [],
};

const INITIAL_DECK_IDS = new Set(INITIAL_DECKS.map((d) => d.id));
const INITIAL_CARD_IDS = new Set(INITIAL_DECKS.flatMap((d) => d.cards.map((c) => c.id)));

function addUnique(list: string[], ids: string[]): string[] {
  if (ids.length === 0) return list;
  const set = new Set(list);
  for (const id of ids) {
    if (id) set.add(id);
  }
  return Array.from(set);
}

function removeIds(list: string[], idsToRemove: string[]): string[] {
  if (list.length === 0 || idsToRemove.length === 0) return list;
  const removeSet = new Set(idsToRemove);
  return list.filter((id) => !removeSet.has(id));
}

function hasPendingItems(q: PendingSyncQueue): boolean {
  return (
    q.upsertDeckIds.length > 0 ||
    q.deleteDeckIds.length > 0 ||
    q.upsertCardIds.length > 0 ||
    q.deleteCardIds.length > 0
  );
}

let isFlushingPending = false;

interface SrsSaverState {
  decks: DeckItem[];
  enrolledLibraryDeckIds: string[];
  folders: DeckFolder[];
  deckFolderMap: Record<string, string>;
  syncedUserId: string | null;
  ownerUserId: string | null;
  pendingSync: PendingSyncQueue;
  syncStatus: DeckSyncStatus;
  syncError: string | null;
  lastSyncedAt: string | null;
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

  flushPendingSync: (userId?: string) => Promise<boolean>;

  setSyncError: (error: string | null) => void;

  resetSrsProgressLocal: () => void;

  detachSyncedSession: () => void;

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

  updateDeck: (
    deckId: string,
    updates: {
      name?: string;
      tag?: string;
      level?: string;
      description?: string;
    }
  ) => boolean;

  deleteDeck: (deckId: string) => boolean;

  enrollLibraryDeck: (deckId: string, folderId?: string | null) => void;
  unenrollLibraryDeck: (deckId: string) => void;

  createFolder: (name: string) => DeckFolder;
  renameFolder: (folderId: string, name: string) => void;
  deleteFolder: (folderId: string) => void;
  assignDeckToFolder: (deckId: string, folderId: string | null) => void;

  clearNotification: () => void;
}

export const useSrsSaver = create<SrsSaverState>()(
  persist(
    (set, get) => ({
      decks: INITIAL_DECKS,
      enrolledLibraryDeckIds: [],
      folders: [],
      deckFolderMap: {},
      syncedUserId: null,
      ownerUserId: null,
      pendingSync: { ...EMPTY_PENDING_SYNC },
      syncStatus: "idle",
      syncError: null,
      lastSyncedAt: null,
      savedNotification: null,

      setSyncError: (error) => {
        set({
          syncStatus: error ? "error" : hasPendingItems(get().pendingSync) ? "idle" : "synced",
          syncError: error,
        });
      },

      flushPendingSync: async (userId?: string) => {
        const uid = userId || get().syncedUserId;
        if (!uid) return false;

        const currentQueue = get().pendingSync;
        if (!hasPendingItems(currentQueue)) {
          set({
            syncStatus: "synced",
            syncError: null,
            lastSyncedAt: new Date().toISOString(),
          });
          return true;
        }

        if (isFlushingPending) return false;
        isFlushingPending = true;
        set({ syncStatus: "syncing", syncError: null });

        let lastError: string | null = null;

        try {
          // 1. Xử lý các deck cần xóa trước
          const deleteDeckIds = [...get().pendingSync.deleteDeckIds];
          for (const deckId of deleteDeckIds) {
            const res = await deleteUserDeckRemote(uid, deckId);
            if (res.ok) {
              set((state) => ({
                pendingSync: {
                  ...state.pendingSync,
                  deleteDeckIds: removeIds(state.pendingSync.deleteDeckIds, [deckId]),
                },
              }));
            } else {
              lastError = res.error || "Không thể xóa bộ từ trên đám mây";
            }
          }

          // 2. Xử lý các thẻ cần xóa
          const deleteCardIds = [...get().pendingSync.deleteCardIds];
          if (deleteCardIds.length > 0) {
            const res = await deleteUserCardsRemote(uid, deleteCardIds);
            if (res.ok) {
              set((state) => ({
                pendingSync: {
                  ...state.pendingSync,
                  deleteCardIds: removeIds(state.pendingSync.deleteCardIds, deleteCardIds),
                },
              }));
            } else {
              lastError = res.error || "Không thể xóa thẻ trên đám mây";
            }
          }

          // 3. Đẩy các deck cần tạo/cập nhật
          const upsertDeckIds = [...get().pendingSync.upsertDeckIds];
          if (upsertDeckIds.length > 0) {
            const deckLookup = new Map(get().decks.map((d) => [d.id, d]));
            const decksToPush: DeckItem[] = [];
            const missingDeckIds: string[] = [];

            for (const id of upsertDeckIds) {
              const found = deckLookup.get(id);
              if (found) decksToPush.push(found);
              else missingDeckIds.push(id);
            }

            if (missingDeckIds.length > 0) {
              set((state) => ({
                pendingSync: {
                  ...state.pendingSync,
                  upsertDeckIds: removeIds(state.pendingSync.upsertDeckIds, missingDeckIds),
                },
              }));
            }

            if (decksToPush.length > 0) {
              const res = await upsertUserDecksBatch(uid, decksToPush);
              if (res.syncedDeckIds.length > 0) {
                set((state) => ({
                  pendingSync: {
                    ...state.pendingSync,
                    upsertDeckIds: removeIds(state.pendingSync.upsertDeckIds, res.syncedDeckIds),
                  },
                }));
              }
              if (!res.ok) {
                lastError = res.error || "Không thể đồng bộ bộ từ lên đám mây";
              }
            }
          }

          // 4. Đẩy các thẻ cần tạo/cập nhật
          const upsertCardIds = [...get().pendingSync.upsertCardIds];
          if (upsertCardIds.length > 0) {
            const cardLookup = new Map<string, CardItem>();
            for (const d of get().decks) {
              for (const c of d.cards) {
                cardLookup.set(c.id, c);
              }
            }

            const cardsToPush: CardItem[] = [];
            const missingCardIds: string[] = [];
            for (const id of upsertCardIds) {
              const found = cardLookup.get(id);
              if (found) cardsToPush.push(found);
              else missingCardIds.push(id);
            }

            if (missingCardIds.length > 0) {
              set((state) => ({
                pendingSync: {
                  ...state.pendingSync,
                  upsertCardIds: removeIds(state.pendingSync.upsertCardIds, missingCardIds),
                },
              }));
            }

            if (cardsToPush.length > 0) {
              const res = await upsertUserCardsBatch(uid, cardsToPush);
              if (res.syncedCardIds.length > 0) {
                set((state) => ({
                  pendingSync: {
                    ...state.pendingSync,
                    upsertCardIds: removeIds(state.pendingSync.upsertCardIds, res.syncedCardIds),
                  },
                }));
              }
              if (!res.ok) {
                lastError = res.error || "Không thể đồng bộ thẻ từ vựng lên đám mây";
              }
            }
          }

          const remaining = hasPendingItems(get().pendingSync);
          if (!remaining && !lastError) {
            set({
              syncStatus: "synced",
              syncError: null,
              lastSyncedAt: new Date().toISOString(),
            });
            return true;
          } else {
            set({
              syncStatus: "error",
              syncError: lastError || "Một số thay đổi chưa thể đồng bộ lên đám mây",
            });
            return false;
          }
        } finally {
          isFlushingPending = false;
        }
      },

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

        let actuallyAdded = false;
        let resolvedDeckId = targetDeckId;

        const updatedDecks = get().decks.map((deck) => {
          if (
            !actuallyAdded &&
            (deck.id === targetDeckId ||
              (targetDeckId === "personal-my-words" && deck.category === "personal"))
          ) {
            const exists = deck.cards.some(
              (c) => c.word.toLowerCase() === newCard.word.toLowerCase()
            );
            if (!exists) {
              actuallyAdded = true;
              resolvedDeckId = deck.id;
              return { ...deck, cards: [{ ...newCard, deckId: deck.id }, ...deck.cards] };
            }
          }
          return deck;
        });

        const persistedCard: CardItem = { ...newCard, deckId: resolvedDeckId };
        soundFX.playCorrect();

        set((state) => ({
          decks: updatedDecks,
          savedNotification: { word: persistedCard.word, meaning: persistedCard.meaning },
          pendingSync: actuallyAdded
            ? {
                ...state.pendingSync,
                upsertCardIds: addUnique(state.pendingSync.upsertCardIds, [persistedCard.id]),
                deleteCardIds: removeIds(state.pendingSync.deleteCardIds, [persistedCard.id]),
              }
            : state.pendingSync,
        }));

        if (actuallyAdded) {
          const uid = get().syncedUserId;
          if (uid) {
            set({ syncStatus: "syncing" });
            void upsertUserCard(uid, persistedCard).then((res) => {
              if (res.ok) {
                set((state) => {
                  const nextQueue = {
                    ...state.pendingSync,
                    upsertCardIds: removeIds(state.pendingSync.upsertCardIds, [persistedCard.id]),
                  };
                  return {
                    pendingSync: nextQueue,
                    syncStatus: hasPendingItems(nextQueue) ? state.syncStatus : "synced",
                    syncError: hasPendingItems(nextQueue) ? state.syncError : null,
                    lastSyncedAt: new Date().toISOString(),
                  };
                });
              } else {
                set({
                  syncStatus: "error",
                  syncError: res.error || "Chưa thể lưu thẻ lên đám mây",
                });
              }
            });
          } else {
            set({ syncStatus: "error", syncError: "Chưa kết nối tài khoản — dữ liệu đang chờ đồng bộ" });
          }
        }

        setTimeout(() => {
          set({ savedNotification: null });
        }, 3500);

        return persistedCard;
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
          ownerUserId: userId,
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
        const prevState = get();
        // Chỉ merge dữ liệu local nếu local thuộc về cùng user (hoặc chưa gán owner).
        // Nếu thuộc user khác, bỏ qua local để chống lẫn dữ liệu giữa 2 tài khoản.
        const canMergeLocal =
          prevState.ownerUserId === userId || prevState.ownerUserId === null;

        const pendingDeleteDeckSet = new Set(
          canMergeLocal ? prevState.pendingSync.deleteDeckIds : []
        );
        const pendingDeleteCardSet = new Set(
          canMergeLocal ? prevState.pendingSync.deleteCardIds : []
        );
        const pendingUpsertCardSet = new Set(
          canMergeLocal ? prevState.pendingSync.upsertCardIds : []
        );

        // Bắt đầu từ bản sao sạch của INITIAL_DECKS
        const baseDecks: DeckItem[] = INITIAL_DECKS.map((d) => ({
          ...d,
          cards: d.cards
            .filter((c) => !pendingDeleteCardSet.has(c.id))
            .map((c) => ({ ...c })),
        }));

        const deckMap = new Map<string, DeckItem>();
        for (const d of baseDecks) {
          deckMap.set(d.id, d);
        }

        const customDecks: DeckItem[] = [];
        const remoteDeckIds = new Set<string>();
        const remoteCardIds = new Set<string>();

        for (const rd of remoteDecks) {
          if (pendingDeleteDeckSet.has(rd.id)) continue;
          remoteDeckIds.add(rd.id);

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

        // Map local card customFields by ID so local custom columns aren't lost if remote DB lacks custom_fields column
        const localCustomFieldsByCardId = new Map<string, Record<string, string>>();
        if (canMergeLocal) {
          for (const d of prevState.decks) {
            for (const c of d.cards) {
              const cleaned = cleanCustomFieldsRecord(c.customFields);
              if (cleaned) localCustomFieldsByCardId.set(c.id, cleaned);
            }
          }
        }

        for (const rc of remoteCards) {
          if (pendingDeleteCardSet.has(rc.id) || pendingDeleteDeckSet.has(rc.deck_id)) {
            continue;
          }
          remoteCardIds.add(rc.id);

          const targetDeck = deckMap.get(rc.deck_id) || deckMap.get("personal-my-words");
          if (!targetDeck) continue;

          const remoteCustomFields =
            rc.custom_fields !== undefined
              ? cleanCustomFieldsRecord(rc.custom_fields)
              : localCustomFieldsByCardId.get(rc.id);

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
            ...(remoteCustomFields ? { customFields: remoteCustomFields } : {}),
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

        // MERGE 2 CHIỀU: Bảo toàn các custom deck & thẻ tự tạo ở local chưa kịp đồng bộ lên Supabase
        const extraUpsertDeckIds: string[] = [];
        const extraUpsertCardIds: string[] = [];

        if (canMergeLocal) {
          for (const localDeck of prevState.decks) {
            if (pendingDeleteDeckSet.has(localDeck.id)) continue;

            const isCustomDeck = !INITIAL_DECK_IDS.has(localDeck.id);
            if (isCustomDeck && !remoteDeckIds.has(localDeck.id)) {
              const clonedDeck: DeckItem = {
                ...localDeck,
                cards: [],
              };
              deckMap.set(clonedDeck.id, clonedDeck);
              customDecks.unshift(clonedDeck);
              extraUpsertDeckIds.push(clonedDeck.id);
            }

            const targetDeck = deckMap.get(localDeck.id);
            if (!targetDeck) continue;

            for (const localCard of localDeck.cards) {
              if (pendingDeleteCardSet.has(localCard.id)) continue;

              const isLocalOnlyCard =
                !remoteCardIds.has(localCard.id) && !INITIAL_CARD_IDS.has(localCard.id);
              const isDirtyLocalCard = pendingUpsertCardSet.has(localCard.id);

              if (isLocalOnlyCard || isDirtyLocalCard) {
                const mergedCard: CardItem = {
                  ...localCard,
                  deckId: targetDeck.id,
                };
                const idx = targetDeck.cards.findIndex((c) => c.id === mergedCard.id);
                if (idx !== -1) {
                  targetDeck.cards[idx] = mergedCard;
                } else {
                  targetDeck.cards.unshift(mergedCard);
                }
                extraUpsertCardIds.push(mergedCard.id);
              }
            }
          }
        }

        const nextPendingSync: PendingSyncQueue = canMergeLocal
          ? {
              upsertDeckIds: addUnique(prevState.pendingSync.upsertDeckIds, extraUpsertDeckIds),
              deleteDeckIds: [...prevState.pendingSync.deleteDeckIds],
              upsertCardIds: addUnique(prevState.pendingSync.upsertCardIds, extraUpsertCardIds),
              deleteCardIds: [...prevState.pendingSync.deleteCardIds],
            }
          : { ...EMPTY_PENDING_SYNC };

        const needsFlush = hasPendingItems(nextPendingSync);

        set({
          syncedUserId: userId,
          ownerUserId: userId,
          decks: [...customDecks, ...baseDecks],
          pendingSync: nextPendingSync,
          syncStatus: needsFlush ? "syncing" : "synced",
          syncError: null,
          lastSyncedAt: needsFlush ? prevState.lastSyncedAt : new Date().toISOString(),
        });

        if (needsFlush) {
          void get().flushPendingSync(userId);
        }
      },

      resetSrsProgressLocal: () => {
        set({
          syncedUserId: null,
          ownerUserId: null,
          pendingSync: { ...EMPTY_PENDING_SYNC },
          syncStatus: "idle",
          syncError: null,
          lastSyncedAt: null,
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

      detachSyncedSession: () => {
        set({ syncedUserId: null });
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
          pendingSync: {
            ...state.pendingSync,
            upsertCardIds: addUnique(state.pendingSync.upsertCardIds, [newCard.id]),
            deleteCardIds: removeIds(state.pendingSync.deleteCardIds, [newCard.id]),
          },
        }));

        soundFX.playCorrect();
        const uid = get().syncedUserId;
        if (uid) {
          set({ syncStatus: "syncing" });
          void upsertUserCard(uid, newCard).then((res) => {
            if (res.ok) {
              set((state) => {
                const nextQueue = {
                  ...state.pendingSync,
                  upsertCardIds: removeIds(state.pendingSync.upsertCardIds, [newCard.id]),
                };
                return {
                  pendingSync: nextQueue,
                  syncStatus: hasPendingItems(nextQueue) ? state.syncStatus : "synced",
                  syncError: hasPendingItems(nextQueue) ? state.syncError : null,
                  lastSyncedAt: new Date().toISOString(),
                };
              });
            } else {
              set({
                syncStatus: "error",
                syncError: res.error || "Chưa thể lưu thẻ lên đám mây",
              });
            }
          });
        } else {
          set({ syncStatus: "error", syncError: "Chưa kết nối tài khoản — dữ liệu đang chờ đồng bộ" });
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
          pendingSync: {
            ...state.pendingSync,
            upsertCardIds: addUnique(state.pendingSync.upsertCardIds, [cardId]),
            deleteCardIds: removeIds(state.pendingSync.deleteCardIds, [cardId]),
          },
        }));
        soundFX.playCorrect();
        const uid = get().syncedUserId;
        if (uid && updatedCard) {
          const cardToSync = updatedCard;
          set({ syncStatus: "syncing" });
          void upsertUserCard(uid, cardToSync).then((res) => {
            if (res.ok) {
              set((state) => {
                const nextQueue = {
                  ...state.pendingSync,
                  upsertCardIds: removeIds(state.pendingSync.upsertCardIds, [cardId]),
                };
                return {
                  pendingSync: nextQueue,
                  syncStatus: hasPendingItems(nextQueue) ? state.syncStatus : "synced",
                  syncError: hasPendingItems(nextQueue) ? state.syncError : null,
                  lastSyncedAt: new Date().toISOString(),
                };
              });
            } else {
              set({
                syncStatus: "error",
                syncError: res.error || "Chưa thể cập nhật thẻ lên đám mây",
              });
            }
          });
        } else if (!uid) {
          set({ syncStatus: "error", syncError: "Chưa kết nối tài khoản — dữ liệu đang chờ đồng bộ" });
        }
      },

      bulkDeleteCardsFromDeck: (deckId, cardIds) => {
        if (cardIds.length === 0) return;
        const idSet = new Set(cardIds);
        set((state) => ({
          decks: state.decks.map((d) =>
            d.id === deckId ? { ...d, cards: d.cards.filter((c) => !idSet.has(c.id)) } : d
          ),
          pendingSync: {
            ...state.pendingSync,
            upsertCardIds: removeIds(state.pendingSync.upsertCardIds, cardIds),
            deleteCardIds: addUnique(state.pendingSync.deleteCardIds, cardIds),
          },
        }));
        soundFX.playWrong();
        const uid = get().syncedUserId;
        if (uid) {
          set({ syncStatus: "syncing" });
          void deleteUserCardsRemote(uid, cardIds).then((res) => {
            if (res.ok) {
              set((state) => {
                const nextQueue = {
                  ...state.pendingSync,
                  deleteCardIds: removeIds(state.pendingSync.deleteCardIds, cardIds),
                };
                return {
                  pendingSync: nextQueue,
                  syncStatus: hasPendingItems(nextQueue) ? state.syncStatus : "synced",
                  syncError: hasPendingItems(nextQueue) ? state.syncError : null,
                  lastSyncedAt: new Date().toISOString(),
                };
              });
            } else {
              set({
                syncStatus: "error",
                syncError: res.error || "Chưa thể xóa thẻ trên đám mây",
              });
            }
          });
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
        const affectedCardsMap = new Map<string, CardItem>();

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
            const incomingCustomFields = cleanCustomFieldsRecord(incoming.customFields);
            const mergedCustomFields =
              existing.customFields || incomingCustomFields
                ? cleanCustomFieldsRecord({
                    ...(existing.customFields || {}),
                    ...(incomingCustomFields || {}),
                  })
                : undefined;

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
              customFields: mergedCustomFields,
              // Bảo toàn id, deckId và tiến độ học SRS của thẻ cũ
              id: existing.id,
              deckId: existing.deckId,
              srsLevel: existing.srsLevel,
              lastReviewedAt: existing.lastReviewedAt,
              nextReviewDate: existing.nextReviewDate,
            };
          };

          const createCard = (item: Omit<CardItem, "id" | "deckId">): CardItem => {
            const cleanedCustom = cleanCustomFieldsRecord(item.customFields);
            return {
              id: `card_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
              deckId,
              ...item,
              word: item.word.trim(),
              meaning: item.meaning.trim(),
              phoneticIpa: (item.phoneticIpa || "").trim(),
              partOfSpeech: (item.partOfSpeech || "").trim(),
              exampleEn: (item.exampleEn || "").trim(),
              exampleVi: (item.exampleVi || "").trim(),
              ...(cleanedCustom ? { customFields: cleanedCustom } : { customFields: undefined }),
              srsLevel: item.srsLevel ?? 0,
              nextReviewDate: item.nextReviewDate || todayStr,
            };
          };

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
                  const updated = mergeOverwrite(existingCards[existingIdx], item);
                  existingCards[existingIdx] = updated;
                  affectedCardsMap.set(updated.id, updated);
                  updatedCount++;
                } else if (addedIdx !== -1) {
                  const updated = mergeOverwrite(newlyAddedCards[addedIdx], item);
                  newlyAddedCards[addedIdx] = updated;
                  affectedCardsMap.set(updated.id, updated);
                  updatedCount++;
                }
              } else {
                // keep_both
                const created = createCard(item);
                newlyAddedCards.push(created);
                affectedCardsMap.set(created.id, created);
                addedCount++;
              }
            } else {
              const created = createCard(item);
              newlyAddedCards.push(created);
              affectedCardsMap.set(created.id, created);
              addedCount++;
            }
          });

          const nextCards = [...newlyAddedCards, ...existingCards];
          const affectedIds = Array.from(affectedCardsMap.keys());

          return {
            decks: state.decks.map((d) => (d.id === deckId ? { ...d, cards: nextCards } : d)),
            pendingSync: {
              ...state.pendingSync,
              upsertCardIds: addUnique(state.pendingSync.upsertCardIds, affectedIds),
              deleteCardIds: removeIds(state.pendingSync.deleteCardIds, affectedIds),
            },
          };
        });

        soundFX.playCorrect();
        const affectedCards = Array.from(affectedCardsMap.values());
        if (affectedCards.length > 0) {
          const uid = get().syncedUserId;
          if (uid) {
            set({ syncStatus: "syncing" });
            void upsertUserCardsBatch(uid, affectedCards).then((res) => {
              set((state) => {
                const nextQueue = {
                  ...state.pendingSync,
                  upsertCardIds: removeIds(state.pendingSync.upsertCardIds, res.syncedCardIds),
                };
                return {
                  pendingSync: nextQueue,
                  syncStatus: !res.ok
                    ? "error"
                    : hasPendingItems(nextQueue)
                    ? state.syncStatus
                    : "synced",
                  syncError: !res.ok
                    ? res.error || "Một số thẻ import chưa thể đồng bộ lên đám mây"
                    : hasPendingItems(nextQueue)
                    ? state.syncError
                    : null,
                  lastSyncedAt: res.ok ? new Date().toISOString() : state.lastSyncedAt,
                };
              });
            });
          } else {
            set({
              syncStatus: "error",
              syncError: "Chưa kết nối tài khoản — dữ liệu import đang chờ đồng bộ",
            });
          }
        }
        return { addedCount, updatedCount, skippedCount };
      },

      deleteCardFromDeck: (deckId: string, cardId: string) => {
        set((state) => ({
          decks: state.decks.map((d) =>
            d.id === deckId ? { ...d, cards: d.cards.filter((c) => c.id !== cardId) } : d
          ),
          pendingSync: {
            ...state.pendingSync,
            upsertCardIds: removeIds(state.pendingSync.upsertCardIds, [cardId]),
            deleteCardIds: addUnique(state.pendingSync.deleteCardIds, [cardId]),
          },
        }));
        const uid = get().syncedUserId;
        if (uid) {
          set({ syncStatus: "syncing" });
          void deleteUserCardsRemote(uid, [cardId]).then((res) => {
            if (res.ok) {
              set((state) => {
                const nextQueue = {
                  ...state.pendingSync,
                  deleteCardIds: removeIds(state.pendingSync.deleteCardIds, [cardId]),
                };
                return {
                  pendingSync: nextQueue,
                  syncStatus: hasPendingItems(nextQueue) ? state.syncStatus : "synced",
                  syncError: hasPendingItems(nextQueue) ? state.syncError : null,
                  lastSyncedAt: new Date().toISOString(),
                };
              });
            } else {
              set({
                syncStatus: "error",
                syncError: res.error || "Chưa thể xóa thẻ trên đám mây",
              });
            }
          });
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
          pendingSync: {
            ...state.pendingSync,
            upsertDeckIds: addUnique(state.pendingSync.upsertDeckIds, [newDeck.id]),
            deleteDeckIds: removeIds(state.pendingSync.deleteDeckIds, [newDeck.id]),
          },
        }));

        soundFX.playCorrect();
        const uid = get().syncedUserId;
        if (uid) {
          set({ syncStatus: "syncing" });
          void upsertUserDeck(uid, newDeck).then((res) => {
            if (res.ok) {
              set((state) => {
                const nextQueue = {
                  ...state.pendingSync,
                  upsertDeckIds: removeIds(state.pendingSync.upsertDeckIds, [newDeck.id]),
                };
                return {
                  pendingSync: nextQueue,
                  syncStatus: hasPendingItems(nextQueue) ? state.syncStatus : "synced",
                  syncError: hasPendingItems(nextQueue) ? state.syncError : null,
                  lastSyncedAt: new Date().toISOString(),
                };
              });
            } else {
              set({
                syncStatus: "error",
                syncError: res.error || "Chưa thể lưu bộ từ lên đám mây",
              });
            }
          });
        } else {
          set({
            syncStatus: "error",
            syncError: "Chưa kết nối tài khoản — bộ từ mới đang chờ đồng bộ",
          });
        }
        return newDeck;
      },

      updateDeck: (deckId, updates) => {
        const currentDecks = get().decks;
        const target = currentDecks.find((d) => d.id === deckId);
        if (!target || target.category !== "personal") return false;

        const updatedDeck: DeckItem = {
          ...target,
          name: updates.name !== undefined ? updates.name.trim() || target.name : target.name,
          tag: updates.tag !== undefined ? updates.tag.trim() || target.tag : target.tag,
          level: updates.level !== undefined ? updates.level.trim() || target.level : target.level,
          description:
            updates.description !== undefined
              ? updates.description.trim()
              : target.description,
        };

        set((state) => ({
          decks: state.decks.map((d) => (d.id === deckId ? updatedDeck : d)),
          pendingSync: {
            ...state.pendingSync,
            upsertDeckIds: addUnique(state.pendingSync.upsertDeckIds, [deckId]),
          },
        }));

        const uid = get().syncedUserId;
        if (uid) {
          set({ syncStatus: "syncing" });
          void upsertUserDeck(uid, updatedDeck).then((res) => {
            if (res.ok) {
              set((state) => {
                const nextQueue = {
                  ...state.pendingSync,
                  upsertDeckIds: removeIds(state.pendingSync.upsertDeckIds, [deckId]),
                };
                return {
                  pendingSync: nextQueue,
                  syncStatus: hasPendingItems(nextQueue) ? state.syncStatus : "synced",
                  syncError: hasPendingItems(nextQueue) ? state.syncError : null,
                  lastSyncedAt: new Date().toISOString(),
                };
              });
            } else {
              set({
                syncStatus: "error",
                syncError: res.error || "Chưa thể cập nhật bộ từ trên đám mây",
              });
            }
          });
        }
        return true;
      },

      deleteDeck: (deckId: string) => {
        const currentDecks = get().decks;
        const target = currentDecks.find((d) => d.id === deckId);
        // Bảo vệ các bộ từ chuẩn hóa mặc định (category !== 'personal')
        if (!target || target.category !== "personal") return false;

        const targetCardIds = target.cards.map((c) => c.id);

        set((state) => {
          const nextFolderMap = { ...state.deckFolderMap };
          delete nextFolderMap[deckId];
          return {
            decks: state.decks.filter((d) => d.id !== deckId),
            deckFolderMap: nextFolderMap,
            pendingSync: {
              ...state.pendingSync,
              upsertDeckIds: removeIds(state.pendingSync.upsertDeckIds, [deckId]),
              upsertCardIds: removeIds(state.pendingSync.upsertCardIds, targetCardIds),
              deleteDeckIds: addUnique(state.pendingSync.deleteDeckIds, [deckId]),
            },
          };
        });

        soundFX.playWrong();
        const uid = get().syncedUserId;
        if (uid) {
          set({ syncStatus: "syncing" });
          void deleteUserDeckRemote(uid, deckId).then((res) => {
            if (res.ok) {
              set((state) => {
                const nextQueue = {
                  ...state.pendingSync,
                  deleteDeckIds: removeIds(state.pendingSync.deleteDeckIds, [deckId]),
                };
                return {
                  pendingSync: nextQueue,
                  syncStatus: hasPendingItems(nextQueue) ? state.syncStatus : "synced",
                  syncError: hasPendingItems(nextQueue) ? state.syncError : null,
                  lastSyncedAt: new Date().toISOString(),
                };
              });
            } else {
              set({
                syncStatus: "error",
                syncError: res.error || "Chưa thể xóa bộ từ trên đám mây",
              });
            }
          });
        }
        return true;
      },

      enrollLibraryDeck: (deckId, folderId) => {
        set((state) => {
          const nextEnrolled = addUnique(state.enrolledLibraryDeckIds || [], [deckId]);
          const nextFolderMap = { ...(state.deckFolderMap || {}) };
          if (folderId) {
            nextFolderMap[deckId] = folderId;
          }
          return {
            enrolledLibraryDeckIds: nextEnrolled,
            deckFolderMap: nextFolderMap,
          };
        });
        soundFX.playCorrect();
      },

      unenrollLibraryDeck: (deckId) => {
        set((state) => {
          const nextFolderMap = { ...(state.deckFolderMap || {}) };
          delete nextFolderMap[deckId];
          return {
            enrolledLibraryDeckIds: removeIds(state.enrolledLibraryDeckIds || [], [deckId]),
            deckFolderMap: nextFolderMap,
          };
        });
      },

      createFolder: (name) => {
        const trimmed = name.trim();
        const newFolder: DeckFolder = {
          id: `folder_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          name: trimmed || "Thư mục mới",
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          folders: [...(state.folders || []), newFolder],
        }));
        return newFolder;
      },

      renameFolder: (folderId, name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        set((state) => ({
          folders: (state.folders || []).map((f) =>
            f.id === folderId ? { ...f, name: trimmed } : f
          ),
        }));
      },

      deleteFolder: (folderId) => {
        set((state) => {
          const nextMap: Record<string, string> = {};
          for (const [dId, fId] of Object.entries(state.deckFolderMap || {})) {
            if (fId !== folderId) nextMap[dId] = fId;
          }
          return {
            folders: (state.folders || []).filter((f) => f.id !== folderId),
            deckFolderMap: nextMap,
          };
        });
      },

      assignDeckToFolder: (deckId, folderId) => {
        set((state) => {
          const nextMap = { ...(state.deckFolderMap || {}) };
          if (!folderId) {
            delete nextMap[deckId];
          } else {
            nextMap[deckId] = folderId;
          }
          return { deckFolderMap: nextMap };
        });
      },

      clearNotification: () => set({ savedNotification: null }),
    }),
    {
      name: "vocabapp-unified-decks-storage-v2",
      partialize: (state) => ({
        decks: state.decks,
        enrolledLibraryDeckIds: state.enrolledLibraryDeckIds,
        folders: state.folders,
        deckFolderMap: state.deckFolderMap,
        ownerUserId: state.ownerUserId,
        pendingSync: state.pendingSync,
      }),
    }
  )
);
