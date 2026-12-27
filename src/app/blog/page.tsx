"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Clock,
  Flame,
  PenSquare,
  Search,
  Sparkles,
  User,
  AlertTriangle,
  X,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useI18n } from "@/lib/i18n";
import { fetchBlogPosts, toggleBlogLike } from "@/lib/supabase/blog";
import type { BlogPost, BlogSortOption } from "@/lib/blog/types";
import { BlogCard } from "@/components/blog/blog-card";

export default function BlogListPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { bi } = useI18n();

  const [posts, setPosts] = React.useState<BlogPost[]>([]);
  const [sort, setSort] = React.useState<BlogSortOption>("newest");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedTag, setSelectedTag] = React.useState<string>("all");
  const [loading, setLoading] = React.useState(true);
  const [schemaAvailable, setSchemaAvailable] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const [likingIds, setLikingIds] = React.useState<Set<string>>(new Set());

  // Reset "mine" tab if user logs out
  React.useEffect(() => {
    if (!user && sort === "mine") {
      setSort("newest");
    }
  }, [user, sort]);

  const loadPosts = React.useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const res = await fetchBlogPosts({
      userId: user?.id ?? null,
      sort,
      limit: 80,
    });
    setSchemaAvailable(res.available);
    setPosts(res.posts);
    if (res.error && res.available) {
      setLoadError(res.error);
    }
    setLoading(false);
  }, [user?.id, sort]);

  React.useEffect(() => {
    void loadPosts();
  }, [loadPosts]);

  // Dynamic filter pills collected from loaded posts (levels + tags)
  const filterChips = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) {
      if (p.level) counts.set(p.level, (counts.get(p.level) || 0) + 1);
      for (const tag of p.tags) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([name]) => name);
  }, [posts]);

  const filteredPosts = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedTag !== "all") {
        const matchesTag =
          post.level.toLowerCase() === selectedTag.toLowerCase() ||
          post.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase());
        if (!matchesTag) return false;
      }

      if (!q) return true;
      if (post.title.toLowerCase().includes(q)) return true;
      if (post.content.toLowerCase().includes(q)) return true;
      if (post.authorName.toLowerCase().includes(q)) return true;
      if (post.tags.some((t) => t.toLowerCase().includes(q))) return true;
      if (
        post.vocabItems.some(
          (v) => v.word.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q)
        )
      ) {
        return true;
      }
      return false;
    });
  }, [posts, searchQuery, selectedTag]);

  const handleToggleLike = async (target: BlogPost) => {
    if (!user) {
      router.push(`/login?next=${encodeURIComponent("/blog")}`);
      return;
    }
    if (likingIds.has(target.id)) return;

    const prevLiked = target.likedByMe;
    const prevCount = target.likesCount;
    const nextLiked = !prevLiked;
    const nextCount = Math.max(0, prevCount + (nextLiked ? 1 : -1));

    // Optimistic update
    setLikingIds((prev) => new Set(prev).add(target.id));
    setPosts((prev) =>
      prev.map((p) =>
        p.id === target.id ? { ...p, likedByMe: nextLiked, likesCount: nextCount } : p
      )
    );

    const res = await toggleBlogLike(target.id, user.id, prevLiked);
    setLikingIds((prev) => {
      const next = new Set(prev);
      next.delete(target.id);
      return next;
    });

    if (!res.ok) {
      // Revert on failure
      setPosts((prev) =>
        prev.map((p) =>
          p.id === target.id ? { ...p, likedByMe: prevLiked, likesCount: prevCount } : p
        )
      );
    }
  };

  const writePostHref = user ? "/blog/new" : "/login?next=%2Fblog%2Fnew";

  const sortTabs: Array<{ id: BlogSortOption; label: string; icon: React.ReactNode }> = [
    {
      id: "newest",
      label: bi("Newest", "Mới nhất"),
      icon: <Clock className="h-3.5 w-3.5" />,
    },
    {
      id: "most_liked",
      label: bi("Most liked", "Nhiều tim nhất"),
      icon: <Flame className="h-3.5 w-3.5" />,
    },
    ...(user
      ? [
          {
            id: "mine" as BlogSortOption,
            label: bi("My posts", "Bài của tôi"),
            icon: <User className="h-3.5 w-3.5" />,
          },
        ]
      : []),
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-margin py-6 sm:py-8 space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-7 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{bi("Vocab Blog · Learn in Context", "Vocab Blog · Chia sẻ & học từ nhanh")}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            {bi("Read Stories & Pull Vocabulary Decks", "Đọc bài ngắn & Kéo nhanh bộ từ vựng")}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {bi(
              "Tap any highlighted word in a post to view its meaning and pronunciation immediately, then clone & customize the full deck into your SRS library.",
              "Chạm vào từ được tô sáng trong bài để xem nghĩa và nghe phát âm ngay lập tức, sau đó kéo bộ từ về Kho từ của bạn để tùy chỉnh và ôn tập SRS."
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={writePostHref}
            className="btn-tactile-primary py-2.5 px-5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 rounded-2xl shadow-sm"
          >
            <PenSquare className="h-4 w-4" />
            <span>{bi("Write Post & Share Deck", "Viết bài & chia sẻ từ")}</span>
          </Link>
        </div>
      </section>

      {/* Toolbar: Sort Tabs + Search + Filter Pills */}
      <section className="rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 p-4 space-y-3 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Sort Tabs */}
          <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 self-start">
            {sortTabs.map((tab) => {
              const active = sort === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSort(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 shadow-2xs"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={bi(
                "Search title, content, tags, or vocabulary...",
                "Tìm tiêu đề, nội dung, tag hoặc từ vựng..."
              )}
              className="w-full h-10 pl-9 pr-8 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                aria-label={bi("Clear search", "Xóa tìm kiếm")}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Level / Tag Filter Chips */}
        {filterChips.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-100 dark:border-slate-800/80">
            <button
              type="button"
              onClick={() => setSelectedTag("all")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                selectedTag === "all"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {bi("All", "Tất cả")}
            </button>
            {filterChips.map((chip) => {
              const active = selectedTag.toLowerCase() === chip.toLowerCase();
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setSelectedTag(active ? "all" : chip)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Migration Notice (if DB table not created yet) */}
      {!schemaAvailable && (
        <div className="p-5 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs text-amber-900 dark:text-amber-200">
            <div className="font-bold text-sm">
              {bi("Vocab Blog database table is not set up yet", "Bảng dữ liệu Vocab Blog chưa được khởi tạo trên Supabase")}
            </div>
            <p className="opacity-90 leading-relaxed">
              {bi(
                "Run migration file supabase/migrations/007_vocab_blog.sql in your Supabase SQL Editor to enable creating, liking, and sharing blog posts.",
                "Hãy chạy file migration supabase/migrations/007_vocab_blog.sql trong Supabase SQL Editor để kích hoạt lưu bài viết, ảnh bìa và lượt tim."
              )}
            </p>
          </div>
        </div>
      )}

      {/* Generic Load Error */}
      {loadError && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center justify-between gap-3">
          <span>{loadError}</span>
          <button
            type="button"
            onClick={() => void loadPosts()}
            className="px-3 py-1 rounded-lg bg-rose-600 text-white font-bold hover:bg-rose-700 cursor-pointer"
          >
            {bi("Retry", "Thử lại")}
          </button>
        </div>
      )}

      {/* Posts Grid / Skeleton / Empty State */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/80 dark:border-slate-800 overflow-hidden animate-pulse"
            >
              <div className="aspect-[16/9] bg-slate-200/70 dark:bg-slate-800" />
              <div className="p-5 space-y-3">
                <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
                <div className="h-3 w-2/3 rounded bg-slate-100 dark:bg-slate-800/70" />
                <div className="flex gap-2 pt-2">
                  <div className="h-5 w-16 rounded-lg bg-slate-100 dark:bg-slate-800" />
                  <div className="h-5 w-20 rounded-lg bg-slate-100 dark:bg-slate-800" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPosts.map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              onToggleLike={handleToggleLike}
              liking={likingIds.has(post.id)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#121826] border border-dashed border-slate-300 dark:border-slate-700 py-14 px-6 text-center space-y-3">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
            <BookOpen className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              {searchQuery || selectedTag !== "all"
                ? bi("No matching blog posts found", "Không tìm thấy bài viết phù hợp")
                : sort === "mine"
                ? bi("You haven't published any blog posts yet", "Bạn chưa đăng bài viết nào")
                : bi("No blog posts yet — be the first to share!", "Chưa có bài viết nào — hãy là người đầu tiên chia sẻ!")}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {searchQuery || selectedTag !== "all"
                ? bi(
                    "Try clearing your search query or selecting another tag.",
                    "Thử xóa từ khóa tìm kiếm hoặc chọn lại chủ đề khác."
                  )
                : bi(
                    "Write a short story or study note with an illustration and attach your vocabulary deck so others can learn right away.",
                    "Viết một đoạn văn ngắn hoặc ghi chú học tập kèm ảnh minh họa và đính kèm bộ từ để mọi người có thể tra nghĩa và kéo về học ngay."
                  )}
            </p>
          </div>
          <div className="pt-1 flex items-center justify-center gap-2">
            {(searchQuery || selectedTag !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTag("all");
                }}
                className="btn-tactile-secondary py-2 px-4 text-xs font-semibold"
              >
                {bi("Clear filters", "Xóa bộ lọc")}
              </button>
            )}
            <Link
              href={writePostHref}
              className="btn-tactile-primary py-2 px-4 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <PenSquare className="h-3.5 w-3.5" />
              <span>{bi("Write first post", "Viết bài ngay")}</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
