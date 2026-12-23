"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  DeckFolder,
  getActiveStudyDecks,
  useSrsSaver,
} from "@/lib/store/use-srs-saver";
import { useAuth } from "@/components/auth/auth-provider";
import { isCardDue, getTodayString } from "@/lib/srs-engine";
import { DeckItem } from "@/lib/data/roadmaps";
import { VocabTable } from "@/components/decks/vocab-table";
import { EditWordModal } from "@/components/decks/edit-word-modal";
import { DeleteConfirmModal } from "@/components/decks/delete-confirm-modal";
import { SmartBulkImportModal } from "@/components/decks/smart-bulk-import-modal";
import { ExportDeckModal } from "@/components/decks/export-deck-modal";
import { WordImagePicker } from "@/components/decks/word-image-picker";
import { SelectGameModeModal } from "@/components/study/select-game-mode-modal";
import { CustomDropdown, DropdownOption } from "@/components/ui/custom-dropdown";
import { useI18n } from "@/lib/i18n";

type MainTab = "my-decks" | "library";
type DeckSortOption = "due_desc" | "name_asc" | "progress_asc" | "cards_desc";

export default function DecksPage() {
  return (
    <React.Suspense
      fallback={<div className="p-8 text-center text-text-muted">Loading decks...</div>}
    >
      <DecksPageContent />
    </React.Suspense>
  );
}

