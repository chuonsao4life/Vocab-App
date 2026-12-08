import { createClient } from "@/utils/supabase/client";

export type StorageBucket = "avatars" | "media";
export type MediaFolder = "audio" | "shop" | "lessons" | "datasets";

function sanitizeFileName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/_+/g, "_")
    .toLowerCase();
}

/**
 * Lấy đường dẫn public URL của một file trong Supabase Storage.
 */
export function getPublicStorageUrl(bucket: StorageBucket, path: string): string {
  const supabase = createClient();
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

/**
 * Upload ảnh đại diện của user vào bucket "avatars" (path: <userId>/avatar.<ext>).
 * Tự động ghi đè ảnh cũ để tiết kiệm dung lượng.
 */
export async function uploadAvatar(
  userId: string,
  file: File
): Promise<{ path: string; publicUrl: string }> {
  const supabase = createClient();
  const ext = (file.name.split(".").pop() || "png").toLowerCase();
  const path = `${userId}/avatar.${ext}`;

  const { error } = await supabase.storage.from("avatars").upload(path, file, {
    cacheControl: "3600",
    upsert: true,
    contentType: file.type || undefined,
  });

  if (error) {
    throw new Error(`Upload avatar thất bại: ${error.message}`);
  }

  const publicUrl = `${getPublicStorageUrl("avatars", path)}?v=${Date.now()}`;
  return { path, publicUrl };
}

/**
 * Upload tài nguyên học liệu / audio / ảnh shop vào bucket "media" (yêu cầu quyền admin/teacher).
 */
export async function uploadMediaAsset(
  folder: MediaFolder,
  file: File
): Promise<{ path: string; publicUrl: string }> {
  const supabase = createClient();
  const safeName = sanitizeFileName(file.name);
  const path = `${folder}/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage.from("media").upload(path, file, {
    cacheControl: "31536000", // cache 1 năm vì tên file có timestamp
    upsert: false,
    contentType: file.type || undefined,
  });

  if (error) {
    throw new Error(`Upload media thất bại: ${error.message}`);
  }

  return {
    path,
    publicUrl: getPublicStorageUrl("media", path),
  };
}

/**
 * Xóa file khỏi Supabase Storage.
 */
export async function deleteStorageFile(
  bucket: StorageBucket,
  path: string
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.storage.from(bucket).remove([path]);
  if (error) {
    throw new Error(`Xóa file thất bại: ${error.message}`);
  }
}
