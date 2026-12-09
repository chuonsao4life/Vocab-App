-- ============================================================================
-- VOCABAPP UNIFIED: SUPABASE STORAGE BUCKET CHO ẢNH THẺ TỪ VỰNG
-- File: supabase/migrations/003_card_images_storage.sql
-- Chạy file này trong Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'card-images',
    'card-images',
    true,
    2097152, -- 2 MB / ảnh
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Quy ước đường dẫn: card-images/<user_id>/<timestamp>-<ten_file>

DROP POLICY IF EXISTS "Public read card images" ON storage.objects;
CREATE POLICY "Public read card images"
ON storage.objects FOR SELECT
USING (bucket_id = 'card-images');

DROP POLICY IF EXISTS "Users upload own card images" ON storage.objects;
CREATE POLICY "Users upload own card images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'card-images'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
);

DROP POLICY IF EXISTS "Users update own card images" ON storage.objects;
CREATE POLICY "Users update own card images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
    bucket_id = 'card-images'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
)
WITH CHECK (
    bucket_id = 'card-images'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
);

DROP POLICY IF EXISTS "Users delete own card images" ON storage.objects;
CREATE POLICY "Users delete own card images"
ON storage.objects FOR DELETE
TO authenticated
USING (
    bucket_id = 'card-images'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
);
