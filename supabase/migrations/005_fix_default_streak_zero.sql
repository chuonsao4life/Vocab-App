-- ============================================================================
-- VOCABAPP UNIFIED: FIX NEW USER DEFAULT STREAK TO 0
-- File: supabase/migrations/005_fix_default_streak_zero.sql
-- ============================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    default_name TEXT;
    avatar TEXT;
BEGIN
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
        100,  -- Welcome bonus coins
        0,    -- 0 streak until the user completes their first study session
        0,
        NULL,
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
