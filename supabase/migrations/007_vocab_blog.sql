-- ============================================================================
-- VOCABAPP UNIFIED: VOCAB BLOG (LIGHTWEIGHT VOCAB SHARING & LEARNING)
-- File: supabase/migrations/007_vocab_blog.sql
-- Chạy file này trong Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. BẢNG BÀI VIẾT BLOG (blog_posts)
CREATE TABLE IF NOT EXISTS public.blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    author_name TEXT NOT NULL CHECK (char_length(trim(author_name)) > 0),
    title TEXT NOT NULL CHECK (char_length(trim(title)) > 0),
    content TEXT NOT NULL CHECK (char_length(trim(content)) > 0),
    cover_image_url TEXT,
    level TEXT DEFAULT 'B1 - B2' NOT NULL,
    tags TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    source_deck_name TEXT DEFAULT '' NOT NULL,
    vocab_items JSONB DEFAULT '[]'::JSONB NOT NULL,
    likes_count INT DEFAULT 0 NOT NULL CHECK (likes_count >= 0),
    clones_count INT DEFAULT 0 NOT NULL CHECK (clones_count >= 0),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_blog_posts_created_at
    ON public.blog_posts (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_blog_posts_likes
    ON public.blog_posts (likes_count DESC, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_blog_posts_author
    ON public.blog_posts (author_id, created_at DESC);

-- 2. BẢNG LƯỢT TIM (blog_likes)
CREATE TABLE IF NOT EXISTS public.blog_likes (
    post_id UUID NOT NULL REFERENCES public.blog_posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    PRIMARY KEY (post_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_blog_likes_user
    ON public.blog_likes (user_id);

-- 3. TRIGGER TỰ ĐỘNG CẬP NHẬT updated_at CHO blog_posts
CREATE OR REPLACE FUNCTION public.set_blog_posts_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_blog_posts_updated_at ON public.blog_posts;
CREATE TRIGGER trg_blog_posts_updated_at
    BEFORE UPDATE ON public.blog_posts
    FOR EACH ROW
    EXECUTE FUNCTION public.set_blog_posts_updated_at();

-- 4. TRIGGER TỰ ĐỘNG ĐỒNG BỘ likes_count KHI TIM / BỎ TIM
-- Dùng SECURITY DEFINER để user bất kỳ thả tim vẫn cập nhật được likes_count dù không phải tác giả bài viết
CREATE OR REPLACE FUNCTION public.sync_blog_likes_count()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE public.blog_posts
        SET likes_count = likes_count + 1
        WHERE id = NEW.post_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE public.blog_posts
        SET likes_count = GREATEST(0, likes_count - 1)
        WHERE id = OLD.post_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_sync_blog_likes_count ON public.blog_likes;
CREATE TRIGGER trg_sync_blog_likes_count
    AFTER INSERT OR DELETE ON public.blog_likes
    FOR EACH ROW
    EXECUTE FUNCTION public.sync_blog_likes_count();

-- 5. HÀM RPC TĂNG LƯỢT KÉO BỘ TỪ VỀ (clones_count)
CREATE OR REPLACE FUNCTION public.increment_blog_clones(target_post_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF auth.uid() IS NULL THEN
        RAISE EXCEPTION 'Authentication required';
    END IF;

    UPDATE public.blog_posts
    SET clones_count = clones_count + 1
    WHERE id = target_post_id;
END;
$$;

REVOKE ALL ON FUNCTION public.increment_blog_clones(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.increment_blog_clones(UUID) TO authenticated;

-- 6. ROW LEVEL SECURITY (RLS) CHO blog_posts & blog_likes
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_likes ENABLE ROW LEVEL SECURITY;

-- Policies cho blog_posts
DROP POLICY IF EXISTS "Public read blog_posts" ON public.blog_posts;
CREATE POLICY "Public read blog_posts"
    ON public.blog_posts FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Authenticated users create own blog_posts" ON public.blog_posts;
CREATE POLICY "Authenticated users create own blog_posts"
    ON public.blog_posts FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = author_id);

DROP POLICY IF EXISTS "Authors or admins update blog_posts" ON public.blog_posts;
CREATE POLICY "Authors or admins update blog_posts"
    ON public.blog_posts FOR UPDATE
    TO authenticated
    USING (
        auth.uid() = author_id
        OR EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role = 'admin'
        )
    )
    WITH CHECK (
        auth.uid() = author_id
        OR EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

DROP POLICY IF EXISTS "Authors or admins delete blog_posts" ON public.blog_posts;
CREATE POLICY "Authors or admins delete blog_posts"
    ON public.blog_posts FOR DELETE
    TO authenticated
    USING (
        auth.uid() = author_id
        OR EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Policies cho blog_likes
DROP POLICY IF EXISTS "Public read blog_likes" ON public.blog_likes;
CREATE POLICY "Public read blog_likes"
    ON public.blog_likes FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Users insert own blog_likes" ON public.blog_likes;
CREATE POLICY "Users insert own blog_likes"
    ON public.blog_likes FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users delete own blog_likes" ON public.blog_likes;
CREATE POLICY "Users delete own blog_likes"
    ON public.blog_likes FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

-- 7. SUPABASE STORAGE BUCKET CHO ẢNH BÌA BLOG (blog-images)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'blog-images',
    'blog-images',
    true,
    3145728, -- 3 MB / ảnh
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Quy ước đường dẫn: blog-images/<user_id>/<timestamp>-<ten_file>
DROP POLICY IF EXISTS "Public read blog images" ON storage.objects;
CREATE POLICY "Public read blog images"
ON storage.objects FOR SELECT
USING (bucket_id = 'blog-images');

DROP POLICY IF EXISTS "Users upload own blog images" ON storage.objects;
CREATE POLICY "Users upload own blog images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'blog-images'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
);

DROP POLICY IF EXISTS "Users update own blog images" ON storage.objects;
CREATE POLICY "Users update own blog images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
    bucket_id = 'blog-images'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
)
WITH CHECK (
    bucket_id = 'blog-images'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
);

DROP POLICY IF EXISTS "Users delete own blog images" ON storage.objects;
CREATE POLICY "Users delete own blog images"
ON storage.objects FOR DELETE
TO authenticated
USING (
    bucket_id = 'blog-images'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
);
