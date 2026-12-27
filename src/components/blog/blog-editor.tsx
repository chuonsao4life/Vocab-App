"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  Image as ImageIcon,
  Layers,
  Link2,
  Loader2,
  PenLine,
  Plus,
  Save,
  Sparkles,
  Tag,
  Trash2,
  Upload,
  Zap,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useSrsSaver, getActiveStudyDecks } from "@/lib/store/use-srs-saver";
import { uploadBlogCoverImage } from "@/lib/supabase/storage";
import { createBlogPost, updateBlogPost } from "@/lib/supabase/blog";
import type { BlogPost, BlogVocabItem } from "@/lib/blog/types";
import {
  filterVocabPresentInContent,
  isVocabPresentInContent,
  normalizeVocabKey,
} from "@/lib/blog/highlight-vocab";
import { BlogVocabText } from "@/components/blog/blog-vocab-text";
import { SmartBulkImportModal } from "@/components/decks/smart-bulk-import-modal";
import { CustomDropdown, DropdownOption } from "@/components/ui/custom-dropdown";
import { useI18n } from "@/lib/i18n";

interface BlogEditorProps {
  mode: "create" | "edit";
  initialPost?: BlogPost;
}

const MAX_COVER_DIMENSION = 1600;
const MAX_COVER_INPUT_BYTES = 10 * 1024 * 1024;

const SUGGESTED_TAGS = ["IELTS", "Giao tiếp", "Business", "Daily Life", "Academic", "Phrasal Verbs"];

