-- ============================================================================
-- VOCABAPP UNIFIED BACKEND: INITIAL SCHEMA MIGRATION
-- Nền tảng hợp nhất: luyentu.com & luyennguphap.com trên Supabase PostgreSQL 16
-- Phiên bản: 0001_initial_schema.sql
-- ============================================================================

-- BẬT CÁC EXTENSION CẦN THIẾT
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "citext";

-- ============================================================================
-- 1. ENUMS VÀ KIỂU DỮ LIỆU ĐẶC THÙ
-- ============================================================================

CREATE TYPE user_role AS ENUM ('student', 'teacher', 'admin');

CREATE TYPE currency_type AS ENUM ('coin', 'diamond');

CREATE TYPE shop_item_type AS ENUM (
    'sound_pack',
    'typing_sound',
    'wrong_answer_meme',
    'correct_answer_meme',
    'avatar_frame',
    'theme',
    'streak_freeze'
);

CREATE TYPE activity_type AS ENUM (
    'srs_review',
    'quiz_game',
    'flashcard',
    'typing',
    'matching',
    'listening',
    'crossword',
    'dictation',
    'shadowing',
    'reading',
    'writing_task1',
    'writing_task2',
    'grammar_exercise',
    'daily_checkin'
);

CREATE TYPE ielts_task_type AS ENUM ('task_1', 'task_2');

CREATE TYPE submission_status AS ENUM ('pending', 'processing', 'graded', 'failed');

CREATE TYPE card_source_type AS ENUM (
    'manual',
    'excel_import',
    'dictation',
    'reading',
    'writing',
    'ai_suggest'
);

-- ============================================================================
-- 2. BẢNG NGƯỜI DÙNG & HỆ THỐNG GAMIFICATION / KINH TẾ
-- ============================================================================

-- Bảng Hồ sơ người dùng dùng chung
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email CITEXT UNIQUE NOT NULL,
    display_name TEXT NOT NULL,
    avatar_url TEXT,
    role user_role DEFAULT 'student'::user_role NOT NULL,
    coins INT DEFAULT 0 NOT NULL CHECK (coins >= 0),
    diamonds INT DEFAULT 50 NOT NULL CHECK (diamonds >= 0),
    current_streak INT DEFAULT 0 NOT NULL CHECK (current_streak >= 0),
    longest_streak INT DEFAULT 0 NOT NULL CHECK (longest_streak >= 0),
    last_activity_date DATE,
    level5_review_days INT DEFAULT 0 NOT NULL CHECK (level5_review_days IN (0, 15, 30, 45, 60)),
    equipped_items JSONB DEFAULT '{}'::JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Bảng Lịch sử hoạt động hàng ngày (Lịch nhiệt / Streak Activity Calendar)
CREATE TABLE public.activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    activity_date DATE DEFAULT CURRENT_DATE NOT NULL,
    activity_type activity_type NOT NULL,
    count INT DEFAULT 1 NOT NULL CHECK (count > 0),
    coins_earned INT DEFAULT 0 NOT NULL CHECK (coins_earned >= 0),
    exp_earned INT DEFAULT 0 NOT NULL CHECK (exp_earned >= 0),
    metadata JSONB DEFAULT '{}'::JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Bảng Vật phẩm Cửa hàng (Shop Items)
CREATE TABLE public.shop_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    item_type shop_item_type NOT NULL,
    price_coins INT DEFAULT 0 NOT NULL CHECK (price_coins >= 0),
    price_diamonds INT DEFAULT 0 NOT NULL CHECK (price_diamonds >= 0),
    asset_url TEXT NOT NULL,
    preview_url TEXT,
    metadata JSONB DEFAULT '{}'::JSONB NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Bảng Kho đồ người dùng (User Inventory)
CREATE TABLE public.user_inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    item_id UUID NOT NULL REFERENCES public.shop_items(id) ON DELETE CASCADE,
    is_equipped BOOLEAN DEFAULT FALSE NOT NULL,
    acquired_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(user_id, item_id)
);

