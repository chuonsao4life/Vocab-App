-- ============================================================================
-- VOCABAPP UNIFIED: AUTHENTICATION & AUTHORIZATION (ROW LEVEL SECURITY)
-- File: supabase/migrations/001_auth_and_rls.sql
-- ============================================================================

-- BẬT CÁC EXTENSION CẦN THIẾT
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. BẢNG PROFILES (LIÊN KẾT 1-1 VỚI auth.users)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'user' NOT NULL CHECK (role IN ('user', 'admin')),
    streak_count INT DEFAULT 0 NOT NULL CHECK (streak_count >= 0),
    longest_streak INT DEFAULT 0 NOT NULL CHECK (longest_streak >= 0),
    last_study_date DATE,
    coins INT DEFAULT 0 NOT NULL CHECK (coins >= 0),
    streak_freeze_active BOOLEAN DEFAULT false NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Chỉ mục tối ưu truy vấn Leaderboard & Profile lookup
CREATE INDEX IF NOT EXISTS idx_profiles_coins ON public.profiles (coins DESC);
CREATE INDEX IF NOT EXISTS idx_profiles_streak ON public.profiles (streak_count DESC);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles (role);

-- ============================================================================
-- 2. CÁC BẢNG TIẾN ĐỘ VÀ KHO DỮ LIỆU
-- ============================================================================

-- Đảm bảo bảng decks tồn tại và có các cột cần thiết
CREATE TABLE IF NOT EXISTS public.decks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    creator_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL CHECK (char_length(trim(name)) > 0),
    description TEXT,
    is_public BOOLEAN DEFAULT false NOT NULL,
    level TEXT DEFAULT 'B2',
    tags TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    total_cards INT DEFAULT 0 NOT NULL CHECK (total_cards >= 0),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'decks' AND column_name = 'creator_id') THEN
        ALTER TABLE public.decks ADD COLUMN creator_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'decks' AND column_name = 'is_public') THEN
        ALTER TABLE public.decks ADD COLUMN is_public BOOLEAN DEFAULT false NOT NULL;
    END IF;
END $$;

-- Bảng Tiến độ ghi nhớ học tập của học viên (user_srs_progress)
CREATE TABLE IF NOT EXISTS public.user_srs_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    card_id TEXT NOT NULL,
    deck_id TEXT NOT NULL,
    srs_level INT DEFAULT 0 NOT NULL CHECK (srs_level BETWEEN 0 AND 5),
    next_review_date DATE DEFAULT CURRENT_DATE NOT NULL,
    last_reviewed_at TIMESTAMPTZ DEFAULT NOW(),
    repetitions INT DEFAULT 0 NOT NULL CHECK (repetitions >= 0),
    lapses INT DEFAULT 0 NOT NULL CHECK (lapses >= 0),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(user_id, card_id)
);

CREATE INDEX IF NOT EXISTS idx_user_srs_user_date ON public.user_srs_progress (user_id, next_review_date);
CREATE INDEX IF NOT EXISTS idx_user_srs_level ON public.user_srs_progress (user_id, srs_level);

-- Bảng Nhật ký học tập / Lịch nhiệt 30 ngày (study_logs)
CREATE TABLE IF NOT EXISTS public.study_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    activity_date DATE DEFAULT CURRENT_DATE NOT NULL,
    mode TEXT NOT NULL,
    words_reviewed INT DEFAULT 0 NOT NULL CHECK (words_reviewed >= 0),
    correct_count INT DEFAULT 0 NOT NULL CHECK (correct_count >= 0),
    coins_earned INT DEFAULT 0 NOT NULL CHECK (coins_earned >= 0),
    metadata JSONB DEFAULT '{}'::JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_study_logs_user_date ON public.study_logs (user_id, activity_date DESC);

-- ============================================================================
-- 3. HÀM & TRIGGER TỰ ĐỘNG TẠO PROFILE KHI USER ĐĂNG KÝ
-- ============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    default_name TEXT;
    avatar TEXT;
