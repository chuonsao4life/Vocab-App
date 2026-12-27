import { createClient } from "@/utils/supabase/client";
import { cleanCustomFieldsRecord } from "@/lib/importer/bulk-import-config";
import type {
  BlogPost,
  BlogPostInput,
  BlogSortOption,
  BlogVocabItem,
} from "@/lib/blog/types";

interface RemoteBlogPostRow {
  id: string;
  author_id: string;
  author_name: string;
  title: string;
  content: string;
  cover_image_url: string | null;
  level: string | null;
  tags: string[] | null;
  source_deck_name: string | null;
  vocab_items: unknown;
  likes_count: number | null;
  clones_count: number | null;
  created_at: string;
  updated_at: string;
}

const BLOG_POST_SELECT =
  "id, author_id, author_name, title, content, cover_image_url, level, tags, source_deck_name, vocab_items, likes_count, clones_count, created_at, updated_at";

export function isBlogSchemaMissingError(message?: string): boolean {
  if (!message) return false;
  const lower = message.toLowerCase();
  return (
    lower.includes("blog_posts") &&
    (lower.includes("does not exist") ||
      lower.includes("could not find the table") ||
      lower.includes("schema cache"))
  );
}

export function sanitizeBlogTags(tags?: string[]): string[] {
  if (!Array.isArray(tags)) return [];
  const seen = new Set<string>();
  const cleaned: string[] = [];
  for (const raw of tags) {
    if (typeof raw !== "string") continue;
    const tag = raw.trim().replace(/\s+/g, " ").slice(0, 32);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      cleaned.push(tag);
    }
    if (cleaned.length >= 6) break;
  }
  return cleaned;
}

export function sanitizeBlogVocabItems(input: unknown): BlogVocabItem[] {
  if (!Array.isArray(input)) return [];
  const items: BlogVocabItem[] = [];

  for (const raw of input) {
    if (!raw || typeof raw !== "object") continue;
    const obj = raw as Record<string, unknown>;
    const word = typeof obj.word === "string" ? obj.word.trim() : "";
    const meaning = typeof obj.meaning === "string" ? obj.meaning.trim() : "";
    if (!word || !meaning) continue;

    const phoneticIpa = typeof obj.phoneticIpa === "string" ? obj.phoneticIpa.trim() : "";
    const partOfSpeech = typeof obj.partOfSpeech === "string" ? obj.partOfSpeech.trim() : "";
    const cefrLevel = typeof obj.cefrLevel === "string" ? obj.cefrLevel.trim() : "";
    const exampleEn = typeof obj.exampleEn === "string" ? obj.exampleEn.trim() : "";
    const exampleVi = typeof obj.exampleVi === "string" ? obj.exampleVi.trim() : "";
    const imageUrl = typeof obj.imageUrl === "string" ? obj.imageUrl.trim() : "";
    const customFields = cleanCustomFieldsRecord(
      obj.customFields && typeof obj.customFields === "object"
        ? (obj.customFields as Record<string, string>)
        : undefined
    );

    items.push({
      word,
      phoneticIpa,
      meaning,
      ...(partOfSpeech ? { partOfSpeech } : {}),
      ...(cefrLevel ? { cefrLevel } : {}),
      ...(exampleEn ? { exampleEn } : {}),
      ...(exampleVi ? { exampleVi } : {}),
      ...(imageUrl ? { imageUrl } : {}),
      ...(customFields ? { customFields } : {}),
    });
  }

  return items;
}