function DecksPageContent() {
  const router = useRouter();
  const { bi } = useI18n();
  const searchParams = useSearchParams();
  const activeDeckIdParam = searchParams.get("deckId");

  const { user } = useAuth();
  const {
    decks,
    enrolledLibraryDeckIds = [],
    folders = [],
    deckFolderMap = {},
    syncStatus,
    syncError,
    pendingSync,
    flushPendingSync,
    addCardToDeck,
    updateCardInDeck,
    deleteCardFromDeck,
    bulkDeleteCardsFromDeck,
    bulkResetCardsSrs,
    bulkImportCardsToDeck,
    createDeck,
    updateDeck,
    deleteDeck,
    enrollLibraryDeck,
    unenrollLibraryDeck,
    createFolder,
    renameFolder,
    deleteFolder,
    assignDeckToFolder,
  } = useSrsSaver();

  const pendingSyncCount =
    (pendingSync?.upsertDeckIds.length || 0) +
    (pendingSync?.deleteDeckIds.length || 0) +
    (pendingSync?.upsertCardIds.length || 0) +
    (pendingSync?.deleteCardIds.length || 0);

  const todayStr = React.useMemo(() => getTodayString(), []);

  // Navigation / Filter / Sort states
  const [mainTab, setMainTab] = React.useState<MainTab>("my-decks");
  const [activeFolderId, setActiveFolderId] = React.useState<string>("all"); // "all" | "uncategorized" | folder.id
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<DeckSortOption>("due_desc");
  const [librarySearchQuery, setLibrarySearchQuery] = React.useState("");
  const [libraryFilterTag, setLibraryFilterTag] = React.useState<string>("all");

  // 3-dot quick-action menu state
  const [openMenuDeckId, setOpenMenuDeckId] = React.useState<string | null>(null);

  // Modals & Active States
  const [viewMode, setViewMode] = React.useState<"table" | "grid">("table");
  const [isModeModalOpen, setIsModeModalOpen] = React.useState(false);
  const [selectedDeckForModal, setSelectedDeckForModal] = React.useState<string>("all");
  const [showCreateDeckModal, setShowCreateDeckModal] = React.useState(false);
  const [editingDeck, setEditingDeck] = React.useState<DeckItem | null>(null);
  const [deleteDeckTarget, setDeleteDeckTarget] = React.useState<DeckItem | null>(null);
  const [resetSrsDeckTarget, setResetSrsDeckTarget] = React.useState<DeckItem | null>(null);
  const [moveDeckTarget, setMoveDeckTarget] = React.useState<DeckItem | null>(null);
  const [exportDeckTarget, setExportDeckTarget] = React.useState<DeckItem | null>(null);
  const [folderModalState, setFolderModalState] = React.useState<{
    mode: "create" | "rename";
    folder?: DeckFolder;
  } | null>(null);
  const [folderNameInput, setFolderNameInput] = React.useState("");
  const [deleteFolderTarget, setDeleteFolderTarget] = React.useState<DeckFolder | null>(null);

  const [showAddModal, setShowAddModal] = React.useState(false);
  const [showSmartImportModal, setShowSmartImportModal] = React.useState(false);
  const [editingCardId, setEditingCardId] = React.useState<string | null>(null);
  const [deleteConfirmWords, setDeleteConfirmWords] = React.useState<
    Array<{ id: string; word: string; meaning: string }>
  >([]);

  // Create Deck Form
  const [newDeckName, setNewDeckName] = React.useState("");
  const [newDeckTag, setNewDeckTag] = React.useState("Cá nhân");
  const [newDeckLevel, setNewDeckLevel] = React.useState("B1 - B2");
  const [newDeckDesc, setNewDeckDesc] = React.useState("");
  const [newDeckFolderId, setNewDeckFolderId] = React.useState<string>("");

  // Edit Deck Form
  const [editDeckName, setEditDeckName] = React.useState("");
  const [editDeckTag, setEditDeckTag] = React.useState("");
  const [editDeckLevel, setEditDeckLevel] = React.useState("B1 - B2");
  const [editDeckDesc, setEditDeckDesc] = React.useState("");
  const [editDeckFolderId, setEditDeckFolderId] = React.useState<string>("");

  // Add Word Form
  const [newWord, setNewWord] = React.useState("");
  const [newIpa, setNewIpa] = React.useState("");
  const [newMeaning, setNewMeaning] = React.useState("");
  const [newPos, setNewPos] = React.useState("noun");
  const [newCefr, setNewCefr] = React.useState("B2");
  const [newExampleEn, setNewExampleEn] = React.useState("");
  const [newExampleVi, setNewExampleVi] = React.useState("");
  const [newImageUrl, setNewImageUrl] = React.useState("");

  // Toast
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Close 3-dot menu on outside click or Escape
  React.useEffect(() => {
    if (!openMenuDeckId) return;
    const handleClickOutside = () => setOpenMenuDeckId(null);
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenuDeckId(null);
    };
    window.addEventListener("click", handleClickOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("click", handleClickOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [openMenuDeckId]);

  // Reset activeFolderId if that folder was deleted
  React.useEffect(() => {
    if (
      activeFolderId !== "all" &&
      activeFolderId !== "uncategorized" &&
      !folders.some((f) => f.id === activeFolderId)
    ) {
      setActiveFolderId("all");
    }
  }, [folders, activeFolderId]);

  const handleRetrySync = async () => {
    const ok = await flushPendingSync(user?.id);
    if (ok) {
      showToast(bi("All decks synced to cloud!", "Đã đồng bộ toàn bộ bộ từ lên đám mây!"));
    } else {
      showToast(
        bi(
          "Could not sync right now. Changes remain safely stored on this device.",
          "Chưa thể đồng bộ lúc này. Thay đổi vẫn được lưu an toàn trên máy."
        )
      );
    }
  };

  // Derived deck collections
  const enrolledSet = React.useMemo(
    () => new Set(enrolledLibraryDeckIds),
    [enrolledLibraryDeckIds]
  );

  const activeDecks = React.useMemo(
    () => getActiveStudyDecks(decks, enrolledLibraryDeckIds),
    [decks, enrolledLibraryDeckIds]
  );

  const libraryDecks = React.useMemo(
    () => decks.filter((d) => d.category !== "personal"),
    [decks]
  );

  const libraryFilterOptions = React.useMemo(() => {
    const tags = new Set<string>();
    for (const d of libraryDecks) {
      if (d.level) tags.add(d.level);
      if (d.tag) tags.add(d.tag);
    }
    return Array.from(tags);
  }, [libraryDecks]);

  const folderNameMap = React.useMemo(() => {
    const map: Record<string, string> = {};
    for (const f of folders) map[f.id] = f.name;
    return map;
  }, [folders]);

  const activeCustomFolder = React.useMemo(() => {
    if (activeFolderId === "all" || activeFolderId === "uncategorized") return null;
    return folders.find((f) => f.id === activeFolderId) || null;
  }, [activeFolderId, folders]);

  const openCreateDeckModal = React.useCallback(() => {
    setNewDeckFolderId(activeCustomFolder ? activeCustomFolder.id : "");
    setShowCreateDeckModal(true);
  }, [activeCustomFolder]);

  const sortOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "due_desc", label: bi("Most due words first", "Nhiều từ đến hạn nhất") },
      { value: "name_asc", label: bi("Name (A–Z)", "Tên A–Z") },
      { value: "progress_asc", label: bi("Lowest mastery first", "Tiến độ thấp nhất") },
      { value: "cards_desc", label: bi("Most words first", "Nhiều từ nhất") },
    ],
    [bi]
  );

  const deckLevelOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "A1 - A2", label: "A1 - A2" },
      { value: "B1 - B2", label: "B1 - B2" },
      { value: "C1 - C2", label: "C1 - C2" },
      { value: "IELTS 7.5+", label: "IELTS 7.5+" },
      { value: "TOEIC 850+", label: "TOEIC 850+" },
    ],
    []
  );

  const editDeckLevelOptions: DropdownOption[] = React.useMemo(
    () => [...deckLevelOptions, { value: "Tự chọn", label: bi("Custom", "Tự chọn") }],
    [deckLevelOptions, bi]
  );

  const folderSelectOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "", label: bi("Uncategorized", "Chưa phân loại") },
      ...folders.map((f) => ({ value: f.id, label: f.name })),
    ],
    [folders, bi]
  );

  const posOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "noun", label: bi("Noun (n)", "Danh từ (n)") },
      { value: "verb", label: bi("Verb (v)", "Động từ (v)") },
      { value: "adj", label: bi("Adjective (adj)", "Tính từ (adj)") },
      { value: "adv", label: bi("Adverb (adv)", "Trạng từ (adv)") },
      { value: "phrasal", label: bi("Phrasal Verb", "Cụm động từ") },
      { value: "idiom", label: bi("Idiom", "Thành ngữ") },
    ],
    [bi]
  );

  const cefrOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "A1", label: "A1" },
      { value: "A2", label: "A2" },
      { value: "B1", label: "B1" },
      { value: "B2", label: "B2" },
      { value: "C1", label: "C1" },
      { value: "C2", label: "C2" },
    ],
    []
  );

  const folderCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    let uncategorized = 0;
    for (const d of activeDecks) {
      const fId = deckFolderMap[d.id];
      if (fId && folderNameMap[fId]) {
        counts[fId] = (counts[fId] || 0) + 1;
      } else {
        uncategorized++;
      }
    }
    return { counts, uncategorized };
  }, [activeDecks, deckFolderMap, folderNameMap]);

  // Filtered & sorted My Study Decks
  const filteredActiveDecks = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = activeDecks.filter((d) => {
      const assignedFolder = deckFolderMap[d.id];
      const hasValidFolder = Boolean(assignedFolder && folderNameMap[assignedFolder]);
      if (activeFolderId === "uncategorized" && hasValidFolder) return false;
      if (
        activeFolderId !== "all" &&
        activeFolderId !== "uncategorized" &&
        assignedFolder !== activeFolderId
      ) {
        return false;
      }
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        (d.tag || "").toLowerCase().includes(q) ||
        (d.description || "").toLowerCase().includes(q) ||
        (d.level || "").toLowerCase().includes(q)
      );
    });

    const getStats = (d: DeckItem) => {
      const total = d.cards.length;
      const due = d.cards.filter((c) => isCardDue(c, todayStr)).length;
      const mastered = d.cards.filter((c) => c.srsLevel >= 5).length;
      const progress = total > 0 ? mastered / total : 0;
      return { total, due, progress };
    };

    return [...list].sort((a, b) => {
      const sa = getStats(a);
      const sb = getStats(b);
      if (sortBy === "due_desc") return sb.due - sa.due || a.name.localeCompare(b.name);
      if (sortBy === "name_asc") return a.name.localeCompare(b.name);
      if (sortBy === "progress_asc") return sa.progress - sb.progress || sb.due - sa.due;
      if (sortBy === "cards_desc") return sb.total - sa.total || a.name.localeCompare(b.name);
      return 0;
    });
  }, [activeDecks, activeFolderId, deckFolderMap, folderNameMap, searchQuery, sortBy, todayStr]);

  // Filtered Library Decks
  const filteredLibraryDecks = React.useMemo(() => {
    const q = librarySearchQuery.trim().toLowerCase();
    return libraryDecks.filter((d) => {
      if (
        libraryFilterTag !== "all" &&
        d.level !== libraryFilterTag &&
        d.tag !== libraryFilterTag
      ) {
        return false;
      }
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        (d.tag || "").toLowerCase().includes(q) ||
        (d.description || "").toLowerCase().includes(q) ||
        (d.level || "").toLowerCase().includes(q)
      );
    });
  }, [libraryDecks, libraryFilterTag, librarySearchQuery]);

  // Selected Deck for Table View
  const selectedDeck = React.useMemo(() => {
    if (!activeDeckIdParam) return null;
    return decks.find((d) => d.id === activeDeckIdParam) || null;
  }, [decks, activeDeckIdParam]);

  // Aggregate real stats strictly from active study decks (NO fake fallback numbers!)
  const allActiveCards = React.useMemo(
    () => activeDecks.flatMap((d) => d.cards),
    [activeDecks]
  );
  const dueCardsCount = allActiveCards.filter((c) => isCardDue(c, todayStr)).length;

  // Open Edit Deck Modal helper
  const openEditDeckModal = (deck: DeckItem) => {
    setEditingDeck(deck);
    setEditDeckName(deck.name);
    setEditDeckTag(deck.tag || "");
    setEditDeckLevel(deck.level || "B1 - B2");
    setEditDeckDesc(deck.description || "");
    setEditDeckFolderId(deckFolderMap[deck.id] || "");
  };

  const handleCreateDeckSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeckName.trim()) return;
    const created = createDeck({
      name: newDeckName.trim(),
      tag: newDeckTag.trim(),
      level: newDeckLevel.trim(),
      description: newDeckDesc.trim(),
    });
    const folderToAssign = activeCustomFolder ? activeCustomFolder.id : newDeckFolderId;
    if (folderToAssign) {
      assignDeckToFolder(created.id, folderToAssign);
    }
    setNewDeckName("");
    setNewDeckDesc("");
    setNewDeckFolderId("");
    setShowCreateDeckModal(false);
    showToast(bi(`Created new deck "${created.name}"!`, `Đã tạo bộ từ mới "${created.name}"!`));
    router.push(`/decks?deckId=${created.id}`);
  };

  const handleEditDeckSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDeck || !editDeckName.trim()) return;
    updateDeck(editingDeck.id, {
      name: editDeckName.trim(),
      tag: editDeckTag.trim() || "Cá nhân",
      level: editDeckLevel.trim() || "Tự chọn",
      description: editDeckDesc.trim(),
    });
    assignDeckToFolder(editingDeck.id, editDeckFolderId || null);
    showToast(bi(`Updated deck "${editDeckName.trim()}"!`, `Đã cập nhật bộ từ "${editDeckName.trim()}"!`));
    setEditingDeck(null);
  };

  const handleConfirmDeleteDeck = () => {
    if (!deleteDeckTarget) return;
    const targetId = deleteDeckTarget.id;
    const targetName = deleteDeckTarget.name;
    const ok = deleteDeck(targetId);
    setDeleteDeckTarget(null);
    if (ok) {
      showToast(bi(`Deleted deck "${targetName}"!`, `Đã xóa bộ từ "${targetName}"!`));
      if (activeDeckIdParam === targetId) {
        router.push("/decks");
      }
    }
  };

  const handleConfirmResetSrs = () => {
    if (!resetSrsDeckTarget) return;
    const ids = resetSrsDeckTarget.cards.map((c) => c.id);
    if (ids.length > 0) {
      bulkResetCardsSrs(resetSrsDeckTarget.id, ids);
    }
    showToast(
      bi(
        `Reset SRS progress for "${resetSrsDeckTarget.name}" (${ids.length} words)!`,
        `Đã reset tiến độ SRS cho bộ "${resetSrsDeckTarget.name}" (${ids.length} từ)!`
      )
    );
    setResetSrsDeckTarget(null);
  };

  const handleFolderModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!folderModalState || !folderNameInput.trim()) return;
    if (folderModalState.mode === "create") {
      const created = createFolder(folderNameInput.trim());
      setActiveFolderId(created.id);
      showToast(bi(`Created folder "${created.name}"!`, `Đã tạo thư mục "${created.name}"!`));
    } else if (folderModalState.folder) {
      renameFolder(folderModalState.folder.id, folderNameInput.trim());
      showToast(
        bi(`Renamed folder to "${folderNameInput.trim()}"!`, `Đã đổi tên thư mục thành "${folderNameInput.trim()}"!`)
      );
    }
    setFolderNameInput("");
    setFolderModalState(null);
  };

  const handleConfirmDeleteFolder = () => {
    if (!deleteFolderTarget) return;
    deleteFolder(deleteFolderTarget.id);
    showToast(
      bi(
        `Deleted folder "${deleteFolderTarget.name}". Decks moved to Uncategorized.`,
        `Đã xóa thư mục "${deleteFolderTarget.name}". Các bộ từ được chuyển về Chưa phân loại.`
      )
    );
    setDeleteFolderTarget(null);
  };

  const handleManualAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord || !newMeaning || !selectedDeck) return;
    addCardToDeck(selectedDeck.id, {
      word: newWord.trim(),
      phoneticIpa: newIpa.trim() || `/${newWord}/`,
      meaning: newMeaning.trim(),
      partOfSpeech: newPos,
      cefrLevel: newCefr,
      exampleEn: newExampleEn.trim(),
      exampleVi: newExampleVi.trim(),
      imageUrl: newImageUrl.trim() || undefined,
      srsLevel: 0,
      nextReviewDate: todayStr,
    });
    showToast(bi(`Added word "${newWord.trim()}"!`, `Đã thêm từ "${newWord.trim()}"!`));
    setNewWord("");
    setNewIpa("");
    setNewMeaning("");
    setNewExampleEn("");
    setNewExampleVi("");
    setNewImageUrl("");
    setShowAddModal(false);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Wise-Style Notice Bar */}
      <div className="w-full bg-accent-forest text-on-primary py-2.5 px-4 sm:px-6 lg:px-margin">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs sm:text-label-md font-label-md">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-accent-electric animate-pulse" />
            <span className="text-surface-variant font-medium">
              {bi(
                "Spaced Repetition (FSRS/SM-2) algorithm is running optimally",
                "Thuật toán lặp lại ngắt quãng (FSRS/SM-2) đang hoạt động tối ưu"
              )}
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 text-surface-variant/90">
            {syncStatus === "syncing" ? (
              <span className="flex items-center gap-1.5 text-primary-container">
                <span className="material-symbols-outlined text-[15px] animate-spin">sync</span>
                {bi("Syncing...", "Đang đồng bộ...")}
              </span>
            ) : syncStatus === "error" || pendingSyncCount > 0 ? (
              <span className="flex items-center gap-2 text-amber-300" title={syncError || undefined}>
                <span className="material-symbols-outlined text-[15px]">cloud_off</span>
                <span>
                  {pendingSyncCount > 0
                    ? bi(
                        `Not synced (${pendingSyncCount} pending)`,
                        `Chưa đồng bộ (${pendingSyncCount} chờ)`
                      )
                    : bi("Sync issue (saved locally)", "Lỗi đồng bộ (đã lưu trên máy)")}
                </span>
                <button
                  type="button"
                  onClick={handleRetrySync}
                  className="px-2.5 py-0.5 rounded-full bg-amber-300/20 hover:bg-amber-300/30 text-amber-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {bi("Retry", "Thử lại")}
                </button>
              </span>
            ) : syncStatus === "synced" ? (
              <span className="flex items-center gap-1 text-emerald-300">
                <span className="material-symbols-outlined text-[15px]">cloud_done</span>
                {bi("Cloud synced", "Đã đồng bộ đám mây")}
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px] text-primary-container">sync</span>
                {bi("Sync ready", "Sẵn sàng đồng bộ")}
              </span>
            )}
            <span className="text-surface-variant/40">|</span>
            <span>
              {bi(
                `${dueCardsCount} words due today`,
                `${dueCardsCount} từ cần ôn hôm nay`
              )}
            </span>
          </div>
        </div>
      </div>

      {(syncStatus === "error" || pendingSyncCount > 0) && syncStatus !== "syncing" && (
        <div className="w-full bg-amber-50 border-b border-amber-200 text-amber-950 py-2.5 px-margin-mobile md:px-margin">
          <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-amber-600">cloud_off</span>
              <span>
                {bi(
                  "Some deck changes are currently saved only on this device.",
                  "Một số thay đổi bộ từ hiện chỉ mới lưu trên máy này và chưa đồng bộ lên đám mây."
                )}
                {syncError ? ` (${syncError})` : ""}
              </span>
            </div>
            <button
              type="button"
              onClick={handleRetrySync}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">sync</span>
              {bi("Retry Sync", "Thử đồng bộ lại")}
            </button>
          </div>
        </div>
      )}

      <div className="w-full max-w-[1280px] mx-auto px-margin-mobile md:px-margin py-8 md:py-12 space-y-8">
        {/* ================================================================= */}
        {/* DETAIL VIEW (When ?deckId=... is open — hides deck grids below!) */}
        {/* ================================================================= */}
        {selectedDeck ? (
          <section className="space-y-6 animate-in fade-in-0 duration-200">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => router.push("/decks")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-md font-bold border border-hairline-border transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                <span>{bi("All Decks", "Tất cả bộ từ")}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {selectedDeck.category === "personal" && (
                  <>
                    <button
                      type="button"
                      onClick={() => openEditDeckModal(selectedDeck)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-sm text-xs font-bold border border-hairline-border transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">edit</span>
                      <span>{bi("Edit Deck", "Sửa bộ từ")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMoveDeckTarget(selectedDeck)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-sm text-xs font-bold border border-hairline-border transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">drive_file_move</span>
                      <span>{bi("Move to Folder", "Chuyển thư mục")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteDeckTarget(selectedDeck)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-card hover:bg-error-container text-error font-label-sm text-xs font-bold border border-error/30 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                      <span>{bi("Delete Deck", "Xóa bộ từ")}</span>
                    </button>
                  </>
                )}
                {selectedDeck.category !== "personal" && enrolledSet.has(selectedDeck.id) && (
                  <>
                    <button
                      type="button"
                      onClick={() => setMoveDeckTarget(selectedDeck)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-sm text-xs font-bold border border-hairline-border transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">drive_file_move</span>
                      <span>{bi("Move to Folder", "Chuyển thư mục")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        unenrollLibraryDeck(selectedDeck.id);
                        showToast(
                          bi(
                            `Removed "${selectedDeck.name}" from your study list.`,
                            `Đã gỡ "${selectedDeck.name}" khỏi danh sách ôn tập.`
                          )
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-card hover:bg-amber-50 text-amber-800 font-label-sm text-xs font-bold border border-amber-300 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">remove_circle_outline</span>
                      <span>{bi("Remove from Study", "Gỡ khỏi danh sách ôn")}</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Preview Banner when viewing an unenrolled Library deck */}
            {selectedDeck.category !== "personal" && !enrolledSet.has(selectedDeck.id) && (
              <div className="p-4 rounded-2xl bg-primary-container/30 border border-primary-container flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-accent-forest">
                  <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                    library_add
                  </span>
                  <div className="text-sm">
                    <p className="font-bold">
                      {bi(
                        "Previewing App Library Deck",
                        "Đang xem trước bộ từ trong Thư viện có sẵn"
                      )}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      {bi(
                        "Add this deck to My Study Decks to track its SRS schedule and include it in your daily reviews.",
                        "Thêm bộ từ này vào Bộ từ của tôi để theo dõi lịch SRS và đưa vào hàng đợi ôn tập hằng ngày."
                      )}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    enrollLibraryDeck(selectedDeck.id);
                    showToast(
                      bi(
                        `Added "${selectedDeck.name}" to My Study Decks!`,
                        `Đã thêm "${selectedDeck.name}" vào Bộ từ của tôi!`
                      )
                    );
                  }}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-accent-forest hover:bg-accent-forest/90 text-primary-container font-label-md text-xs font-bold transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                  <span>{bi("Add to My Study Decks", "Thêm vào bộ ôn tập")}</span>
                </button>
              </div>
            )}

            <div className="bg-surface-card rounded-3xl p-6 sm:p-8 shadow-sm border border-hairline-border space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-hairline-border">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm font-bold">
                      {selectedDeck.level || "B1 - B2"}
                    </span>
                    <span className="text-text-muted text-label-sm">{selectedDeck.tag}</span>
                    {deckFolderMap[selectedDeck.id] && folderNameMap[deckFolderMap[selectedDeck.id]] && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-subtle text-accent-forest text-xs font-semibold">
                        <span className="material-symbols-outlined text-[13px]">folder</span>
                        {folderNameMap[deckFolderMap[selectedDeck.id]]}
                      </span>
                    )}
                  </div>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-accent-forest mt-1">
                    {selectedDeck.name}
                  </h2>
                  <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                    {selectedDeck.description ||
                      bi(
                        "Vocabulary list and memory levels in this deck.",
                        "Danh sách các từ vựng và cấp độ ghi nhớ trong bộ này."
                      )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(true)}
                    className="px-5 py-2.5 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-lg font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">add</span>
                    <span>{bi("Add Word", "Thêm từ")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSmartImportModal(true)}
                    className="px-5 py-2.5 rounded-full bg-surface-subtle hover:bg-surface-variant text-accent-forest font-label-lg font-bold transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">upload</span>
                    <span>{bi("Import CSV", "Nhập CSV")}</span>
                  </button>
                  <button
                    type="button"
                    disabled={selectedDeck.cards.length === 0}
                    onClick={() => setExportDeckTarget(selectedDeck)}
                    className="px-5 py-2.5 rounded-full bg-surface-subtle hover:bg-surface-variant text-accent-forest font-label-lg font-bold transition-all flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-[18px]">download</span>
                    <span>{bi("Export", "Xuất file")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDeckForModal(selectedDeck.id);
                      setIsModeModalOpen(true);
                    }}
                    className="px-6 py-2.5 rounded-full bg-accent-forest hover:bg-accent-forest/90 text-primary-container font-label-lg font-bold transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                    <span>{bi("Review Deck", "Ôn tập bộ này")}</span>
                  </button>
                </div>
              </div>

              <VocabTable
                cards={selectedDeck.cards}
                deckName={selectedDeck.name}
                onEditCard={(cardId) => setEditingCardId(cardId)}
                onDeleteCard={(card) => {
                  setDeleteConfirmWords([
                    { id: card.id, word: card.word, meaning: card.meaning },
                  ]);
                }}
                onBulkDelete={(cardIds) => {
                  const targets = selectedDeck.cards
                    .filter((c) => cardIds.includes(c.id))
                    .map((c) => ({ id: c.id, word: c.word, meaning: c.meaning }));
                  setDeleteConfirmWords(targets);
                }}
                onBulkResetSrs={(cardIds) => {
                  bulkResetCardsSrs(selectedDeck.id, cardIds);
                  showToast(
                    bi(
                      `Reset SRS progress for ${cardIds.length} words!`,
                      `Đã reset tiến độ SRS cho ${cardIds.length} từ!`
                    )
                  );
                }}
                onAddSingleWord={() => setShowAddModal(true)}
                onOpenBulkImport={() => setShowSmartImportModal(true)}
                onOpenAiModal={() => {}}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
              />
            </div>
          </section>
        ) : (
          /* ================================================================= */
          /* OVERVIEW / DECKS LIST VIEW                                        */
          /* ================================================================= */
          <>
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-hairline-border">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-subtle text-accent-forest text-label-sm font-label-sm tracking-wider uppercase">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    library_books
                  </span>
                  <span>{bi("Personalized Learning Library", "Thư viện học liệu cá nhân hóa")}</span>
                </div>
                <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg font-extrabold text-accent-forest tracking-tight">
                  {bi("Roadmaps & Vocabulary Decks", "Kho lộ trình & Quản lý bộ từ")}
                </h1>
                <p className="font-body-lg text-body-md md:text-body-lg text-text-muted leading-relaxed">
                  {bi(
                    "Organize your personal decks in folders, pick curated decks from the App Library, and keep your daily SRS queue focused.",
                    "Sắp xếp bộ từ theo thư mục, chủ động chọn các bộ từ có sẵn từ Thư viện và giữ danh sách ôn tập SRS gọn gàng, đúng trọng tâm."
                  )}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    setFolderNameInput("");
                    setFolderModalState({ mode: "create" });
                  }}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-lg text-xs sm:text-label-lg whitespace-nowrap border border-hairline-border transition-all shadow-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">create_new_folder</span>
                  <span>{bi("New Folder", "Tạo thư mục")}</span>
                </button>
                <button
                  type="button"
                  onClick={openCreateDeckModal}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-headline-sm text-xs sm:text-label-lg font-bold whitespace-nowrap shadow-sm transition-all active:scale-[0.98] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[22px]">add_circle</span>
                  <span>{bi("Create New Deck", "Tạo bộ từ mới")}</span>
                </button>
              </div>
            </div>

            {/* 2 MAIN TABS: My Study Decks vs App Library */}
            <div className="grid grid-cols-2 sm:inline-flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-surface-card border border-hairline-border w-full sm:w-fit">
              <button
                type="button"
                onClick={() => setMainTab("my-decks")}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-xl font-label-md text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  mainTab === "my-decks"
                    ? "bg-accent-forest text-primary-container shadow-xs"
                    : "text-text-muted hover:text-accent-forest hover:bg-surface-subtle"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">bookmark</span>
                <span>{bi("My Study Decks", "Bộ từ của tôi")}</span>
                <span
                  className={`font-mono text-xs px-2 py-0.5 rounded-full ${
                    mainTab === "my-decks"
                      ? "bg-primary-container text-accent-forest"
                      : "bg-surface-subtle text-text-muted"
                  }`}
                >
                  {activeDecks.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMainTab("library")}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-xl font-label-md text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  mainTab === "library"
                    ? "bg-accent-forest text-primary-container shadow-xs"
                    : "text-text-muted hover:text-accent-forest hover:bg-surface-subtle"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">explore</span>
                <span>{bi("App Library", "Thư viện có sẵn")}</span>
                <span
                  className={`font-mono text-xs px-2 py-0.5 rounded-full ${
                    mainTab === "library"
                      ? "bg-primary-container text-accent-forest"
                      : "bg-surface-subtle text-text-muted"
                  }`}
                >
                  {libraryDecks.length}
                </span>
              </button>
            </div>

            {/* ============================================================= */}
            {/* TAB 1: MY STUDY DECKS (WITH FOLDERS, SEARCH, SORT & 3-DOT MENU) */}
            {/* ============================================================= */}
            {mainTab === "my-decks" && (
              <section className="space-y-6">
                {/* Folders Bar */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveFolderId("all")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                      activeFolderId === "all"
                        ? "bg-accent-forest text-primary-container border-accent-forest"
                        : "bg-surface-card text-accent-forest border-hairline-border hover:bg-surface-subtle"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">apps</span>
                    <span>{bi("All", "Tất cả")}</span>
                    <span className="font-mono opacity-80">({activeDecks.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveFolderId("uncategorized")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                      activeFolderId === "uncategorized"
                        ? "bg-accent-forest text-primary-container border-accent-forest"
                        : "bg-surface-card text-accent-forest border-hairline-border hover:bg-surface-subtle"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">folder_off</span>
                    <span>{bi("Uncategorized", "Chưa phân loại")}</span>
                    <span className="font-mono opacity-80">({folderCounts.uncategorized})</span>
                  </button>

                  {folders.map((folder) => {
                    const isActive = activeFolderId === folder.id;
                    const count = folderCounts.counts[folder.id] || 0;
                    return (
                      <div
                        key={folder.id}
                        className={`inline-flex items-center gap-1 pl-3.5 pr-1.5 py-1 rounded-full text-xs font-bold border transition-colors ${
                          isActive
                            ? "bg-accent-forest text-primary-container border-accent-forest"
                            : "bg-surface-card text-accent-forest border-hairline-border hover:bg-surface-subtle"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveFolderId(folder.id)}
                          className="inline-flex items-center gap-1.5 py-1 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[15px]">folder</span>
                          <span>{folder.name}</span>
                          <span className="font-mono opacity-80">({count})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setFolderNameInput(folder.name);
                            setFolderModalState({ mode: "rename", folder });
                          }}
                          title={bi("Rename folder", "Đổi tên thư mục")}
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                            isActive ? "hover:bg-white/15" : "hover:bg-surface-variant"
                          }`}
                        >
                          <span className="material-symbols-outlined text-[13px]">edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteFolderTarget(folder)}
                          title={bi("Delete folder", "Xóa thư mục")}
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                            isActive
                              ? "hover:bg-error/80 text-primary-container"
                              : "hover:bg-error-container text-error"
                          }`}
                        >
                          <span className="material-symbols-outlined text-[13px]">close</span>
                        </button>
                      </div>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      setFolderNameInput("");
                      setFolderModalState({ mode: "create" });
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-bold border border-dashed border-hairline-border text-text-muted hover:text-accent-forest hover:border-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]">add</span>
                    <span>{bi("New Folder", "Thêm thư mục")}</span>
                  </button>
                </div>

                {/* Search & Sort Toolbar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2">
                      search
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={bi(
                        "Search decks by name, tag, or level...",
                        "Tìm bộ từ theo tên, nhãn hoặc cấp độ..."
                      )}
                      className="w-full h-11 pl-10 pr-9 rounded-full bg-surface-card border border-hairline-border text-body-sm text-accent-forest focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-accent-forest cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-text-muted shrink-0">
                      sort
                    </span>
                    <CustomDropdown
                      value={sortBy}
                      onChange={(val) => setSortBy(val as DeckSortOption)}
                      options={sortOptions}
                      className="min-w-[205px]"
                      buttonClassName="h-11 px-4 rounded-full bg-surface-card border-hairline-border text-xs font-bold text-accent-forest"
                    />
                  </div>
                </div>

                {/* Deck Cards Grid or Empty State */}
                {filteredActiveDecks.length === 0 ? (
                  <div className="bg-surface-card rounded-3xl p-10 border border-hairline-border text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-surface-subtle text-primary flex items-center justify-center mx-auto">
                      <span className="material-symbols-outlined text-[32px]">
                        {activeDecks.length === 0 ? "library_add" : "search_off"}
                      </span>
                    </div>
                    <div className="space-y-1 max-w-md mx-auto">
                      <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                        {activeDecks.length === 0
                          ? bi("Your study list is empty", "Chưa có bộ từ nào trong danh sách ôn")
                          : bi("No matching decks found", "Không tìm thấy bộ từ phù hợp")}
                      </h3>
                      <p className="font-body-sm text-body-sm text-text-muted">
                        {activeDecks.length === 0
                          ? bi(
                              "Create your own vocabulary deck or pick curated decks from the App Library to start learning.",
                              "Hãy tạo bộ từ cá nhân mới hoặc chọn các bộ từ có sẵn từ Thư viện để bắt đầu ôn tập."
                            )
                          : bi(
                              "Try clearing the search query or switching to another folder.",
                              "Hãy thử xóa từ khóa tìm kiếm hoặc chuyển sang thư mục khác."
                            )}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={openCreateDeckModal}
                        className="px-6 py-2.5 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-md font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">add</span>
                        <span>{bi("Create New Deck", "Tạo bộ từ mới")}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMainTab("library")}
                        className="px-6 py-2.5 rounded-full bg-accent-forest hover:bg-accent-forest/90 text-primary-container font-label-md font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">explore</span>
                        <span>{bi("Explore App Library", "Khám phá Thư viện có sẵn")}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredActiveDecks.map((deck) => {
                      const totalWords = deck.cards.length;
                      const dueWords = deck.cards.filter((c) => isCardDue(c, todayStr)).length;
                      const newWords = deck.cards.filter((c) => c.srsLevel === 0).length;
                      const learningWords = deck.cards.filter(
                        (c) => c.srsLevel > 0 && c.srsLevel < 5
                      ).length;
                      const masteredWords = deck.cards.filter((c) => c.srsLevel >= 5).length;
                      const progressPercent =
                        totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0;
                      const isLibraryDeck = deck.category !== "personal";
                      const folderId = deckFolderMap[deck.id];
                      const folderName = folderId ? folderNameMap[folderId] : undefined;
                      const isMenuOpen = openMenuDeckId === deck.id;

                      return (
                        <div
                          key={deck.id}
                          className="bg-surface-card rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group border border-hairline-border/60 relative"
                        >
                          <div className="space-y-4">
                            {/* Top Badges & Working 3-Dot Quick-Action Menu */}
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span
                                  className={`px-2.5 py-1 rounded-full font-label-sm text-label-sm font-bold uppercase tracking-wide ${
                                    isLibraryDeck
                                      ? "bg-accent-forest text-primary-container"
                                      : "bg-surface-subtle text-accent-forest"
                                  }`}
                                >
                                  {deck.level || bi("Custom", "Tự chọn")}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label-sm text-label-sm font-bold ${
                                    dueWords > 0
                                      ? "bg-error-container text-error"
                                      : "bg-emerald-50 text-emerald-700"
                                  }`}
                                >
                                  <span className="material-symbols-outlined text-[14px]">
                                    {dueWords > 0 ? "schedule" : "check_circle"}
                                  </span>
                                  {dueWords > 0
                                    ? bi(`${dueWords} due`, `${dueWords} đến hạn`)
                                    : bi("Done", "Đã xong")}
                                </span>
                                {folderName && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-canvas text-text-muted text-[11px] font-semibold border border-hairline-border">
                                    <span className="material-symbols-outlined text-[12px]">
                                      folder
                                    </span>
                                    {folderName}
                                  </span>
                                )}
                              </div>

                              <div className="relative shrink-0">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenMenuDeckId(isMenuOpen ? null : deck.id);
                                  }}
                                  aria-label={bi("Deck options", "Tùy chọn bộ từ")}
                                  className="w-8 h-8 rounded-full text-text-muted hover:text-accent-forest hover:bg-surface-subtle flex items-center justify-center transition-colors cursor-pointer"
                                >
                                  <span className="material-symbols-outlined text-[20px]">
                                    more_vert
                                  </span>
                                </button>

                                {isMenuOpen && (
                                  <div
                                    onClick={(e) => e.stopPropagation()}
                                    className="absolute right-0 top-9 w-56 rounded-2xl bg-surface-card border border-hairline-border shadow-xl p-1.5 z-30 space-y-0.5 animate-in fade-in-0 zoom-in-95"
                                  >
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenMenuDeckId(null);
                                        router.push(`/decks?deckId=${deck.id}`);
                                      }}
                                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-accent-forest hover:bg-surface-subtle cursor-pointer"
                                    >
                                      <span className="material-symbols-outlined text-[17px] text-primary">
                                        format_list_bulleted
                                      </span>
                                      <span>{bi("View Word List", "Xem danh sách từ")}</span>
                                    </button>

                                    {!isLibraryDeck && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setOpenMenuDeckId(null);
                                          openEditDeckModal(deck);
                                        }}
                                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-accent-forest hover:bg-surface-subtle cursor-pointer"
                                      >
                                        <span className="material-symbols-outlined text-[17px] text-secondary">
                                          edit
                                        </span>
                                        <span>{bi("Edit Deck Info", "Chỉnh sửa thông tin")}</span>
                                      </button>
                                    )}

                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenMenuDeckId(null);
                                        setMoveDeckTarget(deck);
                                      }}
                                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-accent-forest hover:bg-surface-subtle cursor-pointer"
                                    >
                                      <span className="material-symbols-outlined text-[17px] text-accent-forest">
                                        drive_file_move
                                      </span>
                                      <span>{bi("Move to Folder...", "Chuyển vào thư mục...")}</span>
                                    </button>

                                    <button
                                      type="button"
                                      disabled={totalWords === 0}
                                      onClick={() => {
                                        setOpenMenuDeckId(null);
                                        setExportDeckTarget(deck);
                                      }}
                                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-accent-forest hover:bg-surface-subtle disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                    >
                                      <span className="material-symbols-outlined text-[17px] text-primary">
                                        download
                                      </span>
                                      <span>{bi("Export Deck...", "Xuất bộ từ...")}</span>
                                    </button>

                                    <button
                                      type="button"
                                      disabled={totalWords === 0}
                                      onClick={() => {
                                        setOpenMenuDeckId(null);
                                        setResetSrsDeckTarget(deck);
                                      }}
                                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-amber-800 hover:bg-amber-50 disabled:opacity-40 cursor-pointer"
                                    >
                                      <span className="material-symbols-outlined text-[17px]">
                                        restart_alt
                                      </span>
                                      <span>{bi("Reset SRS Progress", "Reset tiến độ SRS")}</span>
                                    </button>

                                    <div className="my-1 border-t border-surface-subtle" />

                                    {!isLibraryDeck ? (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setOpenMenuDeckId(null);
                                          setDeleteDeckTarget(deck);
                                        }}
                                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-bold text-error hover:bg-error-container/60 cursor-pointer"
                                      >
                                        <span className="material-symbols-outlined text-[17px]">
                                          delete
                                        </span>
                                        <span>{bi("Delete Deck", "Xóa bộ từ")}</span>
                                      </button>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setOpenMenuDeckId(null);
                                          unenrollLibraryDeck(deck.id);
                                          showToast(
                                            bi(
                                              `Removed "${deck.name}" from your study list.`,
                                              `Đã gỡ "${deck.name}" khỏi danh sách ôn tập.`
                                            )
                                          );
                                        }}
                                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-bold text-amber-800 hover:bg-amber-50 cursor-pointer"
                                      >
                                        <span className="material-symbols-outlined text-[17px]">
                                          remove_circle_outline
                                        </span>
                                        <span>{bi("Remove from Study", "Gỡ khỏi danh sách ôn")}</span>
                                      </button>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Title & Description */}
                            <div>
                              <div className="flex items-center gap-1.5">
                                <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest group-hover:text-primary transition-colors">
                                  {deck.name}
                                </h3>
                                {isLibraryDeck && (
                                  <span
                                    className="material-symbols-outlined text-primary text-[16px]"
                                    title={bi("From App Library", "Từ Thư viện có sẵn")}
                                  >
                                    verified
                                  </span>
                                )}
                              </div>
                              <p className="font-body-sm text-body-sm text-text-muted mt-1 line-clamp-2">
                                {deck.description ||
                                  bi(
                                    "Custom vocabulary deck.",
                                    "Bộ từ vựng do bạn biên soạn."
                                  )}
                              </p>
                            </div>

                            {/* Unified 3-Segment Progress Bar (Mastered / Learning / New) */}
                            <div className="space-y-2 pt-2">
                              <div className="flex justify-between items-center text-label-sm font-label-sm">
                                <span className="text-text-muted">
                                  {bi("Overall progress", "Tiến độ tổng thể")}
                                </span>
                                <span className="font-bold text-accent-forest">
                                  {progressPercent}% ({masteredWords}/{totalWords}{" "}
                                  {bi("words", "từ")})
                                </span>
                              </div>
                              <div className="w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden flex">
                                <div
                                  className="bg-primary-container h-full transition-all"
                                  style={{
                                    width: `${
                                      totalWords > 0 ? (masteredWords / totalWords) * 100 : 0
                                    }%`,
                                  }}
                                />
                                <div
                                  className="bg-secondary-container h-full transition-all"
                                  style={{
                                    width: `${
                                      totalWords > 0 ? (learningWords / totalWords) * 100 : 0
                                    }%`,
                                  }}
                                />
                                <div
                                  className="bg-surface-variant h-full transition-all"
                                  style={{
                                    width: `${
                                      totalWords > 0 ? (newWords / totalWords) * 100 : 100
                                    }%`,
                                  }}
                                />
                              </div>
                            </div>

                            {/* Breakdown Matrix */}
                            <div className="grid grid-cols-3 gap-2 py-3 px-3.5 rounded-xl bg-surface-subtle text-center">
                              <div>
                                <span className="block text-label-sm font-label-sm text-text-muted uppercase">
                                  {bi("New", "Mới")}
                                </span>
                                <span className="font-headline-sm text-headline-sm font-bold text-accent-forest tabular-nums">
                                  {newWords}
                                </span>
                              </div>
                              <div className="border-x border-hairline-border">
                                <span className="block text-label-sm font-label-sm text-text-muted uppercase">
                                  {bi("Learning", "Đang học")}
                                </span>
                                <span className="font-headline-sm text-headline-sm font-bold text-primary tabular-nums">
                                  {learningWords}
                                </span>
                              </div>
                              <div>
                                <span className="block text-label-sm font-label-sm text-text-muted uppercase">
                                  {bi("Mastered", "Đã thuộc")}
                                </span>
                                <span className="font-headline-sm text-headline-sm font-bold text-tertiary tabular-nums">
                                  {masteredWords}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* CTAs */}
                          <div className="mt-6 pt-4 border-t border-hairline-border space-y-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDeckForModal(deck.id);
                                setIsModeModalOpen(true);
                              }}
                              className="w-full py-3 px-4 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[20px]">
                                play_arrow
                              </span>
                              <span>
                                {bi(
                                  `Review Deck (${totalWords} words)`,
                                  `Ôn tập bộ này (${totalWords} từ)`
                                )}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => router.push(`/decks?deckId=${deck.id}`)}
                              className="w-full py-2.5 px-4 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-lg text-label-lg font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[18px]">
                                format_list_bulleted
                              </span>
                              <span>{bi("View Word List", "Xem danh sách từ")}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {/* Add New Blank Deck Tile */}
                    {!searchQuery && (
                      <div
                        onClick={openCreateDeckModal}
                        className="rounded-2xl p-8 bg-surface-card/60 border-2 border-dashed border-hairline-border flex flex-col items-center justify-center text-center hover:border-primary hover:bg-surface-card transition-all cursor-pointer group"
                      >
                        <div className="w-14 h-14 rounded-full bg-surface-subtle group-hover:bg-primary-container flex items-center justify-center text-accent-forest transition-colors mb-4">
                          <span className="material-symbols-outlined text-[28px]">add</span>
                        </div>
                        <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                          {bi("Create a New Deck", "Tạo thêm bộ từ vựng mới")}
                        </h3>
                        <p className="font-body-sm text-body-sm text-text-muted mt-2 max-w-xs">
                          {bi(
                            "Customize tags, organize folders, or bulk import cards from CSV/Excel.",
                            "Tùy biến nhãn dán, phân loại theo thư mục hoặc tải danh sách thẻ từ file CSV."
                          )}
                        </p>
                        <span className="mt-4 px-4 py-2 rounded-full bg-surface-card group-hover:bg-accent-forest group-hover:text-primary-container text-accent-forest font-label-md text-label-md font-bold transition-all shadow-sm">
                          {bi("Start Creating", "Bắt đầu tạo ngay")}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}

            {/* ============================================================= */}
            {/* TAB 2: APP LIBRARY (CURATED DECKS TO ENROLL)                  */}
            {/* ============================================================= */}
            {mainTab === "library" && (
              <section className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-md">
                    <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2">
                      search
                    </span>
                    <input
                      type="text"
                      value={librarySearchQuery}
                      onChange={(e) => setLibrarySearchQuery(e.target.value)}
                      placeholder={bi(
                        "Search library decks...",
                        "Tìm bộ từ trong thư viện..."
                      )}
                      className="w-full h-11 pl-10 pr-9 rounded-full bg-surface-card border border-hairline-border text-body-sm text-accent-forest focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setLibraryFilterTag("all")}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                        libraryFilterTag === "all"
                          ? "bg-accent-forest text-primary-container border-accent-forest"
                          : "bg-surface-card text-accent-forest border-hairline-border hover:bg-surface-subtle"
                      }`}
                    >
                      {bi("All", "Tất cả")}
                    </button>
                    {libraryFilterOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setLibraryFilterTag(opt)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                          libraryFilterTag === opt
                            ? "bg-accent-forest text-primary-container border-accent-forest"
                            : "bg-surface-card text-accent-forest border-hairline-border hover:bg-surface-subtle"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredLibraryDecks.length === 0 ? (
                  <div className="bg-surface-card rounded-3xl p-10 border border-hairline-border text-center text-text-muted">
                    {bi("No library decks match your filter.", "Không có bộ từ thư viện nào khớp bộ lọc.")}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredLibraryDecks.map((deck) => {
                      const isEnrolled = enrolledSet.has(deck.id);
                      const totalWords = deck.cards.length;
                      return (
                        <div
                          key={deck.id}
                          className="bg-surface-card rounded-2xl p-6 shadow-sm border border-hairline-border/70 flex flex-col justify-between hover:shadow-md transition-all"
                        >
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="px-2.5 py-1 rounded-full bg-accent-forest text-primary-container font-label-sm text-label-sm font-bold uppercase">
                                  {deck.level || "CEFR"}
                                </span>
                                <span className="px-2.5 py-1 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-semibold">
                                  {totalWords} {bi("words", "từ")}
                                </span>
                              </div>
                              {isEnrolled && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                                  <span className="material-symbols-outlined text-[14px]">
                                    check_circle
                                  </span>
                                  {bi("Enrolled", "Đang ôn")}
                                </span>
                              )}
                            </div>

                            <div>
                              <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                                {deck.name}
                              </h3>
                              <span className="text-xs font-semibold text-primary">
                                {deck.tag}
                              </span>
                              <p className="font-body-sm text-body-sm text-text-muted mt-1.5 line-clamp-3">
                                {deck.description}
                              </p>
                            </div>
                          </div>

                          <div className="mt-6 pt-4 border-t border-hairline-border space-y-2">
                            {isEnrolled ? (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => router.push(`/decks?deckId=${deck.id}`)}
                                  className="flex-1 py-2.5 px-4 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-md text-xs font-bold transition-colors cursor-pointer"
                                >
                                  {bi("Open Deck", "Mở bộ từ")}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    unenrollLibraryDeck(deck.id);
                                    showToast(
                                      bi(
                                        `Removed "${deck.name}" from your study list.`,
                                        `Đã gỡ "${deck.name}" khỏi danh sách ôn.`
                                      )
                                    );
                                  }}
                                  className="py-2.5 px-4 rounded-full bg-surface-subtle hover:bg-amber-50 text-amber-800 border border-amber-300/70 font-label-md text-xs font-bold transition-colors cursor-pointer"
                                >
                                  {bi("Remove", "Gỡ")}
                                </button>
                              </div>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    enrollLibraryDeck(deck.id);
                                    showToast(
                                      bi(
                                        `Added "${deck.name}" to My Study Decks!`,
                                        `Đã thêm "${deck.name}" vào Bộ từ của tôi!`
                                      )
                                    );
                                  }}
                                  className="w-full py-3 px-4 rounded-full bg-accent-forest hover:bg-accent-forest/90 text-primary-container font-label-md text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                                >
                                  <span className="material-symbols-outlined text-[18px]">
                                    add
                                  </span>
                                  <span>{bi("Add to My Study Decks", "Thêm vào bộ ôn tập")}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => router.push(`/decks?deckId=${deck.id}`)}
                                  className="w-full py-2.5 px-4 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                                >
                                  <span className="material-symbols-outlined text-[16px]">
                                    visibility
                                  </span>
                                  <span>{bi("Preview Words", "Xem trước từ")}</span>
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </div>

      {/* ================================================================= */}
      {/* MODALS                                                            */}
      {/* ================================================================= */}

      {/* CREATE DECK MODAL */}
      {showCreateDeckModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-card rounded-3xl p-6 sm:p-8 max-w-md w-full border border-hairline-border shadow-2xl space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-surface-subtle">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-accent-forest">
                  <span className="material-symbols-outlined text-[20px]">folder_special</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                  {bi("Create New Vocabulary Deck", "Tạo bộ từ vựng mới")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateDeckModal(false)}
                className="w-8 h-8 rounded-full text-text-muted hover:text-accent-forest flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateDeckSubmit} className="space-y-4">
              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  {bi("Deck Name *", "Tên bộ từ *")}
                </label>
                <input
                  type="text"
                  required
                  placeholder={bi("e.g., Phrasal Verbs C2...", "Ví dụ: Phrasal Verbs C2...")}
                  value={newDeckName}
                  onChange={(e) => setNewDeckName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm text-on-surface"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">
                    {bi("CEFR Level", "Cấp độ CEFR")}
                  </label>
                  <CustomDropdown
                    value={newDeckLevel}
                    onChange={setNewDeckLevel}
                    options={deckLevelOptions}
                    buttonClassName="h-[42px] px-3 rounded-xl bg-surface-canvas border-hairline-border text-body-sm text-on-surface"
                  />
                </div>
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">
                    {bi("Tag", "Nhãn dán (Tag)")}
                  </label>
                  <input
                    type="text"
                    placeholder={bi("Personal, YouTube...", "Cá nhân, Youtube,...")}
                    value={newDeckTag}
                    onChange={(e) => setNewDeckTag(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm text-on-surface"
                  />
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  {activeCustomFolder
                    ? bi("Folder", "Thư mục")
                    : bi("Folder (Optional)", "Thư mục (Tùy chọn)")}
                </label>
                {activeCustomFolder ? (
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-surface-subtle/80 border border-hairline-border text-body-sm text-accent-forest">
                    <span className="flex items-center gap-2 font-semibold truncate">
                      <span className="material-symbols-outlined text-[18px] text-primary">
                        folder
                      </span>
                      <span className="truncate">{activeCustomFolder.name}</span>
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-primary-container/70 text-accent-forest shrink-0">
                      {bi("Current folder", "Thư mục hiện tại")}
                    </span>
                  </div>
                ) : (
                  <CustomDropdown
                    value={newDeckFolderId}
                    onChange={setNewDeckFolderId}
                    options={folderSelectOptions}
                    buttonClassName="h-[42px] px-3 rounded-xl bg-surface-canvas border-hairline-border text-body-sm text-on-surface"
                  />
                )}
              </div>

              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  {bi("Short Description", "Mô tả ngắn")}
                </label>
                <textarea
                  rows={2}
                  placeholder={bi("Learning goal or source...", "Mục đích hoặc nguồn lưu trữ...")}
                  value={newDeckDesc}
                  onChange={(e) => setNewDeckDesc(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm text-on-surface resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateDeckModal(false)}
                  className="px-5 py-2.5 rounded-full bg-surface-subtle text-accent-forest font-label-md font-bold hover:bg-surface-variant transition-colors cursor-pointer"
                >
                  {bi("Cancel", "Hủy")}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-primary-container text-accent-forest font-label-md font-bold hover:bg-accent-electric transition-colors cursor-pointer"
                >
                  {bi("Create Deck", "Tạo bộ từ")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT DECK MODAL */}
      {editingDeck && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-card rounded-3xl p-6 sm:p-8 max-w-md w-full border border-hairline-border shadow-2xl space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-surface-subtle">
              <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                {bi("Edit Deck Info", "Chỉnh sửa thông tin bộ từ")}
              </h3>
              <button
                type="button"
                onClick={() => setEditingDeck(null)}
                className="w-8 h-8 rounded-full text-text-muted hover:text-accent-forest flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <form onSubmit={handleEditDeckSubmit} className="space-y-4">
              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  {bi("Deck Name *", "Tên bộ từ *")}
                </label>
                <input
                  type="text"
                  required
                  value={editDeckName}
                  onChange={(e) => setEditDeckName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">
                    {bi("CEFR Level", "Cấp độ CEFR")}
                  </label>
                  <CustomDropdown
                    value={editDeckLevel}
                    onChange={setEditDeckLevel}
                    options={editDeckLevelOptions}
                    buttonClassName="h-[42px] px-3 rounded-xl bg-surface-canvas border-hairline-border text-body-sm text-on-surface"
                  />
                </div>
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">
                    {bi("Tag", "Nhãn dán (Tag)")}
                  </label>
                  <input
                    type="text"
                    value={editDeckTag}
                    onChange={(e) => setEditDeckTag(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  {bi("Folder", "Thư mục")}
                </label>
                <CustomDropdown
                  value={editDeckFolderId}
                  onChange={setEditDeckFolderId}
                  options={folderSelectOptions}
                  buttonClassName="h-[42px] px-3 rounded-xl bg-surface-canvas border-hairline-border text-body-sm text-on-surface"
                />
              </div>

              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  {bi("Short Description", "Mô tả ngắn")}
                </label>
                <textarea
                  rows={2}
                  value={editDeckDesc}
                  onChange={(e) => setEditDeckDesc(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingDeck(null)}
                  className="px-5 py-2.5 rounded-full bg-surface-subtle text-accent-forest font-label-md font-bold hover:bg-surface-variant cursor-pointer"
                >
                  {bi("Cancel", "Hủy")}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-primary-container text-accent-forest font-label-md font-bold hover:bg-accent-electric cursor-pointer"
                >
                  {bi("Save Changes", "Lưu thay đổi")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE DECK CONFIRM MODAL */}
      {deleteDeckTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-card rounded-3xl p-6 sm:p-8 max-w-md w-full border border-hairline-border shadow-2xl space-y-5 animate-in zoom-in-95">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-full bg-error-container text-error flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]">delete_forever</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                  {bi("Delete Deck?", "Xóa bộ từ vựng?")}
                </h3>
                <p className="font-body-sm text-body-sm text-text-muted mt-1">
                  {bi(
                    `Are you sure you want to permanently delete "${deleteDeckTarget.name}" and all ${deleteDeckTarget.cards.length} words inside it? This action cannot be undone.`,
                    `Bạn có chắc chắn muốn xóa vĩnh viễn bộ từ "${deleteDeckTarget.name}" cùng toàn bộ ${deleteDeckTarget.cards.length} từ bên trong? Thao tác này không thể hoàn tác.`
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteDeckTarget(null)}
                className="px-5 py-2.5 rounded-full bg-surface-subtle text-accent-forest font-label-md font-bold hover:bg-surface-variant cursor-pointer"
              >
                {bi("Cancel", "Hủy")}
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteDeck}
                className="px-6 py-2.5 rounded-full bg-error text-white font-label-md font-bold hover:opacity-90 cursor-pointer"
              >
                {bi("Delete Permanently", "Xóa vĩnh viễn")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESET SRS DECK CONFIRM MODAL */}
      {resetSrsDeckTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-card rounded-3xl p-6 sm:p-8 max-w-md w-full border border-hairline-border shadow-2xl space-y-5 animate-in zoom-in-95">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]">restart_alt</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                  {bi("Reset SRS Progress?", "Reset tiến độ SRS cả bộ?")}
                </h3>
                <p className="font-body-sm text-body-sm text-text-muted mt-1">
                  {bi(
                    `All ${resetSrsDeckTarget.cards.length} words in "${resetSrsDeckTarget.name}" will return to Level 0 (New) and become due today.`,
                    `Toàn bộ ${resetSrsDeckTarget.cards.length} từ trong "${resetSrsDeckTarget.name}" sẽ quay về Level 0 (Mới) và cần ôn lại hôm nay.`
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setResetSrsDeckTarget(null)}
                className="px-5 py-2.5 rounded-full bg-surface-subtle text-accent-forest font-label-md font-bold hover:bg-surface-variant cursor-pointer"
              >
                {bi("Cancel", "Hủy")}
              </button>
              <button
                type="button"
                onClick={handleConfirmResetSrs}
                className="px-6 py-2.5 rounded-full bg-amber-600 text-white font-label-md font-bold hover:bg-amber-700 cursor-pointer"
              >
                {bi("Reset Progress", "Xác nhận Reset")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE / RENAME FOLDER MODAL */}
      {folderModalState && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-card rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-hairline-border shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-surface-subtle">
              <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                {folderModalState.mode === "create"
                  ? bi("Create New Folder", "Tạo thư mục mới")
                  : bi("Rename Folder", "Đổi tên thư mục")}
              </h3>
              <button
                type="button"
                onClick={() => setFolderModalState(null)}
                className="w-8 h-8 rounded-full text-text-muted hover:text-accent-forest flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <form onSubmit={handleFolderModalSubmit} className="space-y-4">
              <input
                type="text"
                autoFocus
                required
                placeholder={bi("e.g., IELTS Prep, Unit 1-5...", "VD: Ôn thi IELTS, Unit 1-5...")}
                value={folderNameInput}
                onChange={(e) => setFolderNameInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setFolderModalState(null)}
                  className="px-4 py-2 rounded-full bg-surface-subtle text-accent-forest font-label-md font-bold cursor-pointer"
                >
                  {bi("Cancel", "Hủy")}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-primary-container text-accent-forest font-label-md font-bold hover:bg-accent-electric cursor-pointer"
                >
                  {folderModalState.mode === "create"
                    ? bi("Create", "Tạo")
                    : bi("Save", "Lưu")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE FOLDER CONFIRM MODAL */}
      {deleteFolderTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-card rounded-3xl p-6 sm:p-8 max-w-md w-full border border-hairline-border shadow-2xl space-y-4 animate-in zoom-in-95">
            <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
              {bi(`Delete folder "${deleteFolderTarget.name}"?`, `Xóa thư mục "${deleteFolderTarget.name}"?`)}
            </h3>
            <p className="font-body-sm text-body-sm text-text-muted">
              {bi(
                "Decks inside this folder will NOT be deleted — they will be moved to Uncategorized.",
                "Các bộ từ bên trong sẽ KHÔNG bị xóa mà được chuyển về mục Chưa phân loại."
              )}
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteFolderTarget(null)}
                className="px-5 py-2 rounded-full bg-surface-subtle text-accent-forest font-label-md font-bold cursor-pointer"
              >
                {bi("Cancel", "Hủy")}
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteFolder}
                className="px-5 py-2 rounded-full bg-error text-white font-label-md font-bold hover:opacity-90 cursor-pointer"
              >
                {bi("Delete Folder", "Xóa thư mục")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOVE DECK TO FOLDER MODAL */}
      {moveDeckTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-card rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-hairline-border shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-surface-subtle">
              <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest truncate pr-2">
                {bi("Move to Folder", "Chuyển vào thư mục")}
              </h3>
              <button
                type="button"
                onClick={() => setMoveDeckTarget(null)}
                className="w-8 h-8 rounded-full text-text-muted hover:text-accent-forest flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-xs text-text-muted">
              {bi("Deck:", "Bộ từ:")}{" "}
              <strong className="text-accent-forest">{moveDeckTarget.name}</strong>
            </p>
            <div className="space-y-1.5 max-h-60 overflow-y-auto">
              <button
                type="button"
                onClick={() => {
                  assignDeckToFolder(moveDeckTarget.id, null);
                  showToast(
                    bi(
                      `Moved "${moveDeckTarget.name}" to Uncategorized.`,
                      `Đã chuyển "${moveDeckTarget.name}" về Chưa phân loại.`
                    )
                  );
                  setMoveDeckTarget(null);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
                  !deckFolderMap[moveDeckTarget.id]
                    ? "bg-primary-container text-accent-forest font-bold"
                    : "hover:bg-surface-subtle text-accent-forest"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">folder_off</span>
                  {bi("Uncategorized", "Chưa phân loại")}
                </span>
                {!deckFolderMap[moveDeckTarget.id] && (
                  <span className="material-symbols-outlined text-[18px]">check</span>
                )}
              </button>

              {folders.map((f) => {
                const isCurrent = deckFolderMap[moveDeckTarget.id] === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      assignDeckToFolder(moveDeckTarget.id, f.id);
                      showToast(
                        bi(
                          `Moved "${moveDeckTarget.name}" to "${f.name}"!`,
                          `Đã chuyển "${moveDeckTarget.name}" vào "${f.name}"!`
                        )
                      );
                      setMoveDeckTarget(null);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
                      isCurrent
                        ? "bg-primary-container text-accent-forest font-bold"
                        : "hover:bg-surface-subtle text-accent-forest"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <span className="material-symbols-outlined text-[18px]">folder</span>
                      <span className="truncate">{f.name}</span>
                    </span>
                    {isCurrent && (
                      <span className="material-symbols-outlined text-[18px]">check</span>
                    )}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setMoveDeckTarget(null);
                setFolderNameInput("");
                setFolderModalState({ mode: "create" });
              }}
              className="w-full py-2.5 rounded-full border border-dashed border-hairline-border text-xs font-bold text-primary hover:bg-surface-subtle inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">create_new_folder</span>
              <span>{bi("Create New Folder", "Tạo thư mục mới")}</span>
            </button>
          </div>
        </div>
      )}

      {/* ADD CARD MODAL */}
      {showAddModal && selectedDeck && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-card rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-hairline-border shadow-2xl space-y-4 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-surface-subtle">
              <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                {bi(`Add Word to "${selectedDeck.name}"`, `Thêm từ mới vào "${selectedDeck.name}"`)}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full text-text-muted hover:text-accent-forest flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <form onSubmit={handleManualAddCard} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">
                    {bi("Word *", "Từ vựng *")}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ubiquitous..."
                    value={newWord}
                    onChange={(e) => setNewWord(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                  />
                </div>
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">
                    {bi("IPA Pronunciation", "Phiên âm IPA")}
                  </label>
                  <input
                    type="text"
                    placeholder="/juːˈbɪk.wɪ.təs/..."
                    value={newIpa}
                    onChange={(e) => setNewIpa(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  {bi("Meaning / Definition *", "Nghĩa tiếng Việt *")}
                </label>
                <input
                  type="text"
                  required
                  placeholder={bi("Present, appearing, or found everywhere...", "Có mặt ở khắp mọi nơi...")}
                  value={newMeaning}
                  onChange={(e) => setNewMeaning(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">
                    {bi("Part of Speech", "Từ loại")}
                  </label>
                  <CustomDropdown
                    value={newPos}
                    onChange={setNewPos}
                    options={posOptions}
                    buttonClassName="h-[38px] px-3 rounded-xl bg-surface-canvas border-hairline-border text-body-sm text-on-surface"
                  />
                </div>
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">
                    {bi("CEFR Level", "Trình độ CEFR")}
                  </label>
                  <CustomDropdown
                    value={newCefr}
                    onChange={setNewCefr}
                    options={cefrOptions}
                    buttonClassName="h-[38px] px-3 rounded-xl bg-surface-canvas border-hairline-border text-body-sm text-on-surface"
                  />
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  {bi("Example Sentence (EN)", "Câu ví dụ (EN)")}
                </label>
                <input
                  type="text"
                  placeholder="Smartphones have become ubiquitous..."
                  value={newExampleEn}
                  onChange={(e) => setNewExampleEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                />
              </div>

              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  {bi("Example Translation / Notes", "Dịch nghĩa ví dụ (VI)")}
                </label>
                <input
                  type="text"
                  placeholder={bi(
                    "Optional translation or personal note...",
                    "Điện thoại thông minh đã trở nên phổ biến khắp nơi..."
                  )}
                  value={newExampleVi}
                  onChange={(e) => setNewExampleVi(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                />
              </div>

              <WordImagePicker value={newImageUrl} onChange={setNewImageUrl} />

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 rounded-full bg-surface-subtle text-accent-forest font-label-md font-bold hover:bg-surface-variant transition-colors cursor-pointer"
                >
                  {bi("Cancel", "Hủy")}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-primary-container text-accent-forest font-label-md font-bold hover:bg-accent-electric transition-colors cursor-pointer"
                >
                  {bi("Save Word", "Lưu thẻ từ")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT WORD MODAL */}
      {editingCardId && selectedDeck && (
        <EditWordModal
          isOpen={true}
          onClose={() => setEditingCardId(null)}
          cardsList={selectedDeck.cards}
          currentCardId={editingCardId}
          onSelectCardId={(id) => setEditingCardId(id)}
          onSaveCard={(cardId, updated) => {
            updateCardInDeck(selectedDeck.id, cardId, updated);
            showToast(bi("Word updated!", "Đã cập nhật từ vựng!"));
            setEditingCardId(null);
          }}
        />
      )}

      {/* DELETE WORDS CONFIRM MODAL */}
      {deleteConfirmWords.length > 0 && selectedDeck && (
        <DeleteConfirmModal
          isOpen={true}
          onClose={() => setDeleteConfirmWords([])}
          words={deleteConfirmWords}
          deckName={selectedDeck.name}
          onConfirm={() => {
            if (deleteConfirmWords.length === 1) {
              deleteCardFromDeck(selectedDeck.id, deleteConfirmWords[0].id);
              showToast(
                bi(
                  `Deleted "${deleteConfirmWords[0].word}"!`,
                  `Đã xóa từ "${deleteConfirmWords[0].word}"!`
                )
              );
            } else {
              bulkDeleteCardsFromDeck(
                selectedDeck.id,
                deleteConfirmWords.map((w) => w.id)
              );
              showToast(
                bi(
                  `Deleted ${deleteConfirmWords.length} words!`,
                  `Đã xóa ${deleteConfirmWords.length} từ!`
                )
              );
            }
            setDeleteConfirmWords([]);
          }}
        />
      )}

      {/* SMART BULK IMPORT MODAL */}
      {showSmartImportModal && selectedDeck && (
        <SmartBulkImportModal
          isOpen={true}
          onClose={() => setShowSmartImportModal(false)}
          deckName={selectedDeck.name}
          existingCards={selectedDeck.cards}
          onImport={(importedCards, duplicateMode) => {
            return bulkImportCardsToDeck(selectedDeck.id, importedCards, duplicateMode);
          }}
        />
      )}

      {/* EXPORT DECK MODAL */}
      <ExportDeckModal
        deck={exportDeckTarget}
        onClose={() => setExportDeckTarget(null)}
        onExportComplete={showToast}
      />

      {/* SELECT GAME MODE MODAL */}
      <SelectGameModeModal
        isOpen={isModeModalOpen}
        onClose={() => setIsModeModalOpen(false)}
        initialDeckId={selectedDeckForModal}
      />

      {/* Toast popup */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-full bg-accent-forest text-primary-container font-label-md font-bold shadow-2xl flex items-center gap-2 animate-in slide-in-from-bottom-4">
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
