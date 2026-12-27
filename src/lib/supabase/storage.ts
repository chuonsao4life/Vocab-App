import { createClient } from "@/utils/supabase/client";

export type StorageBucket = "avatars" | "media" | "card-images" | "blog-images";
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
 * Upload ảnh minh họa cho thẻ từ vựng vào bucket "card-images" (path: <userId>/<timestamp>-<name>).
 */
export async function uploadCardImage(
  userId: string,
  file: File | Blob,
  fileName = "word-image.webp"
): Promise<{ path: string; publicUrl: string }> {
  const supabase = createClient();
  const safeName = sanitizeFileName(fileName);
  const path = `${userId}/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage.from("card-images").upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
    contentType: file.type || "image/webp",
  });

  if (error) {
    throw new Error(`Upload ảnh từ vựng thất bại: ${error.message}`);
  }

  return {
    path,
    publicUrl: getPublicStorageUrl("card-images", path),
  };
}

/**
 * Upload ảnh bìa minh họa cho bài viết Blog vào bucket "blog-images" (path: <userId>/<timestamp>-<name>).
 */
export async function uploadBlogCoverImage(
  userId: string,
  file: File | Blob,
  fileName = "blog-cover.webp"
): Promise<{ path: string; publicUrl: string }> {
  const supabase = createClient();
  const safeName = sanitizeFileName(fileName);
  const path = `${userId}/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage.from("blog-images").upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
    contentType: file.type || "image/webp",
  });

  if (error) {
    throw new Error(`Upload ảnh bìa bài viết thất bại: ${error.message}`);
  }

  return {
    path,
    publicUrl: getPublicStorageUrl("blog-images", path),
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