function mapRowToBlogPost(row: RemoteBlogPostRow, likedByMe = false): BlogPost {
  return {
    id: row.id,
    authorId: row.author_id,
    authorName: (row.author_name || "").trim() || "Vocab Learner",
    title: row.title,
    content: row.content,
    coverImageUrl: row.cover_image_url?.trim() || undefined,
    level: (row.level || "").trim() || "B1 - B2",
    tags: Array.isArray(row.tags) ? row.tags.filter(Boolean) : [],
    sourceDeckName: (row.source_deck_name || "").trim(),
    vocabItems: sanitizeBlogVocabItems(row.vocab_items),
    likesCount: Math.max(0, Number(row.likes_count) || 0),
    clonesCount: Math.max(0, Number(row.clones_count) || 0),
    likedByMe,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function fetchBlogPosts(options?: {
  userId?: string | null;
  sort?: BlogSortOption;
  limit?: number;
}): Promise<{ posts: BlogPost[]; available: boolean; error?: string }> {
  const { userId = null, sort = "newest", limit = 60 } = options || {};

  try {
    const supabase = createClient();

    if (sort === "mine" && !userId) {
      return { posts: [], available: true };
    }

    let query = supabase.from("blog_posts").select(BLOG_POST_SELECT);

    if (sort === "mine" && userId) {
      query = query.eq("author_id", userId).order("created_at", { ascending: false });
    } else if (sort === "most_liked") {
      query = query
        .order("likes_count", { ascending: false })
        .order("created_at", { ascending: false });
    } else {
      query = query.order("created_at", { ascending: false });
    }

    const { data, error } = await query.limit(limit);

    if (error) {
      const missing = isBlogSchemaMissingError(error.message);
      console.warn("Failed to fetch blog_posts:", error.message);
      return { posts: [], available: !missing, error: error.message };
    }

    const rows = (data || []) as RemoteBlogPostRow[];
    const likedPostIds = new Set<string>();

    if (userId && rows.length > 0) {
      const postIds = rows.map((r) => r.id);
      const { data: likesData, error: likesErr } = await supabase
        .from("blog_likes")
        .select("post_id")
        .eq("user_id", userId)
        .in("post_id", postIds);

      if (!likesErr && likesData) {
        for (const row of likesData as Array<{ post_id: string }>) {
          likedPostIds.add(row.post_id);
        }
      }
    }

    return {
      posts: rows.map((row) => mapRowToBlogPost(row, likedPostIds.has(row.id))),
      available: true,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch blog posts";
    console.warn("Failed to fetch blog posts:", err);
    return { posts: [], available: !isBlogSchemaMissingError(message), error: message };
  }
}

export async function fetchBlogPostById(
  postId: string,
  userId?: string | null
): Promise<{ post: BlogPost | null; available: boolean; error?: string }> {
  if (!postId) return { post: null, available: true, error: "Missing postId" };

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("blog_posts")
      .select(BLOG_POST_SELECT)
      .eq("id", postId)
      .maybeSingle();

    if (error) {
      const missing = isBlogSchemaMissingError(error.message);
      console.warn("Failed to fetch blog post:", error.message);
      return { post: null, available: !missing, error: error.message };
    }

    if (!data) {
      return { post: null, available: true };
    }

    let likedByMe = false;
    if (userId) {
      const { data: likeRow } = await supabase
        .from("blog_likes")
        .select("post_id")
        .eq("post_id", postId)
        .eq("user_id", userId)
        .maybeSingle();
      likedByMe = Boolean(likeRow);
    }

    return {
      post: mapRowToBlogPost(data as RemoteBlogPostRow, likedByMe),
      available: true,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch blog post";
    console.warn("Failed to fetch blog post:", err);
    return { post: null, available: !isBlogSchemaMissingError(message), error: message };
  }
}

export async function createBlogPost(
  userId: string,
  authorName: string,
  input: BlogPostInput
): Promise<{ post: BlogPost | null; error?: string }> {
  const title = input.title.trim();
  const content = input.content.trim();
  if (!userId) return { post: null, error: "Authentication required" };
  if (!title) return { post: null, error: "Tiêu đề bài viết không được để trống." };
  if (!content) return { post: null, error: "Nội dung bài viết không được để trống." };

  const cleanVocab = sanitizeBlogVocabItems(input.vocabItems);
  const payload = {
    author_id: userId,
    author_name: authorName.trim() || "Vocab Learner",
    title,
    content,
    cover_image_url: input.coverImageUrl?.trim() || null,
    level: (input.level || "").trim() || "B1 - B2",
    tags: sanitizeBlogTags(input.tags),
    source_deck_name: (input.sourceDeckName || "").trim() || title,
    vocab_items: cleanVocab,
  };

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("blog_posts")
      .insert(payload)
      .select(BLOG_POST_SELECT)
      .single();

    if (error) {
      console.warn("Failed to create blog_posts:", error.message);
      return { post: null, error: error.message };
    }

    return { post: mapRowToBlogPost(data as RemoteBlogPostRow, false) };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create blog post";
    console.warn("Failed to create blog post:", err);
    return { post: null, error: message };
  }
}

export async function updateBlogPost(
  postId: string,
  input: BlogPostInput
): Promise<{ post: BlogPost | null; error?: string }> {
  const title = input.title.trim();
  const content = input.content.trim();
  if (!postId) return { post: null, error: "Missing postId" };
  if (!title) return { post: null, error: "Tiêu đề bài viết không được để trống." };
  if (!content) return { post: null, error: "Nội dung bài viết không được để trống." };

  const cleanVocab = sanitizeBlogVocabItems(input.vocabItems);
  const payload = {
    title,
    content,
    cover_image_url: input.coverImageUrl?.trim() || null,
    level: (input.level || "").trim() || "B1 - B2",
    tags: sanitizeBlogTags(input.tags),
    source_deck_name: (input.sourceDeckName || "").trim() || title,
    vocab_items: cleanVocab,
  };

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("blog_posts")
      .update(payload)
      .eq("id", postId)
      .select(BLOG_POST_SELECT)
      .single();

    if (error) {
      console.warn("Failed to update blog_posts:", error.message);
      return { post: null, error: error.message };
    }

    return { post: mapRowToBlogPost(data as RemoteBlogPostRow, false) };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update blog post";
    console.warn("Failed to update blog post:", err);
    return { post: null, error: message };
  }
}

export async function deleteBlogPost(
  postId: string
): Promise<{ ok: boolean; error?: string }> {
  if (!postId) return { ok: false, error: "Missing postId" };
  try {
    const supabase = createClient();
    const { error } = await supabase.from("blog_posts").delete().eq("id", postId);
    if (error) {
      console.warn("Failed to delete blog_posts:", error.message);
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete blog post";
    console.warn("Failed to delete blog post:", err);
    return { ok: false, error: message };
  }
}

export async function toggleBlogLike(
  postId: string,
  userId: string,
  currentlyLiked: boolean
): Promise<{ ok: boolean; liked: boolean; error?: string }> {
  if (!postId || !userId) {
    return { ok: false, liked: currentlyLiked, error: "Authentication required" };
  }

  try {
    const supabase = createClient();
    if (currentlyLiked) {
      const { error } = await supabase
        .from("blog_likes")
        .delete()
        .eq("post_id", postId)
        .eq("user_id", userId);
      if (error) {
        console.warn("Failed to unlike blog post:", error.message);
        return { ok: false, liked: currentlyLiked, error: error.message };
      }
      return { ok: true, liked: false };
    } else {
      const { error } = await supabase
        .from("blog_likes")
        .insert({ post_id: postId, user_id: userId });
      if (error) {
        // Handle unique conflict gracefully (already liked)
        if (error.code === "23505") {
          return { ok: true, liked: true };
        }
        console.warn("Failed to like blog post:", error.message);
        return { ok: false, liked: currentlyLiked, error: error.message };
      }
      return { ok: true, liked: true };
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to toggle like";
    console.warn("Failed to toggle blog like:", err);
    return { ok: false, liked: currentlyLiked, error: message };
  }
}

export async function incrementBlogClones(
  postId: string
): Promise<{ ok: boolean; error?: string }> {
  if (!postId) return { ok: false, error: "Missing postId" };
  try {
    const supabase = createClient();
    const { error } = await supabase.rpc("increment_blog_clones", {
      target_post_id: postId,
    });
    if (error) {
      console.warn("Failed to increment blog clones:", error.message);
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to increment blog clones";
    console.warn("Failed to increment blog clones:", err);
    return { ok: false, error: message };
  }
}