-- Bảng Tin nhắn cộng đồng (Community Chat)
CREATE TABLE public.community_chat (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL CHECK (char_length(trim(content)) > 0),
    reply_to_id UUID REFERENCES public.community_chat(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Bảng Chuỗi đôi (Shared Streaks)
CREATE TABLE public.shared_streaks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    streak_count INT DEFAULT 0 NOT NULL CHECK (streak_count >= 0),
    status TEXT DEFAULT 'pending' NOT NULL CHECK (status IN ('pending', 'active', 'declined', 'cancelled')),
    last_synced_date DATE,
    custom_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT check_different_users CHECK (sender_id <> receiver_id)
);

-- ============================================================================
-- 3. BẢNG PHÂN HỆ TỪ VỰNG & SPACED REPETITION SYSTEM (SRS)
-- ============================================================================

-- Bảng Bộ từ vựng / Danh mục (Decks / Categories)
CREATE TABLE public.decks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL CHECK (char_length(trim(name)) > 0),
    description TEXT,
    is_public BOOLEAN DEFAULT FALSE NOT NULL,
    share_code TEXT UNIQUE,
    cover_image TEXT,
    tags TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    total_cards INT DEFAULT 0 NOT NULL CHECK (total_cards >= 0),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Bảng Thẻ từ vựng (Cards / Vocabularies)
CREATE TABLE public.cards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    deck_id UUID NOT NULL REFERENCES public.decks(id) ON DELETE CASCADE,
    word TEXT NOT NULL CHECK (char_length(trim(word)) > 0),
    phonetic_ipa TEXT,
    meaning TEXT NOT NULL CHECK (char_length(trim(meaning)) > 0),
    part_of_speech TEXT,
    example_en TEXT,
    example_vi TEXT,
    audio_url TEXT,
    image_url TEXT,
    notes TEXT,
    source_type card_source_type DEFAULT 'manual'::card_source_type NOT NULL,
    source_ref_id UUID,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Bảng Tiến trình nhớ SRS cá nhân (6 Cấp độ + FSRS parameters)
CREATE TABLE public.user_card_srs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    card_id UUID NOT NULL REFERENCES public.cards(id) ON DELETE CASCADE,
    srs_level INT DEFAULT 0 NOT NULL CHECK (srs_level BETWEEN 0 AND 5),
    next_review_at TIMESTAMPTZ DEFAULT NOW(),
    interval_days INT DEFAULT 0 NOT NULL CHECK (interval_days >= 0),
    repetitions INT DEFAULT 0 NOT NULL CHECK (repetitions >= 0),
    lapses INT DEFAULT 0 NOT NULL CHECK (lapses >= 0),
    last_reviewed_at TIMESTAMPTZ,
    -- Các trường mở rộng FSRS (Free Spaced Repetition Scheduler)
    stability REAL DEFAULT 0.0 NOT NULL,
    difficulty REAL DEFAULT 0.0 NOT NULL,
    state INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(user_id, card_id)
);

-- ============================================================================
-- 4. BẢNG PHÂN HỆ NGỮ PHÁP (GRAMMAR KNOWLEDGE GRAPH)
-- ============================================================================

-- Bảng Chuyên đề Ngữ pháp lớn (Grammar Paths)
CREATE TABLE public.grammar_paths (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    level TEXT NOT NULL, -- 'A1', 'A2', 'B1', 'B2', 'C1', 'IELTS'
    description TEXT,
    icon_url TEXT,
    display_order INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Bảng Bài học Ngữ pháp chi tiết (Grammar Lessons)
CREATE TABLE public.grammar_lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    path_id UUID NOT NULL REFERENCES public.grammar_paths(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    theory_markdown TEXT NOT NULL,
    formula_blocks JSONB DEFAULT '[]'::JSONB NOT NULL,
    example_matrix JSONB DEFAULT '[]'::JSONB NOT NULL,
    display_order INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(path_id, slug)
);

-- Bảng Bài tập Ngữ pháp tương tác (Grammar Exercises)
CREATE TABLE public.grammar_exercises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL REFERENCES public.grammar_lessons(id) ON DELETE CASCADE,
    question_type TEXT NOT NULL, -- 'multiple_choice', 'fill_in_the_blank', 'sentence_transformation'
    prompt TEXT NOT NULL,
    options JSONB DEFAULT '[]'::JSONB NOT NULL,
    correct_answer JSONB NOT NULL,
    explanation TEXT,
    display_order INT DEFAULT 0 NOT NULL
);

