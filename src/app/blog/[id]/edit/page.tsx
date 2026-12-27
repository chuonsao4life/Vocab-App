"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Loader2, ShieldAlert } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useI18n } from "@/lib/i18n";
import { fetchBlogPostById } from "@/lib/supabase/blog";
import type { BlogPost } from "@/lib/blog/types";
import { BlogEditor } from "@/components/blog/blog-editor";

export default function EditBlogPostPage() {
  const params = useParams<{ id: string }>();
  const postId = typeof params?.id === "string" ? params.id : "";
  const router = useRouter();
  const { user, profile, isLoading: authLoading } = useAuth();
  const { bi } = useI18n();

  const [post, setPost] = React.useState<BlogPost | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!authLoading && !user) {
      router.replace(`/login?next=${encodeURIComponent(`/blog/${postId}/edit`)}`);
    }
  }, [authLoading, user, postId, router]);

  React.useEffect(() => {
    if (!postId || !user) return;
    let active = true;
    setLoading(true);
    void fetchBlogPostById(postId, user.id).then((res) => {
      if (!active) return;
      setPost(res.post);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [postId, user]);

  if (authLoading || loading || !user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-slate-400 gap-2 text-xs font-semibold">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>{bi("Loading post...", "Đang tải bài viết...")}</span>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">
          {bi("Blog post not found", "Không tìm thấy bài viết")}
        </h1>
        <Link
          href="/blog"
          className="btn-tactile-primary py-2 px-4 text-xs font-bold inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{bi("Back to Blog", "Quay lại Blog")}</span>
        </Link>
      </div>
    );
  }

  const canEdit = user.id === post.authorId || profile?.role === "admin";
  if (!canEdit) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <div className="h-12 w-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center mx-auto">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">
          {bi("You don't have permission to edit this post", "Bạn không có quyền chỉnh sửa bài viết này")}
        </h1>
        <Link
          href={`/blog/${post.id}`}
          className="btn-tactile-secondary py-2 px-4 text-xs font-bold inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{bi("Back to post", "Quay lại bài viết")}</span>
        </Link>
      </div>
    );
  }

  return <BlogEditor mode="edit" initialPost={post} />;
}
