-- ============================================================================
-- VOCABAPP UNIFIED: USER CUSTOM DECKS & CARDS SYNC (MULTI-DEVICE PERSISTENCE)
-- File: supabase/migrations/004_user_decks_cards_sync.sql
-- ============================================================================

-- 1. BẢNG BỘ TỪ CÁ NHÂN CỦA NGƯỜI DÙNG (user_decks)
-- Dùng TEXT id để tương thích trực tiếp với các deck id ("personal-my-words", "deck_...")
CREATE TABLE IF NOT EXISTS public.user_decks (
    id TEXT NOT NULL,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL CHECK (char_length(trim(name)) > 0),
    category TEXT DEFAULT 'personal' NOT NULL,
    tag TEXT DEFAULT 'Personal' NOT NULL,
    level TEXT DEFAULT 'Custom' NOT NULL,
    description TEXT DEFAULT '' NOT NULL,
    cover_gradient TEXT DEFAULT 'from-teal-600 via-emerald-600 to-cyan-600' NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    PRIMARY KEY (user_id, id)
);

CREATE INDEX IF NOT EXISTS idx_user_decks_user ON public.user_decks (user_id, created_at DESC);

-- 2. BẢNG THẺ TỪ VỰNG TỰ TẠO / IMPORT CỦA NGƯỜI DÙNG (user_cards)
CREATE TABLE IF NOT EXISTS public.user_cards (
    id TEXT NOT NULL,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    deck_id TEXT NOT NULL,
    word TEXT NOT NULL CHECK (char_length(trim(word)) > 0),
    phonetic_ipa TEXT DEFAULT '' NOT NULL,
    meaning TEXT NOT NULL CHECK (char_length(trim(meaning)) > 0),
    part_of_speech TEXT DEFAULT '' NOT NULL,
    cefr_level TEXT,
    example_en TEXT DEFAULT '' NOT NULL,
    example_vi TEXT DEFAULT '' NOT NULL,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    PRIMARY KEY (user_id, id)
);

CREATE INDEX IF NOT EXISTS idx_user_cards_user_deck ON public.user_cards (user_id, deck_id);

-- 3. BẬT ROW LEVEL SECURITY (RLS) & POLICIES CHẶT THEO auth.uid() = user_id
ALTER TABLE public.user_decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_cards ENABLE ROW LEVEL SECURITY;

-- Policies cho user_decks
DROP POLICY IF EXISTS "Users can view own user_decks" ON public.user_decks;
CREATE POLICY "Users can view own user_decks"
    ON public.user_decks FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own user_decks" ON public.user_decks;
CREATE POLICY "Users can insert own user_decks"
    ON public.user_decks FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own user_decks" ON public.user_decks;
CREATE POLICY "Users can update own user_decks"
    ON public.user_decks FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own user_decks" ON public.user_decks;
CREATE POLICY "Users can delete own user_decks"
    ON public.user_decks FOR DELETE
    USING (auth.uid() = user_id);

-- Policies cho user_cards
DROP POLICY IF EXISTS "Users can view own user_cards" ON public.user_cards;
CREATE POLICY "Users can view own user_cards"
    ON public.user_cards FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own user_cards" ON public.user_cards;
CREATE POLICY "Users can insert own user_cards"
    ON public.user_cards FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own user_cards" ON public.user_cards;
CREATE POLICY "Users can update own user_cards"
    ON public.user_cards FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own user_cards" ON public.user_cards;
CREATE POLICY "Users can delete own user_cards"
    ON public.user_cards FOR DELETE
    USING (auth.uid() = user_id);