-- Bảng Tiến độ hoàn thành bài Ngữ pháp của học viên
CREATE TABLE public.user_grammar_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES public.grammar_lessons(id) ON DELETE CASCADE,
    is_completed BOOLEAN DEFAULT FALSE NOT NULL,
    score INT DEFAULT 0 NOT NULL,
    attempts INT DEFAULT 0 NOT NULL,
    completed_at TIMESTAMPTZ,
    UNIQUE(user_id, lesson_id)
);

-- ============================================================================
-- 5. BẢNG PHÂN HỆ DICTATION, YOUTUBE & SHADOWING
-- ============================================================================

-- Bảng Video Dictation (Hệ thống cung cấp sẵn hoặc người dùng nhập link YouTube)
CREATE TABLE public.dictation_videos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    youtube_url TEXT NOT NULL,
    youtube_video_id TEXT NOT NULL,
    title TEXT NOT NULL,
    thumbnail_url TEXT,
    duration_seconds INT NOT NULL CHECK (duration_seconds > 0),
    cefr_level TEXT DEFAULT 'B1' NOT NULL,
    diamond_cost INT DEFAULT 30 NOT NULL,
    status TEXT DEFAULT 'pending' NOT NULL CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
    practice_lines JSONB DEFAULT '[]'::JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Bảng Tiến trình luyện Dictation & Shadowing cá nhân
CREATE TABLE public.user_dictation_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    video_id UUID NOT NULL REFERENCES public.dictation_videos(id) ON DELETE CASCADE,
    highest_accuracy REAL DEFAULT 0.0 NOT NULL,
    completed_line_indices INT[] DEFAULT '{}'::INT[] NOT NULL,
    shadowing_highest_score REAL DEFAULT 0.0 NOT NULL,
    last_practiced_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(user_id, video_id)
);

-- ============================================================================
-- 6. BẢNG PHÂN HỆ ĐỌC BÁO SONG NGỮ (BILINGUAL READING)
-- ============================================================================

-- Bảng Bài báo / Đoạn đọc song ngữ
CREATE TABLE public.reading_articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    source_name TEXT,
    source_url TEXT,
    cefr_level TEXT NOT NULL, -- 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'
    category TEXT,
    cover_image TEXT,
    content_bilingual JSONB NOT NULL, -- Array of { index, en, vi }
    questions JSONB DEFAULT '[]'::JSONB NOT NULL, -- 15 IELTS reading question types
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Bảng Lượt làm bài đọc IELTS Reading
CREATE TABLE public.user_reading_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    article_id UUID NOT NULL REFERENCES public.reading_articles(id) ON DELETE CASCADE,
    user_answers JSONB NOT NULL,
    score REAL NOT NULL,
    total_questions INT NOT NULL,
    time_spent_seconds INT NOT NULL,
    completed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ============================================================================
-- 7. BẢNG PHÂN HỆ LUYỆN VIẾT IELTS (IELTS WRITING)
-- ============================================================================

-- Bảng Đề thi Writing Task 1 & Task 2
CREATE TABLE public.writing_prompts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_type ielts_task_type NOT NULL,
    subtype TEXT NOT NULL, -- 'bar_chart', 'agree_disagree', etc.
    title TEXT NOT NULL,
    prompt_text TEXT NOT NULL,
    image_url TEXT,
    sample_essay_band8 TEXT,
    key_vocabulary JSONB DEFAULT '[]'::JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Bảng Bài nộp & Kết quả chấm AI
