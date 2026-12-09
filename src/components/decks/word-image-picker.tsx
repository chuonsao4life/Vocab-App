"use client";

import * as React from "react";
import { Image as ImageIcon, Upload, Link2, Trash2, Loader2, AlertCircle } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { uploadCardImage } from "@/lib/supabase/storage";
import { useI18n } from "@/lib/i18n";

interface WordImagePickerProps {
  value: string;
  onChange: (nextUrl: string) => void;
  label?: string;
}

const MAX_IMAGE_DIMENSION = 600;
const MAX_INPUT_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB trước khi nén

/**
 * Resize & nén ảnh phía client về tối đa 600x600 (WebP / JPEG ~0.8)
 * giúp lưu gọn nhẹ cả trên Supabase Storage lẫn localStorage fallback.
 */
async function compressImageFile(
  file: File
): Promise<{ blob: Blob; dataUrl: string; outputName: string }> {
  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Không thể đọc tệp hình ảnh này."));
      el.src = objectUrl;
    });

    let { width, height } = img;
    if (width > MAX_IMAGE_DIMENSION || height > MAX_IMAGE_DIMENSION) {
      const ratio = Math.min(MAX_IMAGE_DIMENSION / width, MAX_IMAGE_DIMENSION / height);
      width = Math.max(1, Math.round(width * ratio));
      height = Math.max(1, Math.round(height * ratio));
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Trình duyệt không hỗ trợ xử lý hình ảnh.");
    }
    ctx.drawImage(img, 0, 0, width, height);

    // Ưu tiên WebP, fallback JPEG nếu trình duyệt không hỗ trợ WebP encode
    let mimeType = "image/webp";
    let ext = "webp";
    let dataUrl = canvas.toDataURL(mimeType, 0.8);
    if (!dataUrl.startsWith("data:image/webp")) {
      mimeType = "image/jpeg";
      ext = "jpg";
      dataUrl = canvas.toDataURL(mimeType, 0.82);
    }

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (result) resolve(result);
          else reject(new Error("Nén hình ảnh thất bại."));
        },
        mimeType,
        0.8
      );
    });

    const baseName = file.name.replace(/\.[^.]+$/, "") || "word";
    return { blob, dataUrl, outputName: `${baseName}.${ext}` };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function WordImagePicker({
  value,
  onChange,
  label,
}: WordImagePickerProps) {
  const { bi } = useI18n();
  const resolvedLabel = label ?? bi("Illustration Image", "Ảnh minh họa");
  const { user } = useAuth();
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const [inputMode, setInputMode] = React.useState<"upload" | "url">("upload");
  const [urlDraft, setUrlDraft] = React.useState<string>(
    value && !value.startsWith("data:") ? value : ""
  );
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [previewBroken, setPreviewBroken] = React.useState(false);

  // Đồng bộ ô URL khi chuyển sang thẻ khác (ví dụ stepper trong EditWordModal)
  React.useEffect(() => {
    setUrlDraft(value && !value.startsWith("data:") ? value : "");
    setPreviewBroken(false);
    setErrorMsg(null);
  }, [value]);

  const handleFile = async (file: File) => {
    setErrorMsg(null);
    setPreviewBroken(false);

    if (!file.type.startsWith("image/")) {
      setErrorMsg(
        bi(
          "Please select an image file (JPG, PNG, WebP, GIF).",
          "Vui lòng chọn tệp hình ảnh (JPG, PNG, WebP, GIF)."
        )
      );
      return;
    }

    if (file.size > MAX_INPUT_SIZE_BYTES) {
      setErrorMsg(bi("Image is too large (max 10 MB).", "Ảnh quá lớn (tối đa 10 MB)."));
      return;
    }

    setIsProcessing(true);
    try {
      const { blob, dataUrl, outputName } = await compressImageFile(file);

      // Nếu đã đăng nhập Supabase -> ưu tiên upload lên bucket card-images, lỗi thì fallback Data URL
      if (user?.id) {
        try {
          const { publicUrl } = await uploadCardImage(user.id, blob, outputName);
          onChange(publicUrl);
          return;
        } catch {
          // Fallback mượt về Data URL đã nén nếu bucket chưa được khởi tạo hoặc offline
        }
      }

      onChange(dataUrl);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : bi("Unable to process image.", "Không thể xử lý ảnh.")
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void handleFile(file);
    }
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void handleFile(file);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith("image/")) {
        const file = items[i].getAsFile();
        if (file) {
          e.preventDefault();
          void handleFile(file);
          return;
        }
      }
    }
  };

  const handleApplyUrl = (nextUrl: string) => {
    setUrlDraft(nextUrl);
    setPreviewBroken(false);
    setErrorMsg(null);
    const trimmed = nextUrl.trim();
    if (!trimmed) {
      onChange("");
      return;
    }
    if (/^https?:\/\/.+/i.test(trimmed)) {
      onChange(trimmed);
    }
  };

  const handleRemoveImage = () => {
    onChange("");
    setUrlDraft("");
    setErrorMsg(null);
    setPreviewBroken(false);
  };

  return (
    <div className="space-y-2" onPaste={handlePaste}>
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <ImageIcon className="h-3.5 w-3.5 text-indigo-500" />
          <span>{resolvedLabel}</span>
          <span className="text-[10px] font-normal text-slate-400">
            ({bi("optional", "tùy chọn")})
          </span>
        </label>

        {/* Mode Switcher: Upload vs URL */}
        <div className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700 text-[11px]">
          <button
            type="button"
            onClick={() => setInputMode("upload")}
            className={`px-2 py-0.5 rounded-md font-semibold inline-flex items-center gap-1 transition-colors ${
              inputMode === "upload"
                ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs"
                : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
            }`}
          >
            <Upload className="h-3 w-3" />
            <span>{bi("Upload", "Tải ảnh")}</span>
          </button>
          <button
            type="button"
            onClick={() => setInputMode("url")}
            className={`px-2 py-0.5 rounded-md font-semibold inline-flex items-center gap-1 transition-colors ${
              inputMode === "url"
                ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs"
                : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
            }`}
          >
            <Link2 className="h-3 w-3" />
            <span>{bi("Paste URL", "Dán URL")}</span>
          </button>
        </div>
      </div>

      {/* Preview Box when image exists */}
      {value && !previewBroken ? (
        <div className="relative rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 p-2.5 flex items-center gap-3">
          <div className="h-20 w-24 rounded-xl overflow-hidden bg-slate-200/70 dark:bg-slate-800 flex-shrink-0 border border-slate-200/80 dark:border-slate-700">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt={bi("Word illustration preview", "Ảnh minh họa từ vựng")}
              onError={() => setPreviewBroken(true)}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">
              {value.startsWith("data:")
                ? bi("Uploaded image (optimized)", "Ảnh đã tải lên (nén tối ưu)")
                : value}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setInputMode("upload");
                  fileInputRef.current?.click();
                }}
                disabled={isProcessing}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors inline-flex items-center gap-1"
              >
                <Upload className="h-3 w-3" />
                <span>{bi("Change", "Đổi ảnh")}</span>
              </button>
              <button
                type="button"
                onClick={handleRemoveImage}
                className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition-colors inline-flex items-center gap-1"
              >
                <Trash2 className="h-3 w-3" />
                <span>{bi("Remove", "Xóa ảnh")}</span>
              </button>
            </div>
          </div>
        </div>
      ) : inputMode === "upload" ? (
        <div
          onClick={() => !isProcessing && fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`rounded-2xl border-2 border-dashed p-4 text-center cursor-pointer transition-all ${
            isDragging
              ? "border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/30"
              : "border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 hover:border-indigo-400"
          }`}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 py-1">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{bi("Optimizing & uploading image...", "Đang tối ưu & tải ảnh lên...")}</span>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <Upload className="h-4 w-4 text-indigo-500" />
                <span>
                  {bi("Choose image, drag & drop, or paste (Ctrl+V)", "Chọn ảnh, kéo thả hoặc dán (Ctrl+V)")}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {bi("Supports JPG, PNG, WebP, GIF • Auto-compressed", "Hỗ trợ JPG, PNG, WebP, GIF • Tự động nén gọn nhẹ")}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-1.5">
          <input
            type="url"
            value={urlDraft}
            onChange={(e) => handleApplyUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="w-full h-10 px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {previewBroken && (
            <p className="text-[11px] text-rose-500 flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>
                {bi("Could not load image from this URL. Please check the link.", "Không tải được ảnh từ đường dẫn này. Hãy kiểm tra lại URL.")}
              </span>
            </p>
          )}
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleFileChange}
        className="hidden"
      />

      {errorMsg && (
        <p className="text-[11px] text-rose-600 dark:text-rose-400 font-medium flex items-center gap-1">
          <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
          <span>{errorMsg}</span>
        </p>
      )}
    </div>
  );
}
