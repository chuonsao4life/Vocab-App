-- ============================================================================
-- VOCABAPP UNIFIED: CUSTOM COLUMNS / FIELDS ON USER CARDS
-- File: supabase/migrations/006_card_custom_fields.sql
-- ============================================================================

ALTER TABLE public.user_cards
ADD COLUMN IF NOT EXISTS custom_fields JSONB DEFAULT '{}'::jsonb NOT NULL;