CREATE TABLE public.writing_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    prompt_id UUID NOT NULL REFERENCES public.writing_prompts(id) ON DELETE CASCADE,
    essay_text TEXT NOT NULL,
    word_count INT NOT NULL CHECK (word_count >= 0),
    time_spent_seconds INT NOT NULL CHECK (time_spent_seconds >= 0),
    status submission_status DEFAULT 'pending'::submission_status NOT NULL,
    overall_band NUMERIC(2, 1) CHECK (overall_band >= 0.0 AND overall_band <= 9.0),
    criteria_scores JSONB, -- { taskAchievement: {band, comment}, coherenceCohesion, lexicalResource, grammaticalRangeAccuracy }
    strengths JSONB DEFAULT '[]'::JSONB,
    weaknesses JSONB DEFAULT '[]'::JSONB,
    detailed_corrections JSONB DEFAULT '[]'::JSONB, -- Array of { original, corrected, explanation }
    model_essay TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ============================================================================
-- 8. THIẾT LẬP INDEXES TỐI ƯU HIỆU NĂNG TRUY VẤN
-- ============================================================================

-- Users & Gamification
CREATE INDEX idx_profiles_coins ON public.profiles(coins DESC);
CREATE INDEX idx_profiles_streak ON public.profiles(current_streak DESC);
CREATE INDEX idx_activity_logs_user_date ON public.activity_logs(user_id, activity_date DESC);
CREATE INDEX idx_community_chat_created ON public.community_chat(created_at DESC);

-- Decks, Cards & SRS (Rất quan trọng cho câu lệnh lấy Candidate đến hạn)
CREATE INDEX idx_decks_user_id ON public.decks(user_id);
CREATE INDEX idx_cards_deck_id ON public.cards(deck_id);
CREATE INDEX idx_cards_word ON public.cards(word);
CREATE INDEX idx_user_card_srs_user_next_review ON public.user_card_srs(user_id, next_review_at);
CREATE INDEX idx_user_card_srs_level ON public.user_card_srs(user_id, srs_level);

-- Grammar, Dictation, Reading & Writing
CREATE INDEX idx_grammar_lessons_path ON public.grammar_lessons(path_id, display_order);
CREATE INDEX idx_grammar_exercises_lesson ON public.grammar_exercises(lesson_id, display_order);
CREATE INDEX idx_dictation_videos_status ON public.dictation_videos(status);
CREATE INDEX idx_dictation_videos_yt_id ON public.dictation_videos(youtube_video_id);
CREATE INDEX idx_writing_submissions_user ON public.writing_submissions(user_id, created_at DESC);
CREATE INDEX idx_writing_prompts_type ON public.writing_prompts(task_type, subtype);

-- ============================================================================
-- 9. POSTGRESQL FUNCTIONS VÀ TRIGGERS NGHIỆP VỤ (ATOMIC TRANSACTIONS)
-- ============================================================================

-- Function 9.1: Tự động khởi tạo Profile khi có User đăng ký qua Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.profiles (id, email, display_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
        COALESCE(NEW.raw_user_meta_data->>'avatar_url', NEW.raw_user_meta_data->>'picture', NULL)
    );
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function 9.2: Tự động cập nhật số lượng thẻ trong Deck khi thêm / xóa Card
CREATE OR REPLACE FUNCTION public.update_deck_cards_count()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE public.decks SET total_cards = total_cards + 1, updated_at = NOW() WHERE id = NEW.deck_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE public.decks SET total_cards = GREATEST(0, total_cards - 1), updated_at = NOW() WHERE id = OLD.deck_id;
    END IF;
    RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS on_card_count_changed ON public.cards;
CREATE TRIGGER on_card_count_changed
    AFTER INSERT OR DELETE ON public.cards
    FOR EACH ROW EXECUTE FUNCTION public.update_deck_cards_count();

