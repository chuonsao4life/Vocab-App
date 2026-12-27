"use client";

import * as React from "react";
import {
  Search,
  Volume2,
  Edit2,
  Trash2,
  Plus,
  Zap,
  RotateCcw,
  CheckSquare,
  Square,
  MinusSquare,
  Sparkles,
  BookOpen,
  Filter,
  Check,
  Flame,
  LayoutGrid,
  Table as TableIcon,
  ChevronDown,
  Tag,
} from "lucide-react";
import { CardItem } from "@/lib/store/use-game-store";
import { soundFX } from "@/lib/audio";
import { getSrsLevelsMetadata } from "@/lib/utils";
import { getCardReviewStatus, getTodayString } from "@/lib/srs-engine";
import { CustomDropdown, DropdownOption } from "@/components/ui/custom-dropdown";
import { useI18n } from "@/lib/i18n";

const POS_FILTER_OPTIONS: DropdownOption[] = [
  { value: "all", label: "Tất cả từ loại" },
  { value: "noun", label: "Danh từ" },
  { value: "verb", label: "Động từ" },
  { value: "adj", label: "Tính từ" },
  { value: "adv", label: "Trạng từ" },
  { value: "phrase", label: "Cụm từ / Thành ngữ" },
];

const CEFR_FILTER_OPTIONS: DropdownOption[] = [
  { value: "all", label: "Tất cả cấp độ" },
  { value: "A1", label: "A1" },
  { value: "A2", label: "A2" },
  { value: "B1", label: "B1" },
  { value: "B2", label: "B2" },
  { value: "C1", label: "C1" },
  { value: "C2", label: "C2" },
];

interface VocabTableProps {
  cards: CardItem[];
  deckName: string;
  onEditCard: (cardId: string) => void;
  onDeleteCard: (card: CardItem) => void;
  onBulkDelete: (cardIds: string[]) => void;
  onBulkResetSrs: (cardIds: string[]) => void;
  onAddSingleWord: () => void;
  onOpenBulkImport: () => void;
  onOpenAiModal: () => void;
  viewMode: "table" | "grid";
  onViewModeChange: (mode: "table" | "grid") => void;
}

