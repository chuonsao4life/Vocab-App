"use client";

import * as React from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  CheckSquare,
  Download,
  ExternalLink,
  FolderPlus,
  Layers,
  Search,
  Square,
  Tag,
  X,
} from "lucide-react";
import type { BlogPost } from "@/lib/blog/types";
import { useSrsSaver, getActiveStudyDecks } from "@/lib/store/use-srs-saver";
import { getTodayString } from "@/lib/srs-engine";
import { incrementBlogClones } from "@/lib/supabase/blog";
import { ModalPortal } from "@/components/ui/modal-portal";
import { CustomDropdown, DropdownOption } from "@/components/ui/custom-dropdown";
import { useI18n } from "@/lib/i18n";

interface CloneDeckModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: BlogPost;
  onCloned?: (summary: {
    deckId: string;
    deckName: string;
    addedCount: number;
    updatedCount: number;
    skippedCount: number;
  }) => void;
}

type CloneTargetMode = "new" | "existing";
type DuplicateMode = "skip" | "overwrite";

export function CloneDeckModal({
  isOpen,
  onClose,
  post,
  onCloned,
}: CloneDeckModalProps) {
  const { bi } = useI18n();
  const {
    decks,
    enrolledLibraryDeckIds = [],
    folders = [],
    createDeck,
    bulkImportCardsToDeck,
    assignDeckToFolder,
  } = useSrsSaver();

  const activeDecks = React.useMemo(
    () => getActiveStudyDecks(decks, enrolledLibraryDeckIds),
    [decks, enrolledLibraryDeckIds]
  );

  const [targetMode, setTargetMode] = React.useState<CloneTargetMode>("new");
  const [deckName, setDeckName] = React.useState<string>("");
  const [deckLevel, setDeckLevel] = React.useState<string>("B1 - B2");
  const [deckTag, setDeckTag] = React.useState<string>("Blog");
  const [folderId, setFolderId] = React.useState<string>("");
  const [existingDeckId, setExistingDeckId] = React.useState<string>("");
  const [duplicateMode, setDuplicateMode] = React.useState<DuplicateMode>("skip");

  const [wordFilter, setWordFilter] = React.useState<string>("");
  const [selectedIndices, setSelectedIndices] = React.useState<Set<number>>(new Set());

  const [completedResult, setCompletedResult] = React.useState<{
    deckId: string;
    deckName: string;
    addedCount: number;
    updatedCount: number;
    skippedCount: number;
  } | null>(null);

  // Reset form state whenever modal opens
  React.useEffect(() => {
    if (!isOpen) return;
    setTargetMode("new");
    setDeckName(post.sourceDeckName || post.title);
    setDeckLevel(post.level || "B1 - B2");
    setDeckTag(post.tags[0] || "Blog");
    setFolderId("");
    setExistingDeckId(activeDecks[0]?.id || "");
    setDuplicateMode("skip");
    setWordFilter("");
    setSelectedIndices(new Set(post.vocabItems.map((_, idx) => idx)));
    setCompletedResult(null);
  }, [isOpen, post, activeDecks]);

  const levelOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "A1 - A2", label: "A1 - A2" },
      { value: "B1 - B2", label: "B1 - B2" },
      { value: "C1 - C2", label: "C1 - C2" },
      { value: "IELTS 7.5+", label: "IELTS 7.5+" },
      { value: "TOEIC 850+", label: "TOEIC 850+" },
      ...(post.level &&
      !["A1 - A2", "B1 - B2", "C1 - C2", "IELTS 7.5+", "TOEIC 850+"].includes(post.level)
        ? [{ value: post.level, label: post.level }]
        : []),
    ],
    [post.level]
  );

  const folderOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "", label: bi("Uncategorized", "Chưa phân loại") },
      ...folders.map((f) => ({ value: f.id, label: f.name })),
    ],
    [folders, bi]
  );

  const existingDeckOptions: DropdownOption[] = React.useMemo(
    () =>
      activeDecks.map((d) => ({
        value: d.id,
        label: d.name,
        badge: `${d.cards.length}`,
      })),
    [activeDecks]
  );

  const duplicateOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "skip", label: bi("Skip existing words", "Bỏ qua từ đã có") },
      { value: "overwrite", label: bi("Overwrite & update existing", "Ghi đè cập nhật từ cũ") },
    ],
    [bi]
  );

  const filteredIndexedVocab = React.useMemo(() => {
    const q = wordFilter.trim().toLowerCase();
    return post.vocabItems
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (!q) return true;
        return (
          item.word.toLowerCase().includes(q) ||
          item.meaning.toLowerCase().includes(q) ||
          (item.partOfSpeech || "").toLowerCase().includes(q)
        );
      });
  }, [post.vocabItems, wordFilter]);

  const toggleIndex = (idx: number) => {
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const handleSelectAllFiltered = () => {
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      for (const { idx } of filteredIndexedVocab) {
        next.add(idx);
      }
      return next;
    });
  };

  const handleClearFiltered = () => {
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      for (const { idx } of filteredIndexedVocab) {
        next.delete(idx);
      }
      return next;
    });
  };

  const selectedCount = selectedIndices.size;
  const canConfirm =
    selectedCount > 0 &&
    (targetMode === "new" ? deckName.trim().length > 0 : Boolean(existingDeckId));

  const handleConfirmClone = () => {
    if (!canConfirm) return;

    const todayStr = getTodayString();
    const cardsPayload = post.vocabItems
      .filter((_, idx) => selectedIndices.has(idx))
      .map((v) => ({
        word: v.word,
        phoneticIpa: v.phoneticIpa || "",
        meaning: v.meaning,
        partOfSpeech: v.partOfSpeech || "",
        ...(v.cefrLevel ? { cefrLevel: v.cefrLevel } : {}),
        exampleEn: v.exampleEn || "",
        exampleVi: v.exampleVi || "",
        ...(v.imageUrl ? { imageUrl: v.imageUrl } : {}),
        ...(v.customFields && Object.keys(v.customFields).length > 0
          ? { customFields: v.customFields }
          : {}),
        srsLevel: 0,
        nextReviewDate: todayStr,
      }));

    let targetDeckId = existingDeckId;
    let targetDeckName = "";

    if (targetMode === "new") {
      const created = createDeck({
        name: deckName.trim(),
        tag: deckTag.trim() || "Blog",
        level: deckLevel || "B1 - B2",
        description: bi(
          `Pulled from Vocab Blog: "${post.title}" by ${post.authorName}`,
          `Kéo từ Vocab Blog: "${post.title}" (${post.authorName})`
        ),
      });
      targetDeckId = created.id;
      targetDeckName = created.name;
      if (folderId) {
        assignDeckToFolder(created.id, folderId);
      }
    } else {
      const found = activeDecks.find((d) => d.id === existingDeckId);
      targetDeckName = found?.name || "Deck";
    }

    const importRes = bulkImportCardsToDeck(
      targetDeckId,
      cardsPayload,
      targetMode === "new" ? "skip" : duplicateMode
    );

    const summary = {
      deckId: targetDeckId,
      deckName: targetDeckName,
      ...importRes,
    };

    setCompletedResult(summary);
    onCloned?.(summary);
    void incrementBlogClones(post.id);
  };

  return (
    <ModalPortal isOpen={isOpen} onClose={onClose}>
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-7 space-y-5 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <Download className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-extrabold font-display text-slate-900 dark:text-white truncate">
                {bi("Pull Vocabulary Deck & Customize", "Kéo bộ từ về & Tùy chỉnh")}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {bi(
                  "Creates your own independent copy to edit & study with SRS",
                  "Tạo bản sao riêng trong Kho từ của bạn để tự chỉnh sửa và học SRS"
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {completedResult ? (
          /* Success View */
          <div className="py-6 text-center space-y-5 animate-in fade-in">
            <div className="h-14 w-14 rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg font-extrabold font-display text-slate-900 dark:text-white">
                {bi("Vocabulary deck saved to your library!", "Đã kéo bộ từ về Kho từ của bạn!")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {bi("Deck:", "Bộ từ:")}{" "}
                <strong className="text-slate-900 dark:text-white">
                  &ldquo;{completedResult.deckName}&rdquo;
                </strong>
              </p>
              <div className="flex items-center justify-center gap-2 flex-wrap pt-1 text-xs">
                {completedResult.addedCount > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800">
                    +{completedResult.addedCount} {bi("new", "từ mới")}
                  </span>
                )}
                {completedResult.updatedCount > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold border border-amber-200 dark:border-amber-800">
                    {completedResult.updatedCount} {bi("updated", "đã cập nhật")}
                  </span>
                )}
                {completedResult.skippedCount > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                    {completedResult.skippedCount} {bi("skipped", "bỏ qua trùng")}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto btn-tactile-secondary py-2.5 px-5 text-xs font-semibold"
              >
                {bi("Keep reading", "Ở lại đọc tiếp")}
              </button>
              <Link
                href={`/decks?deckId=${encodeURIComponent(completedResult.deckId)}`}
                onClick={onClose}
                className="w-full sm:w-auto btn-tactile-primary py-2.5 px-5 text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{bi("Open in My Decks to customize", "Mở trong Kho từ để tùy chỉnh")}</span>
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* 1. Target Mode Switcher */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setTargetMode("new")}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                  targetMode === "new"
                    ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 ring-2 ring-emerald-500/20"
                    : "bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                }`}
              >
                <FolderPlus
                  className={`h-4 w-4 mt-0.5 shrink-0 ${
                    targetMode === "new" ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"
                  }`}
                />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {bi("Create new deck", "Tạo bộ từ mới")}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {bi("Name, folder & level", "Đặt tên riêng & chọn thư mục")}
                  </div>
                </div>
              </button>

              <button
                type="button"
                disabled={activeDecks.length === 0}
                onClick={() => setTargetMode("existing")}
                className={`p-3 rounded-2xl border text-left transition-all flex items-start gap-2.5 ${
                  activeDecks.length === 0 ? "opacity-45 cursor-not-allowed" : "cursor-pointer"
                } ${
                  targetMode === "existing"
                    ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 ring-2 ring-emerald-500/20"
                    : "bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                }`}
              >
                <Layers
                  className={`h-4 w-4 mt-0.5 shrink-0 ${
                    targetMode === "existing"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-slate-400"
                  }`}
                />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {bi("Merge into existing deck", "Gộp vào bộ từ có sẵn")}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {bi("Add to one of your decks", "Thêm vào bộ thẻ bạn đang học")}
                  </div>
                </div>
              </button>
            </div>

            {/* 2. Target Configuration */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3">
              {targetMode === "new" ? (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                      {bi("New Deck Name *", "Tên bộ từ mới *")}
                    </label>
                    <input
                      type="text"
                      value={deckName}
                      onChange={(e) => setDeckName(e.target.value)}
                      placeholder={bi("e.g. Urban Ecology IELTS", "VD: Từ vựng IELTS Urban Ecology")}
                      className="w-full h-10 px-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                        {bi("Level", "Trình độ")}
                      </label>
                      <CustomDropdown
                        value={deckLevel}
                        onChange={setDeckLevel}
                        options={levelOptions}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                        {bi("Tag", "Nhãn")}
                      </label>
                      <input
                        type="text"
                        value={deckTag}
                        onChange={(e) => setDeckTag(e.target.value)}
                        placeholder="Blog"
                        className="w-full h-10 px-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                        {bi("Folder", "Thư mục")}
                      </label>
                      <CustomDropdown
                        value={folderId}
                        onChange={setFolderId}
                        options={folderOptions}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                      {bi("Choose existing deck", "Chọn bộ từ đích")}
                    </label>
                    <CustomDropdown
                      value={existingDeckId}
                      onChange={setExistingDeckId}
                      options={existingDeckOptions}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                      {bi("Duplicate handling", "Xử lý từ trùng")}
                    </label>
                    <CustomDropdown
                      value={duplicateMode}
                      onChange={(val) => setDuplicateMode(val as DuplicateMode)}
                      options={duplicateOptions}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 3. Select Words Checklist */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {bi("Select words to pull", "Chọn các từ muốn kéo về")} (
                  <span className="text-emerald-600 dark:text-emerald-400 font-mono">
                    {selectedCount}/{post.vocabItems.length}
                  </span>
                  )
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSelectAllFiltered}
                    className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    {bi("Select all", "Chọn hết")}
                  </button>
                  <span className="text-slate-300 dark:text-slate-700">·</span>
                  <button
                    type="button"
                    onClick={handleClearFiltered}
                    className="text-[11px] font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:underline cursor-pointer"
                  >
                    {bi("Deselect", "Bỏ chọn")}
                  </button>
                </div>
              </div>

              {post.vocabItems.length > 6 && (
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={wordFilter}
                    onChange={(e) => setWordFilter(e.target.value)}
                    placeholder={bi("Filter words...", "Lọc nhanh từ...")}
                    className="w-full h-8 pl-8 pr-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              )}

              <div className="max-h-56 overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-[#121826]">
                {filteredIndexedVocab.map(({ item, idx }) => {
                  const checked = selectedIndices.has(idx);
                  const customCount = item.customFields
                    ? Object.keys(item.customFields).length
                    : 0;
                  return (
                    <button
                      key={`${item.word}-${idx}`}
                      type="button"
                      onClick={() => toggleIndex(idx)}
                      className={`w-full px-3.5 py-2.5 text-left flex items-start gap-2.5 transition-colors cursor-pointer ${
                        checked
                          ? "bg-emerald-50/40 dark:bg-emerald-950/20 hover:bg-emerald-50/70"
                          : "hover:bg-slate-50 dark:hover:bg-slate-900/50 opacity-70"
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {checked ? (
                          <CheckSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Square className="h-4 w-4 text-slate-300 dark:text-slate-600" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {item.word}
                          </span>
                          {item.partOfSpeech && (
                            <span className="text-[10px] font-mono px-1.5 py-0.25 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                              {item.partOfSpeech}
                            </span>
                          )}
                          {item.phoneticIpa && (
                            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                              {item.phoneticIpa}
                            </span>
                          )}
                          {customCount > 0 && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.25 rounded bg-cyan-50 dark:bg-cyan-950/50 text-cyan-700 dark:text-cyan-300">
                              <Tag className="h-2.5 w-2.5" />+{customCount}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-1 mt-0.5">
                          {item.meaning}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="btn-tactile-secondary py-2.5 px-4 text-xs font-semibold"
              >
                {bi("Cancel", "Hủy")}
              </button>
              <button
                type="button"
                disabled={!canConfirm}
                onClick={handleConfirmClone}
                className="btn-tactile-primary py-2.5 px-5 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Check className="h-4 w-4" />
                <span>
                  {bi(
                    `Pull ${selectedCount} words to My Decks`,
                    `Kéo ${selectedCount} từ về Kho từ`
                  )}
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </ModalPortal>
  );
}
