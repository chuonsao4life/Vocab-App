"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Download, Heart, Sparkles } from "lucide-react";
import type { BlogPost } from "@/lib/blog/types";
import { useI18n } from "@/lib/i18n";

interface BlogCardProps {
  post: BlogPost;
  onToggleLike: (post: BlogPost) => void;
  liking?: boolean;
}

const COVER_GRADIENTS = [
  "from-emerald-600 via-teal-600 to-cyan-600",
  "from-indigo-600 via-blue-600 to-sky-500",
  "from-violet-600 via-purple-600 to-fuchsia-600",
  "from-amber-500 via-orange-500 to-rose-500",
  "from-teal-700 via-emerald-600 to-lime-600",
];

function getGradientForPost(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) | 0;
  }
  return COVER_GRADIENTS[Math.abs(hash) % COVER_GRADIENTS.length];
}

function formatShortDate(iso: string, locale: "en" | "vi"): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  } catch {
    return "";
  }
}

export function BlogCard({ post, onToggleLike, liking = false }: BlogCardProps) {
  const { locale, bi } = useI18n();
  const excerpt = post.content.replace(/\s+/g, " ").trim();
  const previewWords = post.vocabItems.slice(0, 3);
  const extraWordCount = Math.max(0, post.vocabItems.length - previewWords.length);
  const authorInitial = (post.authorName || "V").charAt(0).toUpperCase();
  const dateLabel = formatShortDate(post.createdAt, locale);

  return (
    <article className="group rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col">
      <Link href={`/blog/${post.id}`} className="flex flex-col flex-1 min-w-0">
        {/* Cover Image (16:9) */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
          {post.coverImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.coverImageUrl}
              alt={post.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className={`h-full w-full bg-gradient-to-br ${getGradientForPost(
                post.id
              )} flex flex-col items-center justify-center p-5 text-white/90`}
            >
              <Sparkles className="h-7 w-7 mb-1.5 opacity-80" />
              <span className="text-xs font-bold tracking-wide uppercase opacity-90 line-clamp-1 text-center">
                {post.sourceDeckName || post.title}
              </span>
            </div>
          )}

          {/* Top-left Level Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/70 text-white backdrop-blur-md border border-white/15">
              {post.level}
            </span>
          </div>

          {/* Top-right Attached Vocab Count Badge */}
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-600/90 text-white backdrop-blur-md shadow-sm">
              <BookOpen className="h-3 w-3" />
              <span>{bi(`${post.vocabItems.length} words`, `${post.vocabItems.length} từ`)}</span>
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col gap-2.5">
          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h2 className="text-base font-extrabold font-display text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
            {post.title}
          </h2>

          {/* Excerpt */}
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
            {excerpt}
          </p>

          {/* Attached Vocab Preview Chips */}
          {previewWords.length > 0 && (
            <div className="pt-1 flex flex-wrap items-center gap-1.5 mt-auto">
              {previewWords.map((v, idx) => (
                <span
                  key={`${v.word}-${idx}`}
                  className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60 truncate max-w-[130px]"
                >
                  {v.word}
                </span>
              ))}
              {extraWordCount > 0 && (
                <span className="text-[10px] font-mono font-bold text-slate-400 px-1">
                  +{extraWordCount}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>

      {/* Footer: Author + Stats + Like Button */}
      <div className="px-4 sm:px-5 py-3 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-2 bg-slate-50/50 dark:bg-slate-900/40">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-6 w-6 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
            {authorInitial}
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 truncate">
              {post.authorName}
            </div>
            {dateLabel && (
              <div className="text-[10px] text-slate-400 leading-none">{dateLabel}</div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Clones count */}
          <span
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400"
            title={bi("Deck pulls", "Lượt kéo bộ từ về")}
          >
            <Download className="h-3.5 w-3.5" />
            <span className="tabular-nums">{post.clonesCount}</span>
          </span>

          {/* Interactive Heart Button */}
          <button
            type="button"
            disabled={liking}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleLike(post);
            }}
            aria-label={post.likedByMe ? bi("Unlike post", "Bỏ tim") : bi("Like post", "Thả tim")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all cursor-pointer active:scale-95 ${
              post.likedByMe
                ? "bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400"
                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-rose-300 hover:text-rose-600 dark:hover:text-rose-400"
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 transition-transform ${
                post.likedByMe ? "fill-rose-500 text-rose-500 scale-105" : ""
              }`}
            />
            <span className="tabular-nums">{post.likesCount}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