-- Function 9.3: Ghi nhận hoạt động và tự động cập nhật Streak liên tục một cách an toàn
CREATE OR REPLACE FUNCTION public.record_user_activity(
    p_user_id UUID,
    p_activity_type activity_type,
    p_count INT DEFAULT 1,
    p_coins INT DEFAULT 0,
    p_exp INT DEFAULT 0,
    p_metadata JSONB DEFAULT '{}'::JSONB
)
RETURNS TABLE (
    new_streak INT,
    longest_streak INT,
    total_coins INT,
    is_streak_extended BOOLEAN
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_last_date DATE;
    v_curr_streak INT;
    v_long_streak INT;
    v_today DATE := CURRENT_DATE;
    v_streak_extended BOOLEAN := FALSE;
BEGIN
    -- Lấy thông tin hiện tại của profile và khóa dòng để tránh race condition
    SELECT last_activity_date, current_streak, profiles.longest_streak
    INTO v_last_date, v_curr_streak, v_long_streak
    FROM public.profiles
    WHERE id = p_user_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'User profile not found';
    END IF;

    -- Kiểm tra logic Streak
    IF v_last_date IS NULL THEN
        -- Lần đầu tiên hoạt động
        v_curr_streak := 1;
        v_streak_extended := TRUE;
    ELSIF v_last_date = v_today THEN
        -- Đã hoạt động trong hôm nay, streak giữ nguyên
        v_streak_extended := FALSE;
    ELSIF v_last_date = v_today - INTERVAL '1 day' THEN
        -- Hoạt động liên tiếp ngày hôm qua -> Tăng 1 ngày
        v_curr_streak := v_curr_streak + 1;
        v_streak_extended := TRUE;
    ELSE
        -- Cách ngày -> Bị đứt chuỗi (reset về 1)
        v_curr_streak := 1;
        v_streak_extended := TRUE;
    END IF;

    -- Cập nhật kỷ lục streak dài nhất
    IF v_curr_streak > v_long_streak THEN
        v_long_streak := v_curr_streak;
    END IF;

    -- Cập nhật vào profile
    UPDATE public.profiles
    SET current_streak = v_curr_streak,
        longest_streak = v_long_streak,
        last_activity_date = v_today,
        coins = profiles.coins + GREATEST(0, p_coins),
        updated_at = NOW()
    WHERE id = p_user_id;

    -- Ghi nhận lịch sử log
    INSERT INTO public.activity_logs (user_id, activity_date, activity_type, count, coins_earned, exp_earned, metadata)
    VALUES (p_user_id, v_today, p_activity_type, p_count, p_coins, p_exp, p_metadata);

    RETURN QUERY
    SELECT p.current_streak, p.longest_streak, p.coins, v_streak_extended
    FROM public.profiles p
    WHERE p.id = p_user_id;
END;
$$;

-- Function 9.4: Tính toán và trao thưởng Coin theo Streak Bonus chuẩn Luyentu
CREATE OR REPLACE FUNCTION public.award_game_coins(
    p_user_id UUID,
    p_current_streak INT,
    p_hint_count INT DEFAULT 0,
    p_game_mode TEXT DEFAULT 'quiz'
)
RETURNS TABLE (
    coins_awarded INT,
    new_coin_balance INT,
    streak_bonus INT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_base_coins INT := 10;
    v_streak_bonus INT := 0;
    v_total_coins INT := 0;
BEGIN
    -- Mảng trừ điểm gợi ý [10, 8, 6, 3]
    IF p_hint_count = 1 THEN
        v_base_coins := 8;
    ELSIF p_hint_count = 2 THEN
        v_base_coins := 6;
    ELSIF p_hint_count >= 3 THEN
        v_base_coins := 3;
    END IF;

    -- Thuật toán tính Streak Bonus chuẩn trích xuất từ REA
    IF p_current_streak >= 10 THEN
        v_streak_bonus := 8;
    ELSIF p_current_streak >= 5 THEN
        v_streak_bonus := 5;
    ELSIF p_current_streak >= 3 THEN
        v_streak_bonus := 2;
    END IF;

    v_total_coins := v_base_coins + v_streak_bonus;

    -- Cộng coin vào tài khoản người dùng
    UPDATE public.profiles
    SET coins = profiles.coins + v_total_coins,
        updated_at = NOW()
    WHERE id = p_user_id;

    RETURN QUERY
    SELECT v_total_coins, p.coins, v_streak_bonus
    FROM public.profiles p
    WHERE p.id = p_user_id;
END;
$$;

-- Function 9.5: Cập nhật cấp độ SRS (Spaced Repetition Leitner 6 levels) & Tính Next Review Date
CREATE OR REPLACE FUNCTION public.update_card_srs(
    p_user_id UUID,
    p_card_id UUID,
    p_is_correct BOOLEAN
)
RETURNS TABLE (
    card_id UUID,
    new_srs_level INT,
    next_review_at TIMESTAMPTZ,
    interval_days INT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_current_level INT := 0;
    v_new_level INT := 0;
    v_level5_days INT := 0;
    v_next_interval INT := 0;
    v_next_date TIMESTAMPTZ;
    v_now TIMESTAMPTZ := NOW();
BEGIN
    -- Lấy cấu hình Level 5 review days của user
    SELECT level5_review_days INTO v_level5_days
    FROM public.profiles
    WHERE id = p_user_id;

    -- Lấy thông tin SRS hiện tại của thẻ
    SELECT srs_level INTO v_current_level
    FROM public.user_card_srs
    WHERE user_id = p_user_id AND user_card_srs.card_id = p_card_id;

    IF NOT FOUND THEN
        v_current_level := 0;
    END IF;

    -- Chuyển trạng thái Leitner: Đúng tăng 1, Sai lùi 1
    IF p_is_correct THEN
        v_new_level := LEAST(5, v_current_level + 1);
    ELSE
        v_new_level := GREATEST(0, v_current_level - 1);
    END IF;

    -- Xác định khoảng cách ngày theo cấp độ mới [0, 1, 3, 7, 14, level5_days]
    CASE v_new_level
        WHEN 0 THEN v_next_interval := 0;
        WHEN 1 THEN v_next_interval := 1;
        WHEN 2 THEN v_next_interval := 3;
        WHEN 3 THEN v_next_interval := 7;
        WHEN 4 THEN v_next_interval := 14;
        WHEN 5 THEN v_next_interval := COALESCE(v_level5_days, 0);
    END CASE;

    -- Tính toán mốc ngày ôn tập tiếp theo
    IF v_new_level = 5 AND v_next_interval = 0 THEN
        v_next_date := NULL; -- Thuộc vĩnh viễn, không xuất hiện lại trong hàng đợi
    ELSE
        v_next_date := v_now + (v_next_interval || ' days')::INTERVAL;
    END IF;

    -- Cập nhật hoặc thêm mới vào bảng user_card_srs
    INSERT INTO public.user_card_srs (
        user_id,
        card_id,
        srs_level,
        next_review_at,
        interval_days,
        repetitions,
        lapses,
        last_reviewed_at,
        updated_at
    )
    VALUES (
        p_user_id,
        p_card_id,
        v_new_level,
        v_next_date,
        v_next_interval,
        CASE WHEN p_is_correct THEN 1 ELSE 0 END,
        CASE WHEN p_is_correct THEN 0 ELSE 1 END,
        v_now,
        v_now
    )
    ON CONFLICT (user_id, card_id) DO UPDATE
    SET srs_level = v_new_level,
        next_review_at = v_next_date,
        interval_days = v_next_interval,
        repetitions = user_card_srs.repetitions + (CASE WHEN p_is_correct THEN 1 ELSE 0 END),
        lapses = user_card_srs.lapses + (CASE WHEN p_is_correct THEN 0 ELSE 1 END),
        last_reviewed_at = v_now,
        updated_at = v_now;

    RETURN QUERY
    SELECT p_card_id, v_new_level, v_next_date, v_next_interval;
END;
$$;

-- ============================================================================
-- 10. ROW LEVEL SECURITY (RLS) POLICIES BẢO MẬT TUYỆT ĐỐI
-- ============================================================================

-- Bật RLS trên toàn bộ bảng
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shop_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_chat ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shared_streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_card_srs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grammar_paths ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grammar_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grammar_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_grammar_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dictation_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_dictation_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reading_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_reading_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.writing_prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.writing_submissions ENABLE ROW LEVEL SECURITY;

-- 10.1 Policies cho Profiles
CREATE POLICY "Public profiles are viewable by everyone"
    ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- 10.2 Policies cho Activity Logs
CREATE POLICY "Users can view own activity logs"
    ON public.activity_logs FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own activity logs"
    ON public.activity_logs FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 10.3 Policies cho Shop Items & Inventory
CREATE POLICY "Shop items viewable by everyone"
    ON public.shop_items FOR SELECT USING (is_active = true);

CREATE POLICY "Users can view own inventory"
    ON public.user_inventory FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own inventory"
    ON public.user_inventory FOR ALL USING (auth.uid() = user_id);

-- 10.4 Policies cho Community Chat
CREATE POLICY "Chat messages readable by authenticated users"
    ON public.community_chat FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can post chat messages"
    ON public.community_chat FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

-- 10.5 Policies cho Decks & Cards
CREATE POLICY "Users can view own decks or public decks"
    ON public.decks FOR SELECT USING (auth.uid() = user_id OR is_public = true);

CREATE POLICY "Users can manage own decks"
    ON public.decks FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Cards viewable if parent deck is accessible"
    ON public.cards FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.decks
            WHERE decks.id = cards.deck_id
            AND (decks.user_id = auth.uid() OR decks.is_public = true)
        )
    );

CREATE POLICY "Users can manage cards in own decks"
    ON public.cards FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.decks
            WHERE decks.id = cards.deck_id
            AND decks.user_id = auth.uid()
        )
    );

