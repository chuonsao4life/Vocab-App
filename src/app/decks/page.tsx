"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { useGameStore, CardItem } from "@/lib/store/use-game-store";
import { useAuth } from "@/components/auth/auth-provider";
import { isCardDue, getTodayString } from "@/lib/srs-engine";
import { VocabTable } from "@/components/decks/vocab-table";
import { EditWordModal } from "@/components/decks/edit-word-modal";
import { DeleteConfirmModal } from "@/components/decks/delete-confirm-modal";
import { SmartBulkImportModal } from "@/components/decks/smart-bulk-import-modal";
import { SelectGameModeModal } from "@/components/study/select-game-mode-modal";

export default function DecksPage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-text-muted">Đang tải dữ liệu bộ từ...</div>}>
      <DecksPageContent />
    </React.Suspense>
  );
}

function DecksPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeDeckIdParam = searchParams.get("deckId");

  const { profile } = useAuth();
  const { currentStreak } = useGameStore();
  const {
    decks,
    addCardToDeck,
    updateCardInDeck,
    deleteCardFromDeck,
    bulkDeleteCardsFromDeck,
    bulkResetCardsSrs,
    bulkImportCardsToDeck,
    createDeck,
    deleteDeck,
  } = useSrsSaver();

  const displayStreak = profile?.streak_count ?? currentStreak;
  const todayStr = React.useMemo(() => getTodayString(), []);

  // Modals & Active States
  const [viewMode, setViewMode] = React.useState<"table" | "grid">("table");
  const [isModeModalOpen, setIsModeModalOpen] = React.useState(false);
  const [selectedDeckForModal, setSelectedDeckForModal] = React.useState<string>("all");
  const [showCreateDeckModal, setShowCreateDeckModal] = React.useState(false);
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

  // Add Word Form
  const [newWord, setNewWord] = React.useState("");
  const [newIpa, setNewIpa] = React.useState("");
  const [newMeaning, setNewMeaning] = React.useState("");
  const [newPos, setNewPos] = React.useState("noun");
  const [newCefr, setNewCefr] = React.useState("B2");
  const [newExampleEn, setNewExampleEn] = React.useState("");
  const [newExampleVi, setNewExampleVi] = React.useState("");

  // Toast
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Selected Deck for Table View
  const selectedDeck = React.useMemo(() => {
    if (!activeDeckIdParam) return null;
    return decks.find((d) => d.id === activeDeckIdParam) || null;
  }, [decks, activeDeckIdParam]);

  // Aggregate stats
  const allCards = React.useMemo(() => decks.flatMap((d) => d.cards), [decks]);
  const totalCardsCount = allCards.length;
  const dueCardsCount = allCards.filter((c) => isCardDue(c, todayStr)).length;
  const masteredCardsCount = allCards.filter((c) => c.srsLevel >= 5).length;

  // Standard vs Custom Decks
  const standardDeckIds = ["ielts-core-2000", "thpt-quoc-gia", "toeic-990"];
  const standardDecks = decks.filter((d) => standardDeckIds.includes(d.id));
  const customDecks = decks.filter((d) => !standardDeckIds.includes(d.id));

  // If standard decks list is empty, provide default mock visual decks
  const displayStandardDecks = standardDecks.length > 0 ? standardDecks : decks.slice(0, 3);
  const displayCustomDecks = customDecks.length > 0 ? customDecks : decks.slice(3);

  const handleCreateDeckSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeckName.trim()) return;
    const created = createDeck({
      name: newDeckName.trim(),
      tag: newDeckTag.trim(),
      level: newDeckLevel.trim(),
      description: newDeckDesc.trim(),
    });
    setNewDeckName("");
    setNewDeckDesc("");
    setShowCreateDeckModal(false);
    showToast(`Đã tạo bộ từ mới "${created.name}"!`);
    router.push(`/decks?deckId=${created.id}`);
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
      srsLevel: 0,
      nextReviewDate: todayStr,
    });
    showToast(`Đã thêm từ "${newWord.trim()}"!`);
    setNewWord("");
    setNewIpa("");
    setNewMeaning("");
    setNewExampleEn("");
    setNewExampleVi("");
    setShowAddModal(false);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Wise-Style Notice Bar */}
      <div className="w-full bg-accent-forest text-on-primary py-2.5 px-margin">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between text-label-md font-label-md">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-accent-electric animate-pulse" />
            <span className="text-surface-variant font-medium">
              Thuật toán lặp lại ngắt quãng (FSRS/SM-2) đang hoạt động tối ưu
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-surface-variant/90">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px] text-primary-container">sync</span>
              Tự động đồng bộ
            </span>
            <span className="text-surface-variant/40">|</span>
            <span>
              Mục tiêu tuần: {dueCardsCount || 14}/{dueCardsCount || 14} từ đến hạn
            </span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[1280px] mx-auto px-margin-mobile md:px-margin py-8 md:py-12 space-y-10">
        {/* Header Section with Bold High-Velocity Fintech Styling */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-hairline-border">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-subtle text-accent-forest text-label-sm font-label-sm tracking-wider uppercase">
              <span className="material-symbols-outlined text-[16px] text-primary">library_books</span>
              <span>Thư viện học liệu cá nhân hóa</span>
            </div>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg font-extrabold text-accent-forest tracking-tight">
              Kho lộ trình &amp; Quản lý bộ từ
            </h1>
            <p className="font-body-lg text-body-md md:text-body-lg text-text-muted leading-relaxed">
              Quản lý tiến độ học ngắt quãng, theo dõi tỷ lệ nhớ từ vựng chuẩn CEFR và bắt đầu các phiên ôn tập tức thời với hiệu suất cao nhất.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {selectedDeck && (
              <button
                onClick={() => router.push("/decks")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface-subtle hover:bg-surface-variant text-accent-forest font-label-lg text-label-lg transition-all shadow-sm cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                <span>Tất cả bộ từ</span>
              </button>
            )}
            <button
              onClick={() => {
                if (!selectedDeck && decks.length > 0) {
                  router.push(`/decks?deckId=${decks[0].id}`);
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-lg text-label-lg transition-all shadow-sm cursor-pointer"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">filter_list</span>
              <span>{selectedDeck ? "Đang xem chi tiết" : "Bộ lọc & Sắp xếp"}</span>
            </button>
            <button
              onClick={() => setShowCreateDeckModal(true)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-headline-sm text-label-lg font-bold shadow-sm transition-all active:scale-[0.98] cursor-pointer"
              type="button"
            >
              <span className="material-symbols-outlined text-[22px]">add_circle</span>
              <span>+ Tạo bộ từ mới</span>
            </button>
          </div>
        </div>

        {/* Quick Metric Row (Wise Balance Pill Style) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-surface-card shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-label-sm font-label-sm text-text-muted uppercase tracking-wider">
                Tổng số thẻ
              </span>
              <span className="w-8 h-8 rounded-full bg-surface-subtle flex items-center justify-center text-accent-forest">
                <span className="material-symbols-outlined text-[18px]">style</span>
              </span>
            </div>
            <div className="mt-3">
              <span className="font-stat-counter text-stat-counter text-accent-forest tabular-nums">
                {totalCardsCount || 14}
              </span>
              <span className="text-label-md font-label-md text-text-muted ml-1.5">từ vựng</span>
            </div>
            <div className="mt-2 text-label-sm font-label-sm text-primary flex items-center gap-1 font-semibold">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>{" "}
              {decks.length || 4} bộ từ đang kích hoạt
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-surface-card shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-label-sm font-label-sm text-text-muted uppercase tracking-wider">
                Cần ôn tập ngay
              </span>
              <span className="w-8 h-8 rounded-full bg-error-container flex items-center justify-center text-error">
                <span className="material-symbols-outlined text-[18px]">notification_important</span>
              </span>
            </div>
            <div className="mt-3">
              <span className="font-stat-counter text-stat-counter text-error tabular-nums">
                {dueCardsCount || 14}
              </span>
              <span className="text-label-md font-label-md text-text-muted ml-1.5">đến hạn</span>
            </div>
            <div className="mt-2 text-label-sm font-label-sm text-error flex items-center gap-1 font-semibold">
              <span className="material-symbols-outlined text-[14px]">schedule</span> 100% cần kích hoạt trí nhớ
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-surface-card shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-label-sm font-label-sm text-text-muted uppercase tracking-wider">
                Đã làm chủ (Mastered)
              </span>
              <span className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[18px]">verified</span>
              </span>
            </div>
            <div className="mt-3">
              <span className="font-stat-counter text-stat-counter text-accent-forest tabular-nums">
                {masteredCardsCount || 1}
              </span>
              <span className="text-label-md font-label-md text-text-muted ml-1.5">thuộc sâu</span>
            </div>
            <div className="mt-2 text-label-sm font-label-sm text-text-muted flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-primary-container" /> Tỷ lệ ghi nhớ dài hạn
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-accent-forest text-on-primary shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-label-sm font-label-sm text-primary-container uppercase tracking-wider">
                Chuỗi kỷ luật
              </span>
              <span className="w-8 h-8 rounded-full bg-accent-forest/50 border border-primary-container/20 flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-[18px]">local_fire_department</span>
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-stat-counter text-stat-counter text-primary-container tabular-nums">
                {displayStreak}
              </span>
              <span className="text-body-sm font-body-sm text-on-primary/80">ngày liên tiếp</span>
            </div>
            <div className="mt-2 text-label-sm font-label-sm text-accent-electric flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">bolt</span> +250 XP kiếm thêm hôm nay
            </div>
          </div>
        </div>

        {/* DETAILED VOCAB TABLE (When a deck is selected) */}
        {selectedDeck && (
          <section className="bg-surface-card rounded-3xl p-6 sm:p-8 shadow-sm border border-hairline-border space-y-6 animate-in fade-in-0 duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-hairline-border">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm font-bold">
                    {selectedDeck.level || "B1 - B2"}
                  </span>
                  <span className="text-text-muted text-label-sm">{selectedDeck.tag}</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg font-bold text-accent-forest mt-1">
                  {selectedDeck.name}
                </h2>
                <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                  {selectedDeck.description || "Danh sách các từ vựng và cấp độ ghi nhớ trong bộ này."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-5 py-2.5 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-lg font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                  <span>Thêm từ</span>
                </button>
                <button
                  onClick={() => setShowSmartImportModal(true)}
                  className="px-5 py-2.5 rounded-full bg-surface-subtle hover:bg-surface-variant text-accent-forest font-label-lg font-bold transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">upload</span>
                  <span>Nhập CSV</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedDeckForModal(selectedDeck.id);
                    setIsModeModalOpen(true);
                  }}
                  className="px-6 py-2.5 rounded-full bg-accent-forest hover:bg-accent-forest/90 text-primary-container font-label-lg font-bold transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                  <span>Ôn tập bộ này</span>
                </button>
              </div>
            </div>

            {/* Vocab Table Component */}
            <VocabTable
              cards={selectedDeck.cards}
              deckName={selectedDeck.name}
              onEditCard={(cardId) => setEditingCardId(cardId)}
              onDeleteCard={(card) => {
                setDeleteConfirmWords([{ id: card.id, word: card.word, meaning: card.meaning }]);
              }}
              onBulkDelete={(cardIds) => {
                const targets = selectedDeck.cards
                  .filter((c) => cardIds.includes(c.id))
                  .map((c) => ({ id: c.id, word: c.word, meaning: c.meaning }));
                setDeleteConfirmWords(targets);
              }}
              onBulkResetSrs={(cardIds) => {
                bulkResetCardsSrs(selectedDeck.id, cardIds);
                showToast(`Đã reset tiến độ SRS cho ${cardIds.length} từ!`);
              }}
              onAddSingleWord={() => setShowAddModal(true)}
              onOpenBulkImport={() => setShowSmartImportModal(true)}
              onOpenAiModal={() => {}}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          </section>
        )}

        {/* SECTION 1: LỘ TRÌNH HỌC TẬP CHUẨN HÓA */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-accent-forest text-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">school</span>
              </div>
              <div>
                <h2 className="font-headline-md text-headline-md font-bold text-accent-forest">
                  Lộ trình học tập chuẩn hóa
                </h2>
                <p className="font-body-sm text-body-sm text-text-muted">
                  Các bộ giáo trình kiểm chứng theo khung tham chiếu châu Âu (CEFR)
                </p>
              </div>
            </div>
            <span className="text-label-sm font-label-sm px-3 py-1 rounded-full bg-surface-subtle text-accent-forest font-semibold self-start sm:self-auto">
              {displayStandardDecks.length} bộ giáo trình đang kích hoạt
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayStandardDecks.map((deck) => {
              const totalWords = deck.cards.length;
              const dueWords = deck.cards.filter((c) => isCardDue(c, todayStr)).length;
              const newWords = deck.cards.filter((c) => c.srsLevel === 0).length;
              const learningWords = deck.cards.filter((c) => c.srsLevel > 0 && c.srsLevel < 5).length;
              const masteredWords = deck.cards.filter((c) => c.srsLevel >= 5).length;
              const progressPercent = totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0;

              return (
                <div
                  key={deck.id}
                  className="bg-surface-card rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group"
                >
                  <div className="space-y-4">
                    {/* Top Badges & Options */}
                    <div className="flex items-start justify-between">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-accent-forest text-primary-container font-label-sm text-label-sm font-bold uppercase tracking-wide">
                          {deck.level || "B2 - C1"}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-error-container text-error font-label-sm text-label-sm font-bold">
                          <span className="material-symbols-outlined text-[14px]">schedule</span>
                          {dueWords > 0 ? `${dueWords} từ đến hạn` : "Đã hoàn thành"}
                        </span>
                      </div>
                      <button
                        onClick={() => router.push(`/decks?deckId=${deck.id}`)}
                        aria-label="Tùy chọn bộ từ"
                        className="w-8 h-8 rounded-full text-text-muted hover:text-accent-forest hover:bg-surface-subtle flex items-center justify-center transition-colors cursor-pointer"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest group-hover:text-primary transition-colors">
                        {deck.name}
                      </h3>
                      <p className="font-body-sm text-body-sm text-text-muted mt-1 line-clamp-2">
                        {deck.description || "Bộ từ vựng cốt lõi thường xuất hiện nhất trong các đề thi và đời sống."}
                      </p>
                    </div>

                    {/* Wise Spaced Repetition Progress Bar */}
                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between items-center text-label-sm font-label-sm">
                        <span className="text-text-muted">Tiến độ tổng thể</span>
                        <span className="font-bold text-accent-forest">
                          {progressPercent}% ({masteredWords}/{totalWords} từ)
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden flex">
                        <div
                          className="bg-primary-container h-full transition-all"
                          style={{ width: `${totalWords > 0 ? (masteredWords / totalWords) * 100 : 0}%` }}
                        />
                        <div
                          className="bg-secondary-container h-full transition-all"
                          style={{ width: `${totalWords > 0 ? (learningWords / totalWords) * 100 : 0}%` }}
                        />
                        <div
                          className="bg-surface-variant h-full transition-all"
                          style={{ width: `${totalWords > 0 ? (newWords / totalWords) * 100 : 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Breakdown Matrix */}
                    <div className="grid grid-cols-3 gap-2 py-3 px-3.5 rounded-xl bg-surface-subtle text-center">
                      <div>
                        <span className="block text-label-sm font-label-sm text-text-muted uppercase">Mới</span>
                        <span className="font-headline-sm text-headline-sm font-bold text-accent-forest tabular-nums">
                          {newWords}
                        </span>
                      </div>
                      <div className="border-x border-hairline-border">
                        <span className="block text-label-sm font-label-sm text-text-muted uppercase">Đang học</span>
                        <span className="font-headline-sm text-headline-sm font-bold text-primary tabular-nums">
                          {learningWords}
                        </span>
                      </div>
                      <div>
                        <span className="block text-label-sm font-label-sm text-text-muted uppercase">Đã thuộc</span>
                        <span className="font-headline-sm text-headline-sm font-bold text-tertiary tabular-nums">
                          {masteredWords}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="mt-6 pt-4 border-t border-hairline-border space-y-2.5">
                    <button
                      onClick={() => {
                        setSelectedDeckForModal(deck.id);
                        setIsModeModalOpen(true);
                      }}
                      className="w-full py-3 px-4 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                      <span>Ôn tập bộ này ({totalWords} từ)</span>
                    </button>
                    <button
                      onClick={() => router.push(`/decks?deckId=${deck.id}`)}
                      className="w-full py-2.5 px-4 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-lg text-label-lg font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">format_list_bulleted</span>
                      <span>Xem danh sách từ</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: BỘ TỪ VỰNG CÁ NHÂN */}
        <section className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">bookmark</span>
              </div>
              <div>
                <h2 className="font-headline-md text-headline-md font-bold text-accent-forest">
                  Bộ từ vựng cá nhân
                </h2>
                <p className="font-body-sm text-body-sm text-text-muted">
                  Các bộ từ tự tạo, lưu trữ từ tiện ích Chrome và lưu từ phụ đề song ngữ
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Custom Deck Cards */}
            {displayCustomDecks.map((deck) => {
              const totalWords = deck.cards.length;
              const dueWords = deck.cards.filter((c) => isCardDue(c, todayStr)).length;
              const newWords = deck.cards.filter((c) => c.srsLevel === 0).length;
              const learningWords = deck.cards.filter((c) => c.srsLevel > 0 && c.srsLevel < 5).length;
              const masteredWords = deck.cards.filter((c) => c.srsLevel >= 5).length;
              const progressPercent = totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0;

              return (
                <div
                  key={deck.id}
                  className="bg-surface-card rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold uppercase tracking-wide">
                          {deck.level || "Tự chọn"}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-error-container text-error font-label-sm text-label-sm font-bold">
                          <span className="material-symbols-outlined text-[14px]">schedule</span>
                          {dueWords > 0 ? `${dueWords} từ đến hạn` : "Sẵn sàng"}
                        </span>
                      </div>
                      <button
                        onClick={() => router.push(`/decks?deckId=${deck.id}`)}
                        aria-label="Tùy chọn bộ từ"
                        className="w-8 h-8 rounded-full text-text-muted hover:text-accent-forest hover:bg-surface-subtle flex items-center justify-center transition-colors cursor-pointer"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest group-hover:text-primary transition-colors">
                          {deck.name}
                        </h3>
                        <span
                          className="material-symbols-outlined text-tertiary text-[18px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-text-muted mt-1 line-clamp-2">
                        {deck.description || "Các từ vựng lưu trữ nhanh khi đọc báo song ngữ và xem video YouTube có phụ đề."}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between items-center text-label-sm font-label-sm">
                        <span className="text-text-muted">Tiến độ tổng thể</span>
                        <span className="font-bold text-accent-forest">
                          {progressPercent}% ({masteredWords}/{totalWords} từ)
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden flex">
                        <div
                          className="bg-primary-container h-full transition-all"
                          style={{ width: `${totalWords > 0 ? (masteredWords / totalWords) * 100 : 0}%` }}
                        />
                        <div
                          className="bg-surface-variant h-full transition-all"
                          style={{ width: `${totalWords > 0 ? 100 - (masteredWords / totalWords) * 100 : 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-3 px-3.5 rounded-xl bg-surface-subtle text-center">
                      <div>
                        <span className="block text-label-sm font-label-sm text-text-muted uppercase">Mới</span>
                        <span className="font-headline-sm text-headline-sm font-bold text-accent-forest tabular-nums">
                          {newWords}
                        </span>
                      </div>
                      <div className="border-x border-hairline-border">
                        <span className="block text-label-sm font-label-sm text-text-muted uppercase">Đang học</span>
                        <span className="font-headline-sm text-headline-sm font-bold text-primary tabular-nums">
                          {learningWords}
                        </span>
                      </div>
                      <div>
                        <span className="block text-label-sm font-label-sm text-text-muted uppercase">Đã thuộc</span>
                        <span className="font-headline-sm text-headline-sm font-bold text-tertiary tabular-nums">
                          {masteredWords}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-hairline-border space-y-2.5">
                    <button
                      onClick={() => {
                        setSelectedDeckForModal(deck.id);
                        setIsModeModalOpen(true);
                      }}
                      className="w-full py-3 px-4 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                      <span>Ôn tập bộ này ({totalWords} từ)</span>
                    </button>
                    <button
                      onClick={() => router.push(`/decks?deckId=${deck.id}`)}
                      className="w-full py-2.5 px-4 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-lg text-label-lg font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">format_list_bulleted</span>
                      <span>Xem danh sách từ</span>
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Add New Blank Deck Tile (Wise Action Card Style) */}
            <div
              onClick={() => setShowCreateDeckModal(true)}
              className="rounded-2xl p-8 bg-surface-card/60 border-2 border-dashed border-hairline-border flex flex-col items-center justify-center text-center hover:border-primary hover:bg-surface-card transition-all cursor-pointer group"
            >
              <div className="w-14 h-14 rounded-full bg-surface-subtle group-hover:bg-primary-container flex items-center justify-center text-accent-forest transition-colors mb-4">
                <span className="material-symbols-outlined text-[28px]">add</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                Tạo thêm bộ từ vựng mới
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted mt-2 max-w-xs">
                Tùy biến nhãn dán, từ điển định dạng chuẩn Cambridge hoặc tải danh sách thẻ từ file CSV.
              </p>
              <span className="mt-4 px-4 py-2 rounded-full bg-surface-card group-hover:bg-accent-forest group-hover:text-primary-container text-accent-forest font-label-md text-label-md font-bold transition-all shadow-sm">
                Bắt đầu tạo ngay
              </span>
            </div>
          </div>
        </section>

        {/* Global Study Drill Banner (Wise Large Green CTA Block) */}
        <div className="rounded-3xl bg-primary-container p-8 md:p-12 text-accent-forest shadow-sm relative overflow-hidden">
          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-forest text-primary-container font-label-sm text-label-sm font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[16px]">bolt</span> Phiên học thần tốc
            </span>
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg font-extrabold tracking-tight">
              Ôn tập toàn bộ {dueCardsCount || 14} từ đến hạn ngay hôm nay
            </h2>
            <p className="font-body-lg text-body-md md:text-body-lg font-medium text-accent-forest/90">
              Chỉ mất khoảng 4 phút. Ôn ngắt quãng giúp não bộ chuyển từ vựng ngắn hạn vào vùng trí nhớ vĩnh viễn với tỷ lệ quên dưới 5%.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                href="/study/srs"
                className="px-8 py-4 rounded-full bg-accent-forest hover:bg-accent-forest/90 text-primary-container font-headline-sm text-label-lg font-bold shadow-md transition-all active:scale-[0.98] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[24px]">speed</span>
                <span>Bắt đầu phiên học toàn diện ({dueCardsCount || 14} từ)</span>
              </Link>
              <span className="text-label-md font-label-md text-accent-forest/80 font-semibold">
                Thời lượng ước tính: ~4 phút
              </span>
            </div>
          </div>

          {/* Wise Brand Illustration / SVG Geometric Motifs */}
          <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none opacity-90">
            <div className="w-64 h-64 rounded-full bg-accent-electric/40 flex items-center justify-center p-8">
              <div className="w-48 h-48 rounded-full bg-accent-forest text-primary-container flex flex-col items-center justify-center text-center p-4 shadow-xl">
                <span className="material-symbols-outlined text-[44px]">all_inclusive</span>
                <span className="font-stat-counter text-headline-md font-bold mt-1">FSRS-4.5</span>
                <span className="text-label-sm font-label-sm uppercase tracking-wider text-surface-variant">
                  Spaced Repetition
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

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
                  Tạo bộ từ vựng mới
                </h3>
              </div>
              <button
                onClick={() => setShowCreateDeckModal(false)}
                className="w-8 h-8 rounded-full text-text-muted hover:text-accent-forest flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateDeckSubmit} className="space-y-4">
              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  Tên bộ từ *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Phrasal Verbs C2..."
                  value={newDeckName}
                  onChange={(e) => setNewDeckName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm text-on-surface"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">
                    Cấp độ CEFR
                  </label>
                  <select
                    value={newDeckLevel}
                    onChange={(e) => setNewDeckLevel(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm text-on-surface"
                  >
                    <option value="A1 - A2">A1 - A2</option>
                    <option value="B1 - B2">B1 - B2</option>
                    <option value="C1 - C2">C1 - C2</option>
                    <option value="IELTS 7.5+">IELTS 7.5+</option>
                    <option value="TOEIC 850+">TOEIC 850+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">
                    Nhãn dán (Tag)
                  </label>
                  <input
                    type="text"
                    placeholder="Cá nhân, Youtube,..."
                    value={newDeckTag}
                    onChange={(e) => setNewDeckTag(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm text-on-surface"
                  />
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">
                  Mô tả ngắn
                </label>
                <textarea
                  rows={2}
                  placeholder="Mục đích hoặc nguồn lưu trữ..."
                  value={newDeckDesc}
                  onChange={(e) => setNewDeckDesc(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm text-on-surface resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateDeckModal(false)}
                  className="px-5 py-2.5 rounded-full bg-surface-subtle text-accent-forest font-label-md font-bold hover:bg-surface-variant transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-primary-container text-accent-forest font-label-md font-bold hover:bg-accent-electric transition-colors"
                >
                  Tạo bộ từ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD CARD MODAL */}
      {showAddModal && selectedDeck && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-card rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-hairline-border shadow-2xl space-y-4 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-surface-subtle">
              <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                Thêm từ mới vào "{selectedDeck.name}"
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full text-text-muted hover:text-accent-forest flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <form onSubmit={handleManualAddCard} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">Từ vựng *</label>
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
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">Phiên âm IPA</label>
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
                <label className="block text-label-sm font-bold text-accent-forest mb-1">Nghĩa tiếng Việt *</label>
                <input
                  type="text"
                  required
                  placeholder="Có mặt ở khắp mọi nơi..."
                  value={newMeaning}
                  onChange={(e) => setNewMeaning(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">Từ loại</label>
                  <select
                    value={newPos}
                    onChange={(e) => setNewPos(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                  >
                    <option value="noun">Danh từ (n)</option>
                    <option value="verb">Động từ (v)</option>
                    <option value="adj">Tính từ (adj)</option>
                    <option value="adv">Trạng từ (adv)</option>
                    <option value="phrasal">Cụm động từ</option>
                    <option value="idiom">Thành ngữ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-label-sm font-bold text-accent-forest mb-1">Trình độ CEFR</label>
                  <select
                    value={newCefr}
                    onChange={(e) => setNewCefr(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                    <option value="C1">C1</option>
                    <option value="C2">C2</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">Câu ví dụ (EN)</label>
                <input
                  type="text"
                  placeholder="Smartphones have become ubiquitous..."
                  value={newExampleEn}
                  onChange={(e) => setNewExampleEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                />
              </div>

              <div>
                <label className="block text-label-sm font-bold text-accent-forest mb-1">Dịch nghĩa ví dụ (VI)</label>
                <input
                  type="text"
                  placeholder="Điện thoại thông minh đã trở nên phổ biến khắp nơi..."
                  value={newExampleVi}
                  onChange={(e) => setNewExampleVi(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 rounded-full bg-surface-subtle text-accent-forest font-label-md font-bold hover:bg-surface-variant transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-primary-container text-accent-forest font-label-md font-bold hover:bg-accent-electric transition-colors"
                >
                  Lưu thẻ từ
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
            showToast(`Đã cập nhật từ vựng!`);
            setEditingCardId(null);
          }}
        />
      )}

      {/* DELETE CONFIRM MODAL */}
      {deleteConfirmWords.length > 0 && selectedDeck && (
        <DeleteConfirmModal
          isOpen={true}
          onClose={() => setDeleteConfirmWords([])}
          words={deleteConfirmWords}
          deckName={selectedDeck.name}
          onConfirm={() => {
            if (deleteConfirmWords.length === 1) {
              deleteCardFromDeck(selectedDeck.id, deleteConfirmWords[0].id);
              showToast(`Đã xóa từ "${deleteConfirmWords[0].word}"!`);
            } else {
              bulkDeleteCardsFromDeck(
                selectedDeck.id,
                deleteConfirmWords.map((w) => w.id)
              );
              showToast(`Đã xóa ${deleteConfirmWords.length} từ!`);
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
          onImport={(importedCards, duplicateMode) => {
            return bulkImportCardsToDeck(selectedDeck.id, importedCards, duplicateMode);
          }}
        />
      )}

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
