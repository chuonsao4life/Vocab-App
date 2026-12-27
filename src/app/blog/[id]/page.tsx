"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  Check,
  Download,
  Edit2,
  Heart,
  Share2,
  Sparkles,
  Tag,
  Trash2,
  Volume2,
  X,
  ZoomIn,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { useI18n } from "@/lib/i18n";
import { soundFX } from "@/lib/audio";
import type { BlogPost, BlogVocabItem } from "@/lib/blog/types";
import { normalizeVocabKey } from "@/lib/blog/highlight-vocab";
import {
  deleteBlogPost,
  fetchBlogPostById,
  toggleBlogLike,
} from "@/lib/supabase/blog";
import {
  BlogVocabLookupCard,
  BlogVocabText,
} from "@/components/blog/blog-vocab-text";
import { CloneDeckModal } from "@/components/blog/clone-deck-modal";
import { ModalPortal } from "@/components/ui/modal-portal";

function formatPostDate(iso: string, locale: "en" | "vi"): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return "";
  }
}

export default function BlogDetailPage() {
  const params = useParams<{ id: string }>();
  const postId = typeof params?.id === "string" ? params.id : "";
  const router = useRouter();
  const { user, profile } = useAuth();
  const { saveWordToSrs } = useSrsSaver();
  const { locale, bi } = useI18n();

  const [post, setPost] = React.useState<BlogPost | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [schemaAvailable, setSchemaAvailable] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);

  const [selectedLookup, setSelectedLookup] = React.useState<{
    vocab: BlogVocabItem;
    matchedText?: string;
  } | null>(null);
  const [savedWordKeys, setSavedWordKeys] = React.useState<Set<string>>(new Set());
  const [liking, setLiking] = React.useState(false);
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [showCloneModal, setShowCloneModal] = React.useState(false);
  const [showImageLightbox, setShowImageLightbox] = React.useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);

  const loadPost = React.useCallback(async () => {
    if (!postId) return;
    setLoading(true);
    setLoadError(null);
    const res = await fetchBlogPostById(postId, user?.id ?? null);
    setSchemaAvailable(res.available);
    setPost(res.post);
    if (res.error && res.available) {
      setLoadError(res.error);
    }
    setLoading(false);
  }, [postId, user?.id]);

  React.useEffect(() => {
    void loadPost();
  }, [loadPost]);

  // Dismiss word lookup popover or image lightbox on Escape
  React.useEffect(() => {
    if (!selectedLookup && !showImageLightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedLookup(null);
        setShowImageLightbox(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedLookup, showImageLightbox]);

  const canEditOrDelete = Boolean(
    user && post && (user.id === post.authorId || profile?.role === "admin")
  );

  const redirectToLogin = () => {
    router.push(`/login?next=${encodeURIComponent(`/blog/${postId}`)}`);
  };

  const handleToggleLike = async () => {
    if (!post) return;
    if (!user) {
      redirectToLogin();
      return;
    }
    if (liking) return;

    const prevLiked = post.likedByMe;
    const prevCount = post.likesCount;
    const nextLiked = !prevLiked;
    const nextCount = Math.max(0, prevCount + (nextLiked ? 1 : -1));

    setLiking(true);
    setPost({ ...post, likedByMe: nextLiked, likesCount: nextCount });

    const res = await toggleBlogLike(post.id, user.id, prevLiked);
    setLiking(false);

    if (!res.ok) {
      setPost((curr) =>
        curr ? { ...curr, likedByMe: prevLiked, likesCount: prevCount } : curr
      );
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSaveSingleWord = (vocab: BlogVocabItem) => {
    if (!user) {
      redirectToLogin();
      return;
    }
    saveWordToSrs({
      word: vocab.word,
      meaning: vocab.meaning,
      phoneticIpa: vocab.phoneticIpa,
      partOfSpeech: vocab.partOfSpeech,
      exampleEn: vocab.exampleEn,
      exampleVi: vocab.exampleVi,
      imageUrl: vocab.imageUrl,
    });
    setSavedWordKeys((prev) => new Set(prev).add(normalizeVocabKey(vocab.word)));
  };

  const handleOpenCloneModal = () => {
    if (!user) {
      redirectToLogin();
      return;
    }
    setShowCloneModal(true);
  };

  const handleDeletePost = async () => {
    if (!post || deleting) return;
    setDeleting(true);
    const res = await deleteBlogPost(post.id);
    setDeleting(false);
    if (res.ok) {
      router.push("/blog");
    } else {
      setShowDeleteConfirm(false);
      setLoadError(res.error || bi("Could not delete post.", "Không thể xóa bài viết."));
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-margin py-8 space-y-6 animate-pulse">
        <div className="h-8 w-40 rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            <div className="aspect-[16/9] rounded-3xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-8 w-3/4 rounded-xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-40 rounded-3xl bg-slate-100 dark:bg-slate-900" />
          </div>
          <div className="lg:col-span-4">
            <div className="h-96 rounded-3xl bg-slate-100 dark:bg-slate-900" />
          </div>
        </div>
      </div>
    );
  }

  if (!schemaAvailable) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 space-y-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{bi("Back to Blog", "Quay lại Blog")}</span>
        </Link>
        <div className="p-5 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 dark:text-amber-200 space-y-1">
            <div className="font-bold text-sm">
              {bi("Vocab Blog database table is not set up yet", "Bảng Vocab Blog chưa được tạo trên Supabase")}
            </div>
            <p>
              {bi(
                "Please run supabase/migrations/007_vocab_blog.sql in your Supabase SQL Editor.",
                "Vui lòng chạy file supabase/migrations/007_vocab_blog.sql trong Supabase SQL Editor."
              )}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="h-14 w-14 rounded-3xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
          <BookOpen className="h-7 w-7" />
        </div>
        <h1 className="text-xl font-extrabold font-display text-slate-900 dark:text-white">
          {bi("Blog post not found", "Không tìm thấy bài viết này")}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {loadError ||
            bi(
              "This post may have been removed or the link is invalid.",
              "Bài viết có thể đã bị xóa hoặc đường dẫn không chính xác."
            )}
        </p>
        <Link
          href="/blog"
          className="btn-tactile-primary py-2.5 px-5 text-xs font-bold inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{bi("Back to Blog", "Quay lại danh sách Blog")}</span>
        </Link>
      </div>
    );
  }

  const authorInitial = (post.authorName || "V").charAt(0).toUpperCase();
  const formattedDate = formatPostDate(post.createdAt, locale);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-margin py-6 sm:py-8 space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{bi("Back to Blog", "Quay lại Blog")}</span>
        </Link>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-300 transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700 dark:text-emerald-400">
                  {bi("Link copied!", "Đã sao chép link!")}
                </span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span>{bi("Share link", "Chia sẻ link")}</span>
              </>
            )}
          </button>

          <button
            type="button"
            disabled={liking}
            onClick={handleToggleLike}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer active:scale-95 ${
              post.likedByMe
                ? "bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400"
                : "bg-white dark:bg-[#121826] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-rose-300 hover:text-rose-600"
            }`}
          >
            <Heart
              className={`h-4 w-4 ${post.likedByMe ? "fill-rose-500 text-rose-500" : ""}`}
            />
            <span className="tabular-nums">{post.likesCount}</span>
          </button>

          {canEditOrDelete && (
            <>
              <Link
                href={`/blog/${post.id}/edit`}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-indigo-400 hover:text-indigo-600 transition-colors"
              >
                <Edit2 className="h-3.5 w-3.5" />
                <span>{bi("Edit", "Sửa")}</span>
              </Link>
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:border-rose-300 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{bi("Delete", "Xóa")}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main 2-Column Reading Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Article Content */}
        <article className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden">
          {post.coverImageUrl && (
            <div className="relative w-full bg-slate-50 dark:bg-slate-900/80 border-b border-slate-100 dark:border-slate-800 p-3 sm:p-5 flex justify-center">
              <button
                type="button"
                onClick={() => setShowImageLightbox(true)}
                className="group relative inline-block max-w-full cursor-zoom-in focus:outline-none"
                title={bi("Click to view full image", "Bấm để phóng to ảnh")}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.coverImageUrl}
                  alt={post.title}
                  className="w-auto max-w-full max-h-[680px] h-auto object-contain rounded-2xl shadow-sm transition-transform duration-200 group-hover:scale-[1.005]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-950/75 text-white text-[11px] font-semibold backdrop-blur-md opacity-80 group-hover:opacity-100 transition-opacity shadow-sm">
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span>{bi("Zoom", "Phóng to")}</span>
                </span>
              </button>
            </div>
          )}

          <div className="p-5 sm:p-8 space-y-5">
            {/* Metadata badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                {post.level}
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white leading-tight tracking-tight">
              {post.title}
            </h1>

            {/* Author & Stats Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">
                  {authorInitial}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {post.authorName}
                  </div>
                  {formattedDate && (
                    <div className="text-[11px] text-slate-400">{formattedDate}</div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 font-semibold">
                  <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
                  {bi(`${post.vocabItems.length} words`, `${post.vocabItems.length} từ đính kèm`)}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Download className="h-3.5 w-3.5 text-indigo-500" />
                  {bi(`${post.clonesCount} pulls`, `${post.clonesCount} lượt kéo`)}
                </span>
              </div>
            </div>

            {/* Reading Tip */}
            {post.vocabItems.length > 0 && (
              <div className="px-3.5 py-2.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/60 flex items-center gap-2 text-xs text-emerald-900 dark:text-emerald-200">
                <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>
                  {bi(
                    "Tap any highlighted word below to see its meaning, listen to pronunciation, or save it directly to SRS.",
                    "Chạm vào bất kỳ từ nào được tô sáng bên dưới để xem nghĩa, nghe phát âm hoặc lưu ngay vào SRS."
                  )}
                </span>
              </div>
            )}

            {/* Highlighted Article Text */}
            <BlogVocabText
              content={post.content}
              vocabItems={post.vocabItems}
              activeVocabKey={selectedLookup?.vocab.word ?? null}
              onSelectVocab={(vocab, matchedText) =>
                setSelectedLookup({ vocab, matchedText })
              }
            />
          </div>
        </article>

        {/* Right Column: Sticky Attached Vocabulary Deck */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden">
            {/* Deck Header + Pull Button */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 space-y-3 bg-gradient-to-b from-emerald-50/50 to-transparent dark:from-emerald-950/20">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {bi("Attached Vocabulary Deck", "Bộ từ vựng đính kèm")}
                  </div>
                  <h2 className="text-base font-extrabold font-display text-slate-900 dark:text-white truncate mt-0.5">
                    {post.sourceDeckName || post.title}
                  </h2>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 shrink-0">
                  {bi(`${post.vocabItems.length} words`, `${post.vocabItems.length} từ`)}
                </span>
              </div>

              {post.vocabItems.length > 0 && (
                <button
                  type="button"
                  onClick={handleOpenCloneModal}
                  className="w-full btn-tactile-primary py-2.5 px-4 text-xs font-bold inline-flex items-center justify-center gap-2 rounded-2xl"
                >
                  <Download className="h-4 w-4" />
                  <span>
                    {bi("Pull Deck & Customize", "Kéo bộ từ về & Tùy chỉnh")}
                  </span>
                </button>
              )}
            </div>

            {/* Word List */}
            {post.vocabItems.length > 0 ? (
              <div className="max-h-[480px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
                {post.vocabItems.map((vocab, idx) => {
                  const key = normalizeVocabKey(vocab.word);
                  const isSaved = savedWordKeys.has(key);
                  const isActive =
                    selectedLookup && normalizeVocabKey(selectedLookup.vocab.word) === key;
                  const customCount = vocab.customFields
                    ? Object.keys(vocab.customFields).length
                    : 0;

                  return (
                    <div
                      key={`${vocab.word}-${idx}`}
                      onClick={() => setSelectedLookup({ vocab })}
                      className={`px-4 py-3 flex items-start justify-between gap-2 transition-colors cursor-pointer ${
                        isActive
                          ? "bg-emerald-50/80 dark:bg-emerald-950/40"
                          : "hover:bg-slate-50 dark:hover:bg-slate-900/50"
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                            {vocab.word}
                          </span>
                          {vocab.partOfSpeech && (
                            <span className="text-[10px] font-mono px-1.5 py-0.25 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                              {vocab.partOfSpeech}
                            </span>
                          )}
                          {vocab.cefrLevel && (
                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.25 rounded bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300">
                              {vocab.cefrLevel}
                            </span>
                          )}
                          {customCount > 0 && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.25 rounded bg-cyan-50 dark:bg-cyan-950/50 text-cyan-700 dark:text-cyan-300">
                              <Tag className="h-2.5 w-2.5" />+{customCount}
                            </span>
                          )}
                        </div>
                        {vocab.phoneticIpa && (
                          <div className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                            {vocab.phoneticIpa}
                          </div>
                        )}
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug line-clamp-2">
                          {vocab.meaning}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0 pt-0.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            soundFX.speak(vocab.word, "en-US");
                          }}
                          className="h-7 w-7 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 flex items-center justify-center transition-colors cursor-pointer"
                          title={bi("Pronounce", "Nghe phát âm")}
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!isSaved) handleSaveSingleWord(vocab);
                          }}
                          className={`h-7 w-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                            isSaved
                              ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60"
                              : "text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                          }`}
                          title={
                            isSaved
                              ? bi("Saved to SRS", "Đã lưu vào SRS")
                              : bi("Save this word to SRS", "Lưu riêng từ này vào SRS")
                          }
                        >
                          {isSaved ? (
                            <BookmarkCheck className="h-3.5 w-3.5" />
                          ) : (
                            <BookmarkPlus className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-6 text-center text-xs text-slate-400">
                {bi("No vocabulary words attached to this post.", "Bài viết này chưa đính kèm từ vựng.")}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Floating Word Lookup Popover Modal */}
      {selectedLookup && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/35 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          onClick={() => setSelectedLookup(null)}
        >
          <BlogVocabLookupCard
            vocab={selectedLookup.vocab}
            matchedSurfaceText={selectedLookup.matchedText}
            isAuthenticated={Boolean(user)}
            isSaved={savedWordKeys.has(normalizeVocabKey(selectedLookup.vocab.word))}
            onSave={handleSaveSingleWord}
            onRequireLogin={redirectToLogin}
            onClose={() => setSelectedLookup(null)}
          />
        </div>
      )}

      {/* Fullscreen Image Lightbox */}
      {showImageLightbox && post.coverImageUrl && (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-150"
          onClick={() => setShowImageLightbox(false)}
        >
          <button
            type="button"
            onClick={() => setShowImageLightbox(false)}
            className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label={bi("Close image preview", "Đóng phóng to ảnh")}
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImageUrl}
            alt={post.title}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[92vh] w-auto h-auto object-contain rounded-2xl shadow-2xl"
          />
        </div>
      )}

      {/* Clone & Customize Deck Modal */}
      <CloneDeckModal
        isOpen={showCloneModal}
        onClose={() => setShowCloneModal(false)}
        post={post}
        onCloned={() => {
          setPost((curr) => (curr ? { ...curr, clonesCount: curr.clonesCount + 1 } : curr));
        }}
      />

      {/* Delete Post Confirm Modal */}
      <ModalPortal isOpen={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)}>
        <div
          className="w-full max-w-md rounded-3xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="space-y-1.5">
            <h3 className="text-lg font-extrabold font-display text-slate-900 dark:text-white">
              {bi("Delete this blog post?", "Xóa bài viết này?")}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {bi(
                "This post will be permanently deleted. Vocabulary decks that readers have already pulled will not be affected.",
                "Bài viết sẽ bị xóa vĩnh viễn. Các bộ từ người xem đã kéo về Kho từ trước đó sẽ không bị ảnh hưởng."
              )}
            </p>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowDeleteConfirm(false)}
              className="btn-tactile-secondary py-2 px-4 text-xs font-semibold"
            >
              {bi("Cancel", "Hủy")}
            </button>
            <button
              type="button"
              disabled={deleting}
              onClick={handleDeletePost}
              className="py-2 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {deleting ? bi("Deleting...", "Đang xóa...") : bi("Delete post", "Xóa bài viết")}
            </button>
          </div>
        </div>
      </ModalPortal>
    </div>
  );
}