export function VocabTable({
  cards,
  deckName,
  onEditCard,
  onDeleteCard,
  onBulkDelete,
  onBulkResetSrs,
  onAddSingleWord,
  onOpenBulkImport,
  onOpenAiModal,
  viewMode,
  onViewModeChange,
}: VocabTableProps) {
  const { locale, bi } = useI18n();
  const srsLevelsMetadata = React.useMemo(() => getSrsLevelsMetadata(locale), [locale]);
  const todayStr = React.useMemo(() => getTodayString(), []);

  const posFilterOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "all", label: bi("All parts of speech", "Tất cả từ loại") },
      { value: "noun", label: bi("Noun", "Danh từ") },
      { value: "verb", label: bi("Verb", "Động từ") },
      { value: "adj", label: bi("Adjective", "Tính từ") },
      { value: "adv", label: bi("Adverb", "Trạng từ") },
      { value: "phrase", label: bi("Phrase / Idiom", "Cụm từ / Thành ngữ") },
    ],
    [bi]
  );

  const cefrFilterOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "all", label: bi("All levels", "Tất cả cấp độ") },
      { value: "A1", label: "A1" },
      { value: "A2", label: "A2" },
      { value: "B1", label: "B1" },
      { value: "B2", label: "B2" },
      { value: "C1", label: "C1" },
      { value: "C2", label: "C2" },
    ],
    [bi]
  );

  // Filter States
  const [searchQuery, setSearchQuery] = React.useState("");
  const [srsFilter, setSrsFilter] = React.useState<"all" | "new" | "learning" | "mastered">("all");
  const [posFilter, setPosFilter] = React.useState<string>("all");
  const [cefrFilter, setCefrFilter] = React.useState<string>("all");

  // Selection State
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());

  // Collect all unique custom column names across cards in this deck
  const customColumnNames = React.useMemo(() => {
    const names: string[] = [];
    const seen = new Set<string>();
    for (const card of cards) {
      if (!card.customFields) continue;
      for (const [k, v] of Object.entries(card.customFields)) {
        const key = k.trim();
        if (!key || !v?.trim()) continue;
        const lower = key.toLowerCase();
        if (!seen.has(lower)) {
          seen.add(lower);
          names.push(key);
        }
      }
    }
    return names;
  }, [cards]);

  // Filter Logic
  const filteredCards = React.useMemo(() => {
    return cards.filter((card) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchWord = card.word.toLowerCase().includes(q);
        const matchMeaning = card.meaning.toLowerCase().includes(q);
        const matchIpa = (card.phoneticIpa || "").toLowerCase().includes(q);
        const matchCustom = card.customFields
          ? Object.values(card.customFields).some((v) => v.toLowerCase().includes(q))
          : false;
        if (!matchWord && !matchMeaning && !matchIpa && !matchCustom) return false;
      }

      // 2. SRS Level Filter
      if (srsFilter === "new" && card.srsLevel !== 0) return false;
      if (srsFilter === "learning" && (card.srsLevel <= 0 || card.srsLevel >= 5)) return false;
      if (srsFilter === "mastered" && card.srsLevel !== 5) return false;

      // 3. Part of Speech Filter
      if (posFilter !== "all") {
        const p = (card.partOfSpeech || "noun").toLowerCase();
        if (posFilter === "phrase") {
          if (!p.includes("phrase") && !p.includes("idiom")) return false;
        } else if (!p.includes(posFilter)) {
          return false;
        }
      }

      // 4. CEFR Filter
      if (cefrFilter !== "all") {
        const c = (card.cefrLevel || "B2").toUpperCase();
        if (c !== cefrFilter.toUpperCase()) return false;
      }

      return true;
    });
  }, [cards, searchQuery, srsFilter, posFilter, cefrFilter]);

  // Bulk Selection Handlers
  const isAllSelected =
    filteredCards.length > 0 && filteredCards.every((c) => selectedIds.has(c.id));
  const isPartiallySelected =
    filteredCards.some((c) => selectedIds.has(c.id)) && !isAllSelected;

  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds(new Set());
    } else {
      const next = new Set<string>();
      filteredCards.forEach((c) => next.add(c.id));
      setSelectedIds(next);
    }
  };

  const handleToggleCardSelect = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = new Set(selectedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedIds(next);
  };

  const handleBulkDeleteClick = () => {
    if (selectedIds.size === 0) return;
    onBulkDelete(Array.from(selectedIds));
    setSelectedIds(new Set());
  };

  const handleBulkResetSrsClick = () => {
    if (selectedIds.size === 0) return;
    onBulkResetSrs(Array.from(selectedIds));
    setSelectedIds(new Set());
  };

  const formatPosBadge = (pos?: string) => {
    if (!pos || !pos.trim()) {
      return { text: "—", bg: "bg-slate-50 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700" };
    }
    const p = pos.toLowerCase().trim();
    if (p.includes("noun") || p === "n") {
      return { text: "noun", bg: "bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200/80" };
    }
    if (p.includes("verb") || p === "v") {
      return { text: "verb", bg: "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200/80" };
    }
    if (p.includes("adj") || p === "a") {
      return { text: "adj", bg: "bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border-purple-200/80" };
    }
    if (p.includes("adv")) {
      return { text: "adv", bg: "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200/80" };
    }
    return { text: p, bg: "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200" };
  };

  return (
    <div className="space-y-4">
      {/* ========================================================================= */}
      {/* 1. TABLE TOOLBAR */}
      {/* ========================================================================= */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3.5">
        {/* Top line: Search & Action Buttons */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder={bi(
                "Search English words, IPA, or definitions...",
                "Tìm kiếm từ tiếng Anh, phiên âm, nghĩa tiếng Việt..."
              )}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder:text-slate-400"
            />
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={onOpenAiModal}
              className="btn-tactile-secondary py-2 px-3 text-xs inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300"
              title={bi("Look up & enrich vocabulary with AI", "Tra cứu & làm giàu từ vựng tự động bằng AI")}
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>{bi("AI Lookup", "Tra AI")}</span>
            </button>

            <button
              onClick={onOpenBulkImport}
              className="py-2 px-3.5 text-xs font-bold rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60 inline-flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <Zap className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{bi("Bulk Import", "Import từ nhanh")}</span>
            </button>

            <button
              onClick={onAddSingleWord}
              className="btn-tactile-primary py-2 px-3.5 text-xs inline-flex items-center gap-1.5"
            >
              <Plus className="h-4 w-4" />
              <span>{bi("Add Word", "Thêm 1 từ")}</span>
            </button>

            {/* View Switcher: Table vs Cards */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl border border-slate-200 dark:border-slate-700 ml-1">
              <button
                onClick={() => onViewModeChange("table")}
                className={`h-7 w-7 rounded-lg flex items-center justify-center transition-all ${
                  viewMode === "table"
                    ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs"
                    : "text-slate-400 hover:text-slate-600"
                }`}
                title={bi("Table view", "Chế độ xem Bảng dữ liệu")}
              >
                <TableIcon className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => onViewModeChange("grid")}
                className={`h-7 w-7 rounded-lg flex items-center justify-center transition-all ${
                  viewMode === "grid"
                    ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs"
                    : "text-slate-400 hover:text-slate-600"
                }`}
                title={bi("Grid card view", "Chế độ xem Thẻ ô lưới")}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom line: Filter Pills */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          {/* SRS Filter Pills */}
          <div className="flex items-center gap-1 flex-wrap">
            <span className="text-[11px] font-bold text-slate-400 mr-1 flex items-center gap-1">
              <Filter className="h-3 w-3" /> {bi("Level:", "Cấp độ:")}
            </span>
            {[
              { id: "all", label: bi("All", "Tất cả") },
              { id: "new", label: bi("New (Lv.0)", "Mới (Lv.0)") },
              { id: "learning", label: bi("Learning (Lv.1-4)", "Đang học (Lv.1-4)") },
              { id: "mastered", label: bi("Mastered (Lv.5)", "Đã thuộc (Lv.5)") },
            ].map((pill) => (
              <button
                key={pill.id}
                onClick={() => setSrsFilter(pill.id as any)}
                className={`py-1 px-2.5 rounded-lg font-medium transition-all ${
                  srsFilter === pill.id
                    ? "bg-indigo-600 text-white font-bold shadow-2xs"
                    : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />

          {/* POS Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400">{bi("POS:", "Từ loại:")}</span>
            <CustomDropdown
              size="sm"
              value={posFilter}
              onChange={setPosFilter}
              options={posFilterOptions}
              className="w-36"
            />
          </div>

          {/* CEFR Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400">CEFR:</span>
            <CustomDropdown
              size="sm"
              value={cefrFilter}
              onChange={setCefrFilter}
              options={cefrFilterOptions}
              className="w-32"
            />
          </div>

          {/* Result Count Indicator */}
          <div className="ml-auto text-[11px] font-mono text-slate-400">
            {bi("Showing ", "Hiển thị ")}
            <strong>{filteredCards.length}</strong> / {cards.length} {bi("words", "từ")}
          </div>
        </div>

        {/* BULK ACTION FLOATING BAR (when words are selected) */}
        {selectedIds.size > 0 && (
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800/80 flex flex-wrap items-center justify-between gap-3 animate-in fade-in slide-in-from-top-1">
            <div className="flex items-center gap-2">
              <span className="h-6 px-2.5 rounded-full bg-indigo-600 text-white font-mono font-bold text-xs flex items-center justify-center shadow-2xs">
                {selectedIds.size}
              </span>
              <span className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
                {bi("words selected", "từ vựng đang được chọn")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleBulkResetSrsClick}
                className="py-1.5 px-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-amber-300 inline-flex items-center gap-1.5 transition-colors shadow-2xs"
                title={bi("Reset selected cards to Level 0 (review today)", "Đặt lại các thẻ đã chọn về Level 0 (Ôn lại ngay hôm nay)")}
              >
                <RotateCcw className="h-3.5 w-3.5 text-amber-500" />
                <span>{bi("Reset to Lv.0", "Đặt lại về Lv.0")}</span>
              </button>

              <button
                type="button"
                onClick={handleBulkDeleteClick}
                className="py-1.5 px-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors shadow-2xs"
                title={bi("Delete selected words", "Xác nhận xóa hàng loạt từ vựng đã chọn")}
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>
                  {bi(`Delete ${selectedIds.size} selected`, `Xóa ${selectedIds.size} từ đã chọn`)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedIds(new Set())}
                className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 px-2 underline"
              >
                {bi("Clear", "Bỏ chọn")}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 2. DATA TABLE VIEW (Primary High-Density View) */}
      {/* ========================================================================= */}
      {viewMode === "table" ? (
        <div className="rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50/90 dark:bg-slate-900/90 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200/90 dark:border-slate-800">
                <tr>
                  {/* Column 1: Checkbox & Index */}
                  <th className="py-3 px-3.5 w-14">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleToggleSelectAll}
                        className="h-4 w-4 rounded text-indigo-600 flex items-center justify-center focus:outline-none"
                        title={isAllSelected ? "Bỏ chọn tất cả" : "Chọn tất cả"}
                      >
                        {isAllSelected ? (
                          <CheckSquare className="h-4 w-4 text-indigo-600 fill-indigo-100 dark:fill-indigo-950" />
                        ) : isPartiallySelected ? (
                          <MinusSquare className="h-4 w-4 text-indigo-600" />
                        ) : (
                          <Square className="h-4 w-4 text-slate-400" />
                        )}
                      </button>
                      <span className="font-mono text-slate-400">#</span>
                    </div>
                  </th>

                  {/* Column 2: Word & Phonetics */}
                  <th className="py-3 px-4 min-w-[180px]">{bi("Word & IPA", "Từ vựng & Phiên âm")}</th>

                  {/* Column 3: POS & CEFR */}
                  <th className="py-3 px-3 min-w-[120px]">{bi("POS & Level", "Từ loại & Cấp độ")}</th>

                  {/* Column 4: Meaning */}
                  <th className="py-3 px-4 min-w-[220px]">{bi("Meaning / Definition", "Nghĩa tiếng Việt")}</th>

                  {/* Column 5: Example */}
                  <th className="py-3 px-4 min-w-[260px] hidden md:table-cell">{bi("Example", "Câu ví dụ")}</th>

                  {/* Dynamic User Custom Columns */}
                  {customColumnNames.map((colName) => (
                    <th
                      key={`th-deck-custom-${colName}`}
                      className="py-3 px-3 min-w-[140px] text-cyan-700 dark:text-cyan-400"
                    >
                      <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <Tag className="h-3 w-3 opacity-80" />
                        <span>{colName}</span>
                      </span>
                    </th>
                  ))}

                  {/* Column 6: SRS Progress */}
                  <th className="py-3 px-3 min-w-[150px]">{bi("Memory Level", "Cấp độ ghi nhớ")}</th>

                  {/* Column 7: Actions */}
                  <th className="py-3 px-3.5 w-24 text-right">{bi("Actions", "Thao tác")}</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 bg-white dark:bg-[#121826]">
                {filteredCards.map((card, idx) => {
                  const isSelected = selectedIds.has(card.id);
                  const posBadge = formatPosBadge(card.partOfSpeech);
                  const cefr = card.cefrLevel || "B2";
                  const srsMeta = srsLevelsMetadata[card.srsLevel] || srsLevelsMetadata[0];
                  const reviewStatus = getCardReviewStatus(card, todayStr, locale);

                  return (
                    <tr
                      key={card.id}
                      onClick={() => onEditCard(card.id)}
                      className={`cursor-pointer transition-colors group ${
                        isSelected
                          ? "bg-indigo-50/70 dark:bg-indigo-950/40"
                          : "hover:bg-indigo-50/40 dark:hover:bg-slate-800/60"
                      }`}
                    >
                      {/* Checkbox & Index */}
                      <td
                        className="py-3 px-3.5 text-center"
                        onClick={(e) => handleToggleCardSelect(card.id, e)}
                      >
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            className="h-4 w-4 rounded text-indigo-600 flex items-center justify-center focus:outline-none"
                          >
                            {isSelected ? (
                              <CheckSquare className="h-4 w-4 text-indigo-600 fill-indigo-100 dark:fill-indigo-950" />
                            ) : (
                              <Square className="h-4 w-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-400" />
                            )}
                          </button>
                          <span className="font-mono text-[11px] text-slate-400">{idx + 1}</span>
                        </div>
                      </td>

                      {/* Word & IPA & TTS Speaker */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          {card.imageUrl && (
                            <div className="h-9 w-9 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 flex-shrink-0">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={card.imageUrl}
                                alt={card.word}
                                className="h-full w-full object-cover"
                              />
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm font-display text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {card.word}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  soundFX.speak(card.word, "en-US");
                                }}
                                className="h-6 w-6 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 text-slate-500 hover:text-indigo-600 transition-colors flex items-center justify-center flex-shrink-0"
                                title="Nghe phát âm bản xứ"
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            {card.phoneticIpa ? (
                              <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">
                                {card.phoneticIpa}
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </td>

                      {/* POS & CEFR Badges */}
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${posBadge.bg}`}
                          >
                            {posBadge.text}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            {cefr}
                          </span>
                        </div>
                      </td>

                      {/* Vietnamese Meaning */}
                      <td className="py-3 px-4">
                        <p className="font-medium text-slate-900 dark:text-slate-100 line-clamp-2 leading-snug">
                          {card.meaning}
                        </p>
                      </td>

                      {/* Example Sentence */}
                      <td className="py-3 px-4 hidden md:table-cell">
                        {card.exampleEn ? (
                          <div className="space-y-0.5">
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 italic line-clamp-2 leading-relaxed">
                              "{card.exampleEn}"
                            </p>
                            {card.exampleVi && (
                              <p className="text-[10px] text-slate-400 line-clamp-1">
                                • {card.exampleVi}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-400 italic text-[11px]">—</span>
                        )}
                      </td>

                      {/* Dynamic User Custom Columns */}
                      {customColumnNames.map((colName) => {
                        const rawVal = card.customFields?.[colName];
                        const val =
                          rawVal !== undefined
                            ? rawVal
                            : Object.entries(card.customFields || {}).find(
                                ([k]) => k.toLowerCase() === colName.toLowerCase()
                              )?.[1];
                        return (
                          <td key={`td-deck-custom-${card.id}-${colName}`} className="py-3 px-3">
                            {val ? (
                              <p
                                className="text-[11px] text-slate-700 dark:text-slate-200 line-clamp-2 leading-snug max-w-[220px]"
                                title={val}
                              >
                                {val}
                              </p>
                            ) : (
                              <span className="text-slate-400 italic text-[11px]">—</span>
                            )}
                          </td>
                        );
                      })}

                      {/* SRS Progress & Review Status */}
                      <td className="py-3 px-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full text-white ${srsMeta.color}`}
                            >
                              Lv.{card.srsLevel}
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium">
                              {srsMeta.name}
                            </span>
                          </div>
                          <div className="pt-0.5">
                            <span
                              className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded-md ${reviewStatus.badgeClass}`}
                            >
                              {reviewStatus.label}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Quick Edit & Delete Actions */}
                      <td className="py-3 px-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onEditCard(card.id);
                            }}
                            className="h-7 w-7 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 flex items-center justify-center transition-colors"
                            title="Chỉnh sửa từ vựng (Click dòng hoặc nút này)"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteCard(card);
                            }}
                            className="h-7 w-7 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center transition-colors"
                            title="Xác nhận xóa từ vựng này"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredCards.length === 0 && (
            <div className="py-16 text-center text-slate-400 space-y-2">
              <BookOpen className="h-8 w-8 mx-auto text-slate-300" />
              <div className="font-bold text-sm text-slate-600 dark:text-slate-300">
                {bi("No vocabulary words match your filters", "Không tìm thấy từ vựng nào phù hợp với bộ lọc")}
              </div>
              <div className="text-xs">
                {bi("Try clearing your search filters or click ", "Thử xóa bộ lọc tìm kiếm hoặc bấm ")}
                <strong>{bi('"Add Word"', '"Thêm 1 từ"')}</strong>
                {bi(" to create a new entry.", " để thêm mới.")}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* GRID / CARDS VIEW (Optional alternative mode) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-in fade-in">
          {filteredCards.map((card) => {
            const srsMeta = srsLevelsMetadata[card.srsLevel] || srsLevelsMetadata[0];
            const reviewStatus = getCardReviewStatus(card, todayStr, locale);
            const isSelected = selectedIds.has(card.id);

            return (
              <div
                key={card.id}
                onClick={() => onEditCard(card.id)}
                className={`rounded-3xl bg-white dark:bg-[#121826] border p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group relative overflow-hidden cursor-pointer ${
                  isSelected
                    ? "border-indigo-500 ring-2 ring-indigo-500/20"
                    : "border-slate-200/90 dark:border-slate-800"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-black font-display text-slate-900 dark:text-white tracking-tight group-hover:text-indigo-600 transition-colors">
                          {card.word}
                        </h3>
                        <button
                          type="button"
                          className="h-7 w-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 text-slate-500 hover:text-emerald-600 transition-colors flex items-center justify-center shadow-2xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            soundFX.speak(card.word, "en-US");
                          }}
                          title="Nghe phát âm bản xứ"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        {card.phoneticIpa ? (
                          <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                            {card.phoneticIpa}
                          </span>
                        ) : null}
                        {card.partOfSpeech ? (
                          <span className="text-[11px] font-mono italic text-slate-400">
                            ({card.partOfSpeech})
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full text-white shadow-2xs ${srsMeta.color}`}
                      >
                        Lv.{card.srsLevel}
                      </span>
                      <button
                        type="button"
                        className="h-7 w-7 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteCard(card);
                        }}
                        title="Xóa từ khỏi bộ"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    {card.imageUrl && (
                      <div className="w-full h-32 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={card.imageUrl}
                          alt={card.word}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-snug">
                      {card.meaning}
                    </p>
                    {card.exampleEn && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 italic line-clamp-2">
                        "{card.exampleEn}"
                      </p>
                    )}
                    {card.customFields && Object.keys(card.customFields).length > 0 && (
                      <div className="pt-1.5 flex flex-wrap gap-1.5">
                        {Object.entries(card.customFields).map(([k, v]) =>
                          v ? (
                            <span
                              key={k}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-200 border border-cyan-200/80 dark:border-cyan-800/70 max-w-full"
                              title={`${k}: ${v}`}
                            >
                              <span className="font-bold shrink-0">{k}:</span>
                              <span className="truncate">{v}</span>
                            </span>
                          ) : null
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">{srsMeta.name}</span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono ${reviewStatus.badgeClass}`}
                  >
                    {reviewStatus.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
