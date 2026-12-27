"use client";

import * as React from "react";
import {
  X,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Check,
  RotateCcw,
  Sparkles,
  BookOpen,
  Tag,
  Plus,
  Trash2,
} from "lucide-react";
import { CardItem } from "@/lib/store/use-game-store";
import { cleanCustomFieldsRecord } from "@/lib/importer/bulk-import-config";
import { soundFX } from "@/lib/audio";
import { getSrsLevelsMetadata } from "@/lib/utils";
import { getTodayString } from "@/lib/srs-engine";
import { ModalPortal } from "@/components/ui/modal-portal";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { WordImagePicker } from "@/components/decks/word-image-picker";
import { useI18n } from "@/lib/i18n";

interface EditWordModalProps {
  isOpen: boolean;
  onClose: () => void;
  cardsList: CardItem[];
  currentCardId: string | null;
  onSelectCardId: (id: string) => void;
  onSaveCard: (cardId: string, updated: Partial<CardItem>) => void;
}

const POS_OPTIONS = [
  { value: "noun", label: "Danh từ" },
  { value: "verb", label: "Động từ" },
  { value: "adj", label: "Tính từ" },
  { value: "adv", label: "Trạng từ" },
  { value: "phrase", label: "Cụm từ" },
  { value: "phrasal", label: "Cụm động từ" },
  { value: "idiom", label: "Thành ngữ" },
];