-- 10.6 Policies cho SRS Progress
CREATE POLICY "Users can view and manage own SRS data"
    ON public.user_card_srs FOR ALL USING (auth.uid() = user_id);

-- 10.7 Policies cho Grammar
CREATE POLICY "Grammar content viewable by everyone"
    ON public.grammar_paths FOR SELECT USING (true);

CREATE POLICY "Grammar lessons viewable by everyone"
    ON public.grammar_lessons FOR SELECT USING (true);

CREATE POLICY "Grammar exercises viewable by everyone"
    ON public.grammar_exercises FOR SELECT USING (true);

CREATE POLICY "Users can view and update own grammar progress"
    ON public.user_grammar_progress FOR ALL USING (auth.uid() = user_id);

-- 10.8 Policies cho Dictation & Videos
CREATE POLICY "Completed videos viewable by everyone"
    ON public.dictation_videos FOR SELECT USING (status = 'completed' OR user_id = auth.uid());

CREATE POLICY "Authenticated users can create dictation videos"
    ON public.dictation_videos FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view and manage own dictation progress"
    ON public.user_dictation_progress FOR ALL USING (auth.uid() = user_id);

-- 10.9 Policies cho Reading
CREATE POLICY "Reading articles viewable by everyone"
    ON public.reading_articles FOR SELECT USING (true);

CREATE POLICY "Users can view and manage own reading attempts"
    ON public.user_reading_attempts FOR ALL USING (auth.uid() = user_id);

-- 10.10 Policies cho Writing
CREATE POLICY "Writing prompts viewable by everyone"
    ON public.writing_prompts FOR SELECT USING (true);

CREATE POLICY "Users can view and manage own writing submissions"
    ON public.writing_submissions FOR ALL USING (auth.uid() = user_id);