BEGIN
    -- Lấy tên hiển thị từ metadata OAuth (Google) hoặc cắt từ email
    default_name := COALESCE(
        NEW.raw_user_meta_data->>'full_name',
        NEW.raw_user_meta_data->>'name',
        split_part(NEW.email, '@', 1)
    );

    avatar := COALESCE(
        NEW.raw_user_meta_data->>'avatar_url',
        NEW.raw_user_meta_data->>'picture',
        NULL
    );

    INSERT INTO public.profiles (
        id,
        display_name,
        avatar_url,
        role,
        coins,
        streak_count,
        longest_streak,
        last_study_date,
        streak_freeze_active
    ) VALUES (
        NEW.id,
        default_name,
        avatar,
        COALESCE(NEW.raw_app_meta_data->>'role', 'user'),
        100, -- Tặng 100 coin mừng tài khoản mới
        1,   -- Bắt đầu ngày streak 1
        1,
        CURRENT_DATE,
        false
    )
    ON CONFLICT (id) DO UPDATE
    SET
        display_name = COALESCE(public.profiles.display_name, EXCLUDED.display_name),
        avatar_url = COALESCE(public.profiles.avatar_url, EXCLUDED.avatar_url),
        updated_at = NOW();

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Gắn trigger vào bảng auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Hàm kiểm tra quyền Admin an toàn
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- 4. BẬT ROW LEVEL SECURITY (RLS) VÀ THIẾT LẬP POLICIES
-- ============================================================================

-- BẬT RLS CHO CÁC BẢNG
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_srs_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_logs ENABLE ROW LEVEL SECURITY;

-- 4.1 POLICIES CHO BẢNG PROFILES:
-- Ai cũng có thể đọc profile công khai để xem Bảng xếp hạng (Leaderboard)
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Profiles are viewable by everyone"
    ON public.profiles FOR SELECT
    USING (true);

-- User chỉ được phép chỉnh sửa profile của chính mình
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- 4.2 POLICIES CHO BẢNG DECKS (KHO TỪ VỰNG):
-- Các bộ từ chuẩn hóa hệ thống (is_public = true) hoặc bộ từ do chính user tạo đều SELECT được
DROP POLICY IF EXISTS "Public decks or owned decks are viewable" ON public.decks;
CREATE POLICY "Public decks or owned decks are viewable"
    ON public.decks FOR SELECT
    USING (
        is_public = true
        OR auth.uid() = creator_id
        OR auth.uid() = user_id
    );

-- User thường chỉ được tạo custom deck của chính mình (is_public = false). Admin được tạo public deck
DROP POLICY IF EXISTS "Users can insert owned decks" ON public.decks;
CREATE POLICY "Users can insert owned decks"
    ON public.decks FOR INSERT
    WITH CHECK (
        (auth.uid() = creator_id OR auth.uid() = user_id)
        OR public.is_admin()
    );

-- User chỉ được sửa deck do họ sở hữu. Admin được sửa mọi deck
DROP POLICY IF EXISTS "Users can update owned decks" ON public.decks;
CREATE POLICY "Users can update owned decks"
    ON public.decks FOR UPDATE
    USING (
        auth.uid() = creator_id
        OR auth.uid() = user_id
        OR public.is_admin()
    );

-- User chỉ được xóa deck do họ sở hữu. Admin được xóa mọi deck
DROP POLICY IF EXISTS "Users can delete owned decks" ON public.decks;
CREATE POLICY "Users can delete owned decks"
    ON public.decks FOR DELETE
    USING (
        auth.uid() = creator_id
        OR auth.uid() = user_id
        OR public.is_admin()
    );

-- 4.3 POLICIES CHO TIẾN ĐỘ SRS (user_srs_progress):
-- Khóa chặt tuyệt đối theo auth.uid() = user_id (dữ liệu cá nhân bất khả xâm phạm)
DROP POLICY IF EXISTS "Users can view own srs progress" ON public.user_srs_progress;
CREATE POLICY "Users can view own srs progress"
    ON public.user_srs_progress FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own srs progress" ON public.user_srs_progress;
CREATE POLICY "Users can insert own srs progress"
    ON public.user_srs_progress FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own srs progress" ON public.user_srs_progress;
CREATE POLICY "Users can update own srs progress"
    ON public.user_srs_progress FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own srs progress" ON public.user_srs_progress;
CREATE POLICY "Users can delete own srs progress"
    ON public.user_srs_progress FOR DELETE
    USING (auth.uid() = user_id);

-- 4.4 POLICIES CHO LỊCH SỬ HỌC TẬP (study_logs):
-- Khóa chặt theo auth.uid() = user_id
DROP POLICY IF EXISTS "Users can view own study logs" ON public.study_logs;
CREATE POLICY "Users can view own study logs"
    ON public.study_logs FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own study logs" ON public.study_logs;
CREATE POLICY "Users can insert own study logs"
    ON public.study_logs FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own study logs" ON public.study_logs;
CREATE POLICY "Users can update own study logs"
    ON public.study_logs FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own study logs" ON public.study_logs;
CREATE POLICY "Users can delete own study logs"
    ON public.study_logs FOR DELETE
    USING (auth.uid() = user_id);