async function compressCoverImage(
  file: File
): Promise<{ blob: Blob; dataUrl: string; outputName: string }> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode this image file."));
      el.src = objectUrl;
    });

    let { width, height } = img;
    if (width > MAX_COVER_DIMENSION || height > MAX_COVER_DIMENSION) {
      const ratio = Math.min(MAX_COVER_DIMENSION / width, MAX_COVER_DIMENSION / height);
      width = Math.max(1, Math.round(width * ratio));
      height = Math.max(1, Math.round(height * ratio));
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas is not supported in this browser.");
    ctx.drawImage(img, 0, 0, width, height);

    let mimeType = "image/webp";
    let ext = "webp";
    let dataUrl = canvas.toDataURL(mimeType, 0.88);
    if (!dataUrl.startsWith("data:image/webp")) {
      mimeType = "image/jpeg";
      ext = "jpg";
      dataUrl = canvas.toDataURL(mimeType, 0.9);
    }

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (res) => (res ? resolve(res) : reject(new Error("Failed to compress image."))),
        mimeType,
        0.88
      );
    });

    const baseName = file.name.replace(/\.[^.]+$/, "") || "blog-cover";
    return { blob, dataUrl, outputName: `${baseName}.${ext}` };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function BlogEditor({ mode, initialPost }: BlogEditorProps) {
  const router = useRouter();
  const { user, profile } = useAuth();
  const { decks, enrolledLibraryDeckIds = [] } = useSrsSaver();
  const { bi } = useI18n();

  const activeDecks = React.useMemo(
    () => getActiveStudyDecks(decks, enrolledLibraryDeckIds),
    [decks, enrolledLibraryDeckIds]
  );

  // Post Form State
  const [title, setTitle] = React.useState(initialPost?.title || "");
  const [level, setLevel] = React.useState(initialPost?.level || "B1 - B2");
  const [tagsInput, setTagsInput] = React.useState(
    initialPost?.tags?.length ? initialPost.tags.join(", ") : ""
  );
  const [sourceDeckName, setSourceDeckName] = React.useState(initialPost?.sourceDeckName || "");
  const [coverImageUrl, setCoverImageUrl] = React.useState(initialPost?.coverImageUrl || "");
  const [coverInputMode, setCoverInputMode] = React.useState<"upload" | "url">("upload");
  const [coverUrlDraft, setCoverUrlDraft] = React.useState(
    initialPost?.coverImageUrl && !initialPost.coverImageUrl.startsWith("data:")
      ? initialPost.coverImageUrl
      : ""
  );
  const [uploadingCover, setUploadingCover] = React.useState(false);
  const [coverError, setCoverError] = React.useState<string | null>(null);
  const coverFileInputRef = React.useRef<HTMLInputElement | null>(null);

  const [content, setContent] = React.useState(initialPost?.content || "");
  const [contentTab, setContentTab] = React.useState<"write" | "preview">("write");

  // Attached Vocab State
  const [vocabItems, setVocabItems] = React.useState<BlogVocabItem[]>(
    initialPost?.vocabItems || []
  );
  const [selectedImportDeckId, setSelectedImportDeckId] = React.useState<string>(
    activeDecks[0]?.id || ""
  );
  const [showBulkModal, setShowBulkModal] = React.useState(false);
  const [vocabNotice, setVocabNotice] = React.useState<{
    tone: "success" | "warning";
    text: string;
  } | null>(null);

  // Quick Manual Add Word Form
  const [manualWord, setManualWord] = React.useState("");
  const [manualMeaning, setManualMeaning] = React.useState("");
  const [manualIpa, setManualIpa] = React.useState("");
  const [manualPos, setManualPos] = React.useState("");
  const [manualExampleEn, setManualExampleEn] = React.useState("");
  const [showManualForm, setShowManualForm] = React.useState(false);

  // Submit State
  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!selectedImportDeckId && activeDecks.length > 0) {
      setSelectedImportDeckId(activeDecks[0].id);
    }
  }, [activeDecks, selectedImportDeckId]);

  // Live check which attached words actually appear in `content`
  const liveMatchResult = React.useMemo(
    () => filterVocabPresentInContent(content, vocabItems),
    [content, vocabItems]
  );

  const matchedWordKeySet = React.useMemo(
    () => new Set(liveMatchResult.matched.map((v) => normalizeVocabKey(v.word))),
    [liveMatchResult.matched]
  );

  const levelOptions: DropdownOption[] = React.useMemo(
    () => [
      { value: "A1 - A2", label: "A1 - A2" },
      { value: "B1 - B2", label: "B1 - B2" },
      { value: "C1 - C2", label: "C1 - C2" },
      { value: "IELTS 7.5+", label: "IELTS 7.5+" },
      { value: "TOEIC 850+", label: "TOEIC 850+" },
      { value: "Giao tiếp", label: bi("Daily Speaking", "Giao tiếp") },
    ],
    [bi]
  );

  const deckImportOptions: DropdownOption[] = React.useMemo(
    () =>
      activeDecks.map((d) => ({
        value: d.id,
        label: d.name,
        badge: `${d.cards.length}`,
      })),
    [activeDecks]
  );

  const parsedTags = React.useMemo(
    () =>
      tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 6),
    [tagsInput]
  );

  const handleToggleSuggestedTag = (tag: string) => {
    const exists = parsedTags.some((t) => t.toLowerCase() === tag.toLowerCase());
    if (exists) {
      const next = parsedTags.filter((t) => t.toLowerCase() !== tag.toLowerCase());
      setTagsInput(next.join(", "));
    } else if (parsedTags.length < 6) {
      setTagsInput([...parsedTags, tag].join(", "));
    }
  };

  // Cover Image Upload
  const handleCoverFileChange = async (file: File) => {
    setCoverError(null);
    if (!file.type.startsWith("image/")) {
      setCoverError(bi("Please select an image file.", "Vui lòng chọn tệp hình ảnh."));
      return;
    }
    if (file.size > MAX_COVER_INPUT_BYTES) {
      setCoverError(bi("Image too large (max 10 MB).", "Ảnh quá lớn (tối đa 10 MB)."));
      return;
    }

    setUploadingCover(true);
    try {
      const { blob, dataUrl, outputName } = await compressCoverImage(file);
      if (user?.id) {
        try {
          const uploaded = await uploadBlogCoverImage(user.id, blob, outputName);
          setCoverImageUrl(uploaded.publicUrl);
          setCoverUrlDraft(uploaded.publicUrl);
        } catch (uploadErr) {
          // Fallback to compressed dataUrl if storage bucket hasn't been created yet
          console.warn("Blog cover upload fell back to inline preview:", uploadErr);
          setCoverImageUrl(dataUrl);
          setCoverError(
            bi(
              "Could not upload to Supabase Storage (check migration 007). Using compressed local preview instead.",
              "Chưa upload được lên bucket blog-images (kiểm tra migration 007). Tạm dùng ảnh nén trực tiếp."
            )
          );
        }
      } else {
        setCoverImageUrl(dataUrl);
      }
    } catch (err) {
      setCoverError(
        err instanceof Error
          ? err.message
          : bi("Could not process image.", "Không thể xử lý hình ảnh.")
      );
    } finally {
      setUploadingCover(false);
    }
  };

  const handleApplyCoverUrl = () => {
    const trimmed = coverUrlDraft.trim();
    setCoverError(null);
    if (!trimmed) {
      setCoverImageUrl("");
      return;
    }
    if (!/^https?:\/\//i.test(trimmed)) {
      setCoverError(
        bi("Image URL must start with http:// or https://", "Link ảnh phải bắt đầu bằng http:// hoặc https://")
      );
      return;
    }
    setCoverImageUrl(trimmed);
  };

  // Helper: merge incoming vocab items AFTER auto-filtering out words not present in `content`
  const mergeMatchingVocabItems = (
    incoming: BlogVocabItem[],
    duplicateMode: "skip" | "overwrite" | "keep_both" = "skip"
  ): { addedCount: number; updatedCount: number; skippedNotInText: number; skippedDuplicate: number } => {
    if (!content.trim()) {
      setVocabNotice({
        tone: "warning",
        text: bi(
          "Please write or paste your article content first so we can automatically keep only words that appear in the text.",
          "Hãy nhập nội dung bài viết trước để hệ thống tự lọc và bỏ qua các từ không xuất hiện trong đoạn văn."
        ),
      });
      return {
        addedCount: 0,
        updatedCount: 0,
        skippedNotInText: incoming.length,
        skippedDuplicate: 0,
      };
    }

    const { matched, skipped } = filterVocabPresentInContent(content, incoming);
    let addedCount = 0;
    let updatedCount = 0;
    let skippedDuplicate = 0;

    setVocabItems((prev) => {
      const next = [...prev];
      for (const item of matched) {
        const key = normalizeVocabKey(item.word);
        const existingIdx = next.findIndex((c) => normalizeVocabKey(c.word) === key);
        if (existingIdx !== -1) {
          if (duplicateMode === "overwrite") {
            next[existingIdx] = item;
            updatedCount++;
          } else if (duplicateMode === "keep_both") {
            next.push(item);
            addedCount++;
          } else {
            skippedDuplicate++;
          }
        } else {
          next.push(item);
          addedCount++;
        }
      }
      return next;
    });

    return {
      addedCount,
      updatedCount,
      skippedNotInText: skipped.length,
      skippedDuplicate,
    };
  };

  const handleImportFromMyDeck = () => {
    const deck = activeDecks.find((d) => d.id === selectedImportDeckId);
    if (!deck) return;

    if (!content.trim()) {
      setVocabNotice({
        tone: "warning",
        text: bi(
          "Write your article text first — words not found in the text will be automatically skipped.",
          "Hãy viết nội dung bài trước — hệ thống sẽ chỉ lấy các từ có xuất hiện trong bài và bỏ qua phần còn lại."
        ),
      });
      return;
    }

    const deckVocab: BlogVocabItem[] = deck.cards.map((c) => ({
      word: c.word,
      phoneticIpa: c.phoneticIpa || "",
      meaning: c.meaning,
      partOfSpeech: c.partOfSpeech,
      cefrLevel: c.cefrLevel,
      exampleEn: c.exampleEn,
      exampleVi: c.exampleVi,
      imageUrl: c.imageUrl,
      customFields: c.customFields,
    }));

    const res = mergeMatchingVocabItems(deckVocab, "skip");
    if (!sourceDeckName.trim()) {
      setSourceDeckName(deck.name);
    }

    if (res.addedCount > 0) {
      setVocabNotice({
        tone: "success",
        text: bi(
          `Attached ${res.addedCount} matching words from "${deck.name}"` +
            (res.skippedNotInText > 0
              ? ` (skipped ${res.skippedNotInText} words not found in the article).`
              : "."),
          `Đã đính kèm ${res.addedCount} từ khớp trong bài từ bộ "${deck.name}"` +
            (res.skippedNotInText > 0
              ? ` (đã tự bỏ qua ${res.skippedNotInText} từ không có trong đoạn).`
              : ".")
        ),
      });
    } else {
      setVocabNotice({
        tone: "warning",
        text: bi(
          `No new matching words found from "${deck.name}" (${res.skippedNotInText} words not in text${
            res.skippedDuplicate > 0 ? `, ${res.skippedDuplicate} already attached` : ""
          }).`,
          `Không có từ mới nào khớp từ bộ "${deck.name}" (${res.skippedNotInText} từ không có trong đoạn${
            res.skippedDuplicate > 0 ? `, ${res.skippedDuplicate} từ đã đính kèm` : ""
          }).`
        ),
      });
    }
  };

  const handleBulkImportVocab = (
    cards: Array<{
      word: string;
      phoneticIpa: string;
      meaning: string;
      partOfSpeech?: string;
      cefrLevel?: string;
      exampleEn?: string;
      exampleVi?: string;
      imageUrl?: string;
      customFields?: Record<string, string>;
    }>,
    duplicateMode: "skip" | "overwrite" | "keep_both"
  ) => {
    const incoming: BlogVocabItem[] = cards.map((c) => ({
      word: c.word,
      phoneticIpa: c.phoneticIpa || "",
      meaning: c.meaning,
      partOfSpeech: c.partOfSpeech,
      cefrLevel: c.cefrLevel,
      exampleEn: c.exampleEn,
      exampleVi: c.exampleVi,
      imageUrl: c.imageUrl,
      customFields: c.customFields,
    }));

    const res = mergeMatchingVocabItems(incoming, duplicateMode);
    if (res.addedCount > 0 || res.updatedCount > 0) {
      setVocabNotice({
        tone: "success",
        text: bi(
          `Bulk import: attached ${res.addedCount} new${
            res.updatedCount > 0 ? `, updated ${res.updatedCount}` : ""
          } matching words` +
            (res.skippedNotInText > 0
              ? ` (skipped ${res.skippedNotInText} words not found in article).`
              : "."),
          `Bulk Import: đã thêm ${res.addedCount} từ mới${
            res.updatedCount > 0 ? `, cập nhật ${res.updatedCount} từ` : ""
          } khớp trong bài` +
            (res.skippedNotInText > 0
              ? ` (tự bỏ qua ${res.skippedNotInText} từ không xuất hiện trong đoạn).`
              : ".")
        ),
      });
    } else if (content.trim()) {
      setVocabNotice({
        tone: "warning",
        text: bi(
          `Skipped ${res.skippedNotInText} words that do not appear in the article content.`,
          `Đã bỏ qua ${res.skippedNotInText} từ vì không xuất hiện trong nội dung bài viết.`
        ),
      });
    }

    return {
      addedCount: res.addedCount,
      updatedCount: res.updatedCount,
      skippedCount: res.skippedNotInText + res.skippedDuplicate,
    };
  };

  const handleAddManualWord = () => {
    const w = manualWord.trim();
    const m = manualMeaning.trim();
    if (!w || !m) return;

    const candidate: BlogVocabItem = {
      word: w,
      meaning: m,
      phoneticIpa: manualIpa.trim(),
      partOfSpeech: manualPos.trim() || undefined,
      exampleEn: manualExampleEn.trim() || undefined,
    };

    if (!content.trim()) {
      setVocabNotice({
        tone: "warning",
        text: bi(
          "Please write your article content first before attaching vocabulary.",
          "Hãy nhập nội dung bài viết trước khi thêm từ vựng đính kèm."
        ),
      });
      return;
    }

    if (!isVocabPresentInContent(content, candidate)) {
      setVocabNotice({
        tone: "warning",
        text: bi(
          `Skipped "${w}" because it does not appear in your article text.`,
          `Đã bỏ qua từ "${w}" vì từ này chưa xuất hiện trong nội dung bài viết.`
        ),
      });
      return;
    }

    const key = normalizeVocabKey(w);
    if (vocabItems.some((item) => normalizeVocabKey(item.word) === key)) {
      setVocabNotice({
        tone: "warning",
        text: bi(`"${w}" is already attached.`, `Từ "${w}" đã có trong danh sách đính kèm.`),
      });
      return;
    }

    setVocabItems((prev) => [...prev, candidate]);
    setManualWord("");
    setManualMeaning("");
    setManualIpa("");
    setManualPos("");
    setManualExampleEn("");
    setVocabNotice({
      tone: "success",
      text: bi(`Attached "${w}" to this post.`, `Đã đính kèm từ "${w}" vào bài viết.`),
    });
  };

  const handleRemoveUnmatchedVocab = () => {
    const skippedCount = liveMatchResult.skipped.length;
    setVocabItems(liveMatchResult.matched);
    setVocabNotice({
      tone: "success",
      text: bi(
        `Removed ${skippedCount} words not found in the article.`,
        `Đã dọn bỏ ${skippedCount} từ không xuất hiện trong đoạn văn.`
      ),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle) {
      setSubmitError(bi("Please enter a post title.", "Vui lòng nhập tiêu đề bài viết."));
      return;
    }
    if (!cleanContent) {
      setSubmitError(bi("Please enter the article content.", "Vui lòng nhập nội dung bài viết."));
      return;
    }
    if (!user) {
      router.push("/login?next=%2Fblog%2Fnew");
      return;
    }

    // Final safeguard: keep ONLY vocabulary words actually present in the article content
    const { matched: finalMatchedVocab } = filterVocabPresentInContent(cleanContent, vocabItems);

    const authorName =
      profile?.display_name || user.email?.split("@")[0] || "Vocab Learner";

    setSubmitting(true);
    const payload = {
      title: cleanTitle,
      content: cleanContent,
      coverImageUrl: coverImageUrl.trim() || undefined,
      level,
      tags: parsedTags,
      sourceDeckName: sourceDeckName.trim() || cleanTitle,
      vocabItems: finalMatchedVocab,
    };

    const res =
      mode === "edit" && initialPost
        ? await updateBlogPost(initialPost.id, payload)
        : await createBlogPost(user.id, authorName, payload);

    setSubmitting(false);

    if (!res.post || res.error) {
      setSubmitError(
        res.error ||
          bi(
            "Could not save post. Make sure migration 007_vocab_blog.sql has been applied.",
            "Không thể lưu bài viết. Hãy kiểm tra migration 007_vocab_blog.sql đã được chạy trên Supabase."
          )
      );
      return;
    }

    router.push(`/blog/${res.post.id}`);
  };

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-margin py-6 sm:py-8 space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <Link
          href={mode === "edit" && initialPost ? `/blog/${initialPost.id}` : "/blog"}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{bi("Back", "Quay lại")}</span>
        </Link>

        <h1 className="text-base sm:text-lg font-extrabold font-display text-slate-900 dark:text-white">
          {mode === "edit"
            ? bi("Edit Blog Post", "Chỉnh sửa bài viết")
            : bi("Write Post & Share Vocabulary", "Viết bài & chia sẻ bộ từ")}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Post Metadata, Cover Image & Content */}
        <div className="lg:col-span-7 space-y-5">
          {/* Card 1: Title, Level, Tags */}
          <div className="rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {bi("Post Title *", "Tiêu đề bài viết *")}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={bi(
                  "e.g. 10 Essential IELTS Words About Urban Ecology",
                  "VD: 10 từ vựng IELTS chủ đề Đô thị xanh qua câu chuyện ngắn"
                )}
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {bi("Target Level", "Trình độ mục tiêu")}
                </label>
                <CustomDropdown value={level} onChange={setLevel} options={levelOptions} />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {bi("Tags (comma separated)", "Thẻ chủ đề (cách nhau dấu phẩy)")}
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="IELTS, Environment, Speaking"
                  className="w-full h-10 px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Quick Suggested Tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-slate-400 mr-0.5">
                {bi("Quick tags:", "Gợi ý:")}
              </span>
              {SUGGESTED_TAGS.map((tag) => {
                const active = parsedTags.some((t) => t.toLowerCase() === tag.toLowerCase());
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleToggleSuggestedTag(tag)}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                      active
                        ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-700 dark:text-emerald-300"
                        : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-slate-300"
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card 2: Cover Illustration Image (1 image) */}
          <div className="rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-3 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
                <ImageIcon className="h-4 w-4 text-emerald-600" />
                <span>{bi("Cover Illustration Image", "Ảnh bìa minh họa bài viết")}</span>
              </label>

              <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setCoverInputMode("upload")}
                  className={`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    coverInputMode === "upload"
                      ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs"
                      : "text-slate-500"
                  }`}
                >
                  <Upload className="h-3 w-3" />
                  <span>{bi("Upload", "Tải ảnh")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCoverInputMode("url")}
                  className={`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    coverInputMode === "url"
                      ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs"
                      : "text-slate-500"
                  }`}
                >
                  <Link2 className="h-3 w-3" />
                  <span>URL</span>
                </button>
              </div>
            </div>

            {coverImageUrl ? (
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 p-2.5 flex justify-center group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coverImageUrl}
                  alt="Cover preview"
                  className="w-auto max-w-full max-h-[420px] h-auto object-contain rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => {
                    setCoverImageUrl("");
                    setCoverUrlDraft("");
                  }}
                  className="absolute top-3 right-3 px-2.5 py-1.5 rounded-xl bg-slate-950/75 hover:bg-rose-600 text-white text-[11px] font-bold inline-flex items-center gap-1 backdrop-blur-md transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{bi("Remove", "Xóa ảnh")}</span>
                </button>
              </div>
            ) : coverInputMode === "upload" ? (
              <div
                onClick={() => coverFileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) void handleCoverFileChange(file);
                }}
                className="rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-400 bg-slate-50/70 dark:bg-slate-900/50 p-6 text-center cursor-pointer transition-colors space-y-1.5"
              >
                <input
                  ref={coverFileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleCoverFileChange(file);
                    e.target.value = "";
                  }}
                />
                {uploadingCover ? (
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{bi("Compressing & uploading image...", "Đang nén và tải ảnh lên...")}</span>
                  </div>
                ) : (
                  <>
                    <Upload className="h-6 w-6 mx-auto text-slate-400" />
                    <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      {bi("Click or drag an illustration image here", "Nhấp hoặc kéo thả ảnh minh họa vào đây")}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {bi("JPG, PNG, WebP (auto-compressed for fast loading)", "JPG, PNG, WebP (tự nén nhẹ để tải cực nhanh)")}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={coverUrlDraft}
                  onChange={(e) => setCoverUrlDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleApplyCoverUrl();
                    }
                  }}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 h-10 px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={handleApplyCoverUrl}
                  className="btn-tactile-secondary h-10 px-4 text-xs font-bold"
                >
                  {bi("Use URL", "Dùng ảnh")}
                </button>
              </div>
            )}

            {coverError && (
              <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400 flex items-center gap-1">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{coverError}</span>
              </p>
            )}
          </div>

          {/* Card 3: Article Content + Live Highlight Preview */}
          <div className="rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {bi("Article Content *", "Nội dung bài viết *")}
              </label>

              <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setContentTab("write")}
                  className={`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    contentTab === "write"
                      ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs"
                      : "text-slate-500"
                  }`}
                >
                  <PenLine className="h-3 w-3" />
                  <span>{bi("Write", "Soạn bài")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setContentTab("preview")}
                  className={`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    contentTab === "preview"
                      ? "bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-2xs"
                      : "text-slate-500"
                  }`}
                >
                  <Eye className="h-3 w-3" />
                  <span>
                    {bi("Preview Highlight", "Xem highlight")} ({liveMatchResult.totalOccurrences})
                  </span>
                </button>
              </div>
            </div>

            {contentTab === "write" ? (
              <textarea
                required
                rows={12}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={bi(
                  "Write your short story, passage, or study note here...\n\nTip: Write the passage first, then attach words from your deck or Bulk Import — any word not found in this passage will be automatically skipped.",
                  "Viết đoạn văn ngắn, câu chuyện hoặc ghi chú học tiếng Anh vào đây...\n\nMẹo: Nhập nội dung bài trước rồi nạp từ từ Kho từ hoặc Bulk Import — các từ không xuất hiện trong đoạn văn sẽ tự động được bỏ qua."
                )}
                className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm leading-relaxed text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-y min-h-[260px]"
              />
            ) : (
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 min-h-[260px]">
                {content.trim() ? (
                  <BlogVocabText
                    content={content}
                    vocabItems={liveMatchResult.matched}
                    interactive={false}
                  />
                ) : (
                  <p className="text-xs text-slate-400 italic">
                    {bi("Nothing to preview yet.", "Chưa có nội dung để xem trước.")}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Attached Vocabulary Deck */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 p-5 space-y-4 shadow-xs">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold font-display text-slate-900 dark:text-white flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-emerald-600" />
                  <span>{bi("Attached Vocabulary", "Bộ từ vựng đính kèm")}</span>
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {bi(
                    "Only words appearing in the article text are kept; unmatched words are automatically skipped.",
                    "Chỉ giữ các từ có xuất hiện trong bài viết; từ không có trong đoạn sẽ tự động bỏ qua."
                  )}
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shrink-0">
                {liveMatchResult.matched.length} {bi("matched", "khớp")}
              </span>
            </div>

            {/* Suggested Deck Name when readers clone */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block">
                {bi("Deck name (shown when readers pull)", "Tên bộ từ gợi ý (khi người xem kéo về)")}
              </label>
              <input
                type="text"
                value={sourceDeckName}
                onChange={(e) => setSourceDeckName(e.target.value)}
                placeholder={title || bi("Defaults to post title...", "Mặc định lấy theo tiêu đề bài...")}
                className="w-full h-9 px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Source 1: Import matching words from existing Deck */}
            {activeDecks.length > 0 && (
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2">
                <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{bi("Pull matching words from My Decks", "Nạp từ khớp từ Kho từ của tôi")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CustomDropdown
                    size="sm"
                    value={selectedImportDeckId}
                    onChange={setSelectedImportDeckId}
                    options={deckImportOptions}
                    className="flex-1 min-w-0"
                  />
                  <button
                    type="button"
                    onClick={handleImportFromMyDeck}
                    className="h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors shrink-0 cursor-pointer"
                  >
                    {bi("Attach", "Nạp từ")}
                  </button>
                </div>
              </div>
            )}

            {/* Source 2 & 3 Buttons: Bulk Import & Manual Add */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!content.trim()) {
                    setVocabNotice({
                      tone: "warning",
                      text: bi(
                        "Write your article content first so Bulk Import can automatically skip words not in the text.",
                        "Hãy nhập nội dung bài viết trước để Bulk Import tự động bỏ qua các từ không có trong đoạn."
                      ),
                    });
                    return;
                  }
                  setShowBulkModal(true);
                }}
                className="py-2 px-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Zap className="h-3.5 w-3.5" />
                <span>{bi("Bulk Import", "Bulk Import")}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowManualForm((prev) => !prev)}
                className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{bi("Add 1 word", "Thêm 1 từ")}</span>
              </button>
            </div>

            {/* Inline Manual Add Form */}
            {showManualForm && (
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2 animate-in fade-in">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={manualWord}
                    onChange={(e) => setManualWord(e.target.value)}
                    placeholder={bi("Word *", "Từ tiếng Anh *")}
                    className="h-8 px-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    type="text"
                    value={manualMeaning}
                    onChange={(e) => setManualMeaning(e.target.value)}
                    placeholder={bi("Meaning *", "Nghĩa tiếng Việt *")}
                    className="h-8 px-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={manualIpa}
                    onChange={(e) => setManualIpa(e.target.value)}
                    placeholder="/ipa/"
                    className="h-8 px-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-emerald-600 dark:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    type="text"
                    value={manualPos}
                    onChange={(e) => setManualPos(e.target.value)}
                    placeholder="noun / verb / adj"
                    className="h-8 px-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <input
                  type="text"
                  value={manualExampleEn}
                  onChange={(e) => setManualExampleEn(e.target.value)}
                  placeholder={bi("Example sentence (optional)", "Câu ví dụ (tùy chọn)")}
                  className="w-full h-8 px-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <div className="flex justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowManualForm(false)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {bi("Close", "Đóng")}
                  </button>
                  <button
                    type="button"
                    disabled={!manualWord.trim() || !manualMeaning.trim()}
                    onClick={handleAddManualWord}
                    className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold disabled:opacity-40 cursor-pointer"
                  >
                    {bi("Add word", "Thêm từ")}
                  </button>
                </div>
              </div>
            )}

            {/* Auto-filter feedback banner */}
            {vocabNotice && (
              <div
                className={`p-2.5 rounded-xl text-[11px] font-medium flex items-start gap-2 border ${
                  vocabNotice.tone === "success"
                    ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200"
                    : "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200"
                }`}
              >
                {vocabNotice.tone === "success" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <span>{vocabNotice.text}</span>
              </div>
            )}

            {/* Warning if author edited content and some attached words are no longer present */}
            {liveMatchResult.skipped.length > 0 && (
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2">
                <span>
                  {bi(
                    `${liveMatchResult.skipped.length} attached words are not in the article and will be skipped on publish.`,
                    `${liveMatchResult.skipped.length} từ hiện không có trong bài và sẽ tự bỏ qua khi đăng.`
                  )}
                </span>
                <button
                  type="button"
                  onClick={handleRemoveUnmatchedVocab}
                  className="px-2 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold shrink-0 cursor-pointer"
                >
                  {bi("Clean up", "Dọn ngay")}
                </button>
              </div>
            )}

            {/* Attached Words List */}
            {vocabItems.length > 0 ? (
              <div className="max-h-72 overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                {vocabItems.map((item, idx) => {
                  const isMatched = matchedWordKeySet.has(normalizeVocabKey(item.word));
                  const customCount = item.customFields
                    ? Object.keys(item.customFields).length
                    : 0;
                  return (
                    <div
                      key={`${item.word}-${idx}`}
                      className={`px-3 py-2 flex items-start justify-between gap-2 ${
                        isMatched
                          ? "bg-white dark:bg-[#121826]"
                          : "bg-amber-50/40 dark:bg-amber-950/20 opacity-75"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {item.word}
                          </span>
                          {item.partOfSpeech && (
                            <span className="text-[10px] font-mono px-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                              {item.partOfSpeech}
                            </span>
                          )}
                          {customCount > 0 && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] px-1 rounded bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300">
                              <Tag className="h-2.5 w-2.5" />+{customCount}
                            </span>
                          )}
                          {!isMatched && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.25 rounded bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                              {bi("Not in text", "Không có trong bài")}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                          {item.meaning}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setVocabItems((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="h-6 w-6 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center shrink-0 cursor-pointer"
                        title={bi("Remove", "Xóa")}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 py-6 px-4 text-center text-[11px] text-slate-400 space-y-1">
                <Sparkles className="h-4 w-4 mx-auto text-emerald-500" />
                <div>
                  {bi(
                    "No words attached yet. Pull from My Decks or Bulk Import above.",
                    "Chưa có từ vựng nào. Chọn nạp từ Kho từ hoặc Bulk Import ở trên."
                  )}
                </div>
              </div>
            )}

            {/* Submit Error */}
            {submitError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs font-medium text-rose-700 dark:text-rose-300 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Publish / Update CTA */}
            <button
              type="submit"
              disabled={submitting || !title.trim() || !content.trim()}
              className="w-full btn-tactile-primary py-3 px-5 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 rounded-2xl disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{bi("Saving...", "Đang lưu...")}</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>
                    {mode === "edit"
                      ? bi(
                          `Save Changes (${liveMatchResult.matched.length} words)`,
                          `Lưu thay đổi (${liveMatchResult.matched.length} từ)`
                        )
                      : bi(
                          `Publish Post (${liveMatchResult.matched.length} words)`,
                          `Đăng bài viết (${liveMatchResult.matched.length} từ)`
                        )}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Reuse SmartBulkImportModal (supports Custom Column Structure too!) */}
      <SmartBulkImportModal
        isOpen={showBulkModal}
        onClose={() => setShowBulkModal(false)}
        deckName={sourceDeckName || title || bi("Blog Post Vocabulary", "Từ vựng bài Blog")}
        existingCards={vocabItems.map((v, idx) => ({
          id: `blog_v_${idx}`,
          deckId: "blog-draft",
          word: v.word,
          phoneticIpa: v.phoneticIpa || "",
          meaning: v.meaning,
          partOfSpeech: v.partOfSpeech,
          cefrLevel: v.cefrLevel,
          exampleEn: v.exampleEn,
          exampleVi: v.exampleVi,
          imageUrl: v.imageUrl,
          customFields: v.customFields,
          srsLevel: 0,
          nextReviewDate: "",
        }))}
        onImport={handleBulkImportVocab}
      />
    </div>
  );
}