const CEFR_OPTIONS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export function EditWordModal({
  isOpen,
  onClose,
  cardsList,
  currentCardId,
  onSelectCardId,
  onSaveCard,
}: EditWordModalProps) {
  const { locale, bi } = useI18n();
  const srsLevelsMetadata = React.useMemo(() => getSrsLevelsMetadata(locale), [locale]);
  const posOptions = React.useMemo(
    () => [
      { value: "noun", label: bi("Noun", "Danh từ") },
      { value: "verb", label: bi("Verb", "Động từ") },
      { value: "adj", label: bi("Adjective", "Tính từ") },
      { value: "adv", label: bi("Adverb", "Trạng từ") },
      { value: "phrase", label: bi("Phrase", "Cụm từ") },
      { value: "phrasal", label: bi("Phrasal Verb", "Cụm động từ") },
      { value: "idiom", label: bi("Idiom", "Thành ngữ") },
    ],
    [bi]
  );

  const currentIndex = cardsList.findIndex((c) => c.id === currentCardId);
  const currentCard = currentIndex !== -1 ? cardsList[currentIndex] : null;

  // Form State
  const [word, setWord] = React.useState("");
  const [ipa, setIpa] = React.useState("");
  const [partOfSpeech, setPartOfSpeech] = React.useState("noun");
  const [cefrLevel, setCefrLevel] = React.useState<string>("B2");
  const [meaning, setMeaning] = React.useState("");
  const [exampleEn, setExampleEn] = React.useState("");
  const [exampleVi, setExampleVi] = React.useState("");
  const [imageUrl, setImageUrl] = React.useState("");
  const [customFieldRows, setCustomFieldRows] = React.useState<
    Array<{ id: string; key: string; value: string }>
  >([]);
  const [srsLevel, setSrsLevel] = React.useState<number>(0);
  const [hasSaved, setHasSaved] = React.useState(false);

  // Suggest custom column names already present on other cards in this deck
  const deckCustomColumnNames = React.useMemo(() => {
    const names: string[] = [];
    const seen = new Set<string>();
    for (const c of cardsList) {
      if (!c.customFields) continue;
      for (const key of Object.keys(c.customFields)) {
        const clean = key.trim();
        if (clean && !seen.has(clean.toLowerCase())) {
          seen.add(clean.toLowerCase());
          names.push(clean);
        }
      }
    }
    return names;
  }, [cardsList]);

  // Sync state when currentCard changes
  React.useEffect(() => {
    if (currentCard) {
      setWord(currentCard.word || "");
      setIpa(currentCard.phoneticIpa || "");
      setPartOfSpeech(currentCard.partOfSpeech || "noun");
      setCefrLevel(currentCard.cefrLevel || "B2");
      setMeaning(currentCard.meaning || "");
      setExampleEn(currentCard.exampleEn || "");
      setExampleVi(currentCard.exampleVi || "");
      setImageUrl(currentCard.imageUrl || "");
      setCustomFieldRows(
        Object.entries(currentCard.customFields || {}).map(([key, value], idx) => ({
          id: `cf_${currentCard.id}_${idx}`,
          key,
          value,
        }))
      );
      setSrsLevel(currentCard.srsLevel ?? 0);
      setHasSaved(false);
    }
  }, [currentCard]);

  // Keyboard navigation & shortcuts
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !currentCard) return null;

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < cardsList.length - 1;

  const handlePrev = () => {
    if (hasPrev) {
      onSelectCardId(cardsList[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      onSelectCardId(cardsList[currentIndex + 1].id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!word.trim() || !meaning.trim()) return;

    const rawCustomRecord: Record<string, string> = {};
    for (const row of customFieldRows) {
      if (row.key.trim() && row.value.trim()) {
        rawCustomRecord[row.key.trim()] = row.value.trim();
      }
    }
    const nextCustomFields = cleanCustomFieldsRecord(rawCustomRecord);

    onSaveCard(currentCard.id, {
      word: word.trim(),
      phoneticIpa: ipa.trim() || `/${word.trim()}/`,
      partOfSpeech,
      cefrLevel,
      meaning: meaning.trim(),
      exampleEn: exampleEn.trim(),
      exampleVi: exampleVi.trim(),
      imageUrl: imageUrl.trim() || undefined,
      customFields: nextCustomFields,
      srsLevel,
      // If reset to level 0, make nextReviewDate today
      nextReviewDate: srsLevel === 0 ? getTodayString() : currentCard.nextReviewDate,
    });

    setHasSaved(true);
    setTimeout(() => setHasSaved(false), 2000);
  };

  const handleResetSrs = () => {
    setSrsLevel(0);
    soundFX.playClick();
  };

  return (
    <ModalPortal isOpen={isOpen} onClose={onClose}>
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-7 space-y-5 animate-in zoom-in-95 duration-150 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold font-display text-slate-900 dark:text-white flex items-center gap-2">
                <span>{bi("Edit Word Details", "Chỉnh sửa chi tiết từ vựng")}</span>
                <span className="text-xs font-mono font-medium text-slate-400">
                  ({currentIndex + 1}/{cardsList.length})
                </span>
              </h2>
              <p className="text-[11px] text-slate-500">
                {bi("Update meaning, IPA pronunciation, image, and Spaced Repetition level", "Cập nhật ngữ nghĩa, phiên âm và cấp độ Spaced Repetition")}
              </p>
            </div>
          </div>

          {/* Stepper Navigation & Close */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={handlePrev}
              className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
              title={bi("Previous word (←)", "Xem từ trước (←)")}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{bi("Prev", "Từ trước")}</span>
            </button>

            <button
              type="button"
              disabled={!hasNext}
              onClick={handleNext}
              className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
              title={bi("Next word (→)", "Xem từ tiếp theo (→)")}
            >
              <span className="hidden sm:inline">{bi("Next", "Từ sau")}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="h-8 w-8 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center ml-1 transition-colors"
              title={bi("Close (Esc)", "Đóng (Esc)")}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1: Word & Pronunciation & TTS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {bi("English Word *", "Từ tiếng Anh *")}
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={word}
                  onChange={(e) => setWord(e.target.value)}
                  placeholder="resilient"
                  className="w-full h-10 px-3 pr-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {word && (
                  <button
                    type="button"
                    onClick={() => soundFX.speak(word, "en-US")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 flex items-center justify-center transition-colors"
                    title={bi("Pronounce word", "Phát âm từ này")}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {bi("IPA Pronunciation", "Phiên âm IPA")}
              </label>
              <input
                type="text"
                value={ipa}
                onChange={(e) => setIpa(e.target.value)}
                placeholder="/rɪˈzɪl.jənt/"
                className="w-full h-10 px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono text-emerald-600 dark:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
              />
            </div>
          </div>

          {/* Row 2: Part of Speech & CEFR Level */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {bi("Part of Speech", "Từ loại")}
              </label>
              <CustomDropdown
                value={partOfSpeech}
                onChange={setPartOfSpeech}
                options={posOptions}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {bi("CEFR Level", "Cấp độ CEFR")}
              </label>
              <div className="flex items-center gap-1.5 pt-0.5">
                {CEFR_OPTIONS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setCefrLevel(lvl)}
                    className={`flex-1 py-2 text-xs font-mono font-bold rounded-xl border transition-all ${
                      cefrLevel === lvl
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-indigo-300"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Row 3: Meaning (Required) */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {bi("Meaning / Definition *", "Nghĩa tiếng Việt *")}
            </label>
            <input
              type="text"
              required
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              placeholder={bi("Able to recover quickly from difficult conditions", "kiên cường, có khả năng phục hồi nhanh chóng")}
              className="w-full h-10 px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Row 4: Example EN */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {bi("Example Sentence (EN)", "Câu ví dụ tiếng Anh")}
            </label>
            <textarea
              rows={2}
              value={exampleEn}
              onChange={(e) => setExampleEn(e.target.value)}
              placeholder="Babies are generally far more resilient than new parents imagine."
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 italic"
            />
          </div>

          {/* Row 5: Example VI / Notes */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {bi("Example Translation / Notes", "Dịch câu ví dụ / Ghi chú")}
            </label>
            <input
              type="text"
              value={exampleVi}
              onChange={(e) => setExampleVi(e.target.value)}
              placeholder={bi("Optional translation or personal note...", "Trẻ sơ sinh thường kiên cường hơn nhiều so với cha mẹ tưởng tượng.")}
              className="w-full h-10 px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Row 5.5: Word Illustration Image */}
          <WordImagePicker value={imageUrl} onChange={setImageUrl} />

          {/* Row 5.8: Custom Columns / Fields */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>{bi("Custom Columns", "Các cột tùy chỉnh")}</span>
              </label>
              <button
                type="button"
                onClick={() =>
                  setCustomFieldRows((prev) => [
                    ...prev,
                    { id: `cf_new_${Date.now()}_${prev.length}`, key: "", value: "" },
                  ])
                }
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60 hover:bg-cyan-100 dark:hover:bg-cyan-950 border border-cyan-200 dark:border-cyan-800 transition-colors cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>{bi("Add column", "Thêm cột")}</span>
              </button>
            </div>

            {customFieldRows.length > 0 ? (
              <div className="space-y-2">
                {customFieldRows.map((row) => (
                  <div key={row.id} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={row.key}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomFieldRows((prev) =>
                          prev.map((r) => (r.id === row.id ? { ...r, key: val } : r))
                        );
                      }}
                      placeholder={bi("Column name...", "Tên cột...")}
                      className="w-36 sm:w-44 h-9 px-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-cyan-800 dark:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <input
                      type="text"
                      value={row.value}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomFieldRows((prev) =>
                          prev.map((r) => (r.id === row.id ? { ...r, value: val } : r))
                        );
                      }}
                      placeholder={bi("Value...", "Giá trị...")}
                      className="flex-1 h-9 px-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setCustomFieldRows((prev) => prev.filter((r) => r.id !== row.id))
                      }
                      className="h-9 w-9 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                      title={bi("Remove field", "Xóa cột này")}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-slate-400">
                {bi(
                  "No custom columns on this card yet (e.g. Synonyms, Collocation, Note).",
                  "Thẻ này chưa có cột tùy chỉnh nào (VD: Đồng nghĩa, Collocation, Ghi chú)."
                )}
              </p>
            )}

            {deckCustomColumnNames.filter(
              (name) => !customFieldRows.some((r) => r.key.trim().toLowerCase() === name.toLowerCase())
            ).length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] text-slate-400">
                  {bi("From this deck:", "Có sẵn trong bộ:")}
                </span>
                {deckCustomColumnNames
                  .filter(
                    (name) =>
                      !customFieldRows.some((r) => r.key.trim().toLowerCase() === name.toLowerCase())
                  )
                  .map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() =>
                        setCustomFieldRows((prev) => [
                          ...prev,
                          { id: `cf_sug_${Date.now()}_${name}`, key: name, value: "" },
                        ])
                      }
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white dark:bg-slate-800 border border-cyan-200 dark:border-cyan-800 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-950/50 transition-colors cursor-pointer"
                    >
                      <Plus className="h-2.5 w-2.5" />
                      <span>{name}</span>
                    </button>
                  ))}
              </div>
            )}
          </div>

          {/* Row 6: SRS Leitner Level & Override */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {bi("SRS Memory Level", "Cấp độ nhớ SRS")}
              </label>
              <button
                type="button"
                onClick={handleResetSrs}
                className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-700 inline-flex items-center gap-1 transition-colors"
                title={bi("Reset card to Level 0 to review today", "Đặt lại thẻ về Level 0 để ôn tập ngay hôm nay")}
              >
                <RotateCcw className="h-3 w-3" />
                <span>{bi("Reset to Lv.0 (Review again)", "Đặt lại về Lv.0 (Ôn lại từ đầu)")}</span>
              </button>
            </div>

            <div className="grid grid-cols-6 gap-1.5">
              {srsLevelsMetadata.map((meta) => {
                const isSelected = srsLevel === meta.level;
                return (
                  <button
                    key={meta.level}
                    type="button"
                    onClick={() => setSrsLevel(meta.level)}
                    className={`py-2 px-1 rounded-xl text-center border transition-all ${
                      isSelected
                        ? `${meta.color} text-white font-bold shadow-sm scale-102`
                        : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                    }`}
                  >
                    <div className="text-[11px] font-mono font-bold">Lv.{meta.level}</div>
                    <div className="text-[9px] opacity-80 truncate">{meta.interval}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="text-[11px] text-slate-400">
              {hasSaved ? (
                <span className="text-emerald-600 dark:text-emerald-400 font-bold inline-flex items-center gap-1 animate-in fade-in">
                  <Check className="h-3.5 w-3.5" />
                  {bi("Changes saved!", "Đã lưu thay đổi thành công!")}
                </span>
              ) : (
                <span>
                  {bi("Press ", "Nhấn ")}
                  <strong>Enter</strong>
                  {bi(" to save changes", " để lưu thay đổi")}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="btn-tactile-secondary py-2.5 px-4 text-xs font-semibold"
              >
                {bi("Close", "Đóng")}
              </button>
              <button
                type="submit"
                className="btn-tactile-primary py-2.5 px-5 text-xs inline-flex items-center gap-1.5"
              >
                <Check className="h-3.5 w-3.5" />
                <span>{bi("Save Changes", "Lưu thay đổi")}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </ModalPortal>
  );
}
