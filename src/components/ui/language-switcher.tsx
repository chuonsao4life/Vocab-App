"use client";

import * as React from "react";
import { Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className = "" }: LanguageSwitcherProps) {
  const { locale, setLocale } = useI18n();

  // Đồng bộ thuộc tính <html lang="..."> mỗi khi đổi ngôn ngữ
  React.useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  return (
    <div
      className={`inline-flex items-center rounded-full bg-surface-subtle border border-hairline-border p-0.5 text-[11px] font-bold select-none ${className}`}
      role="group"
      aria-label="Language switcher"
    >
      <Globe className="h-3.5 w-3.5 text-text-muted ml-2 mr-1 hidden sm:block flex-shrink-0" />
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
          locale === "en"
            ? "bg-accent-forest text-primary-container shadow-2xs"
            : "text-text-muted hover:text-accent-forest"
        }`}
        aria-pressed={locale === "en"}
        title="Switch to English"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("vi")}
        className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
          locale === "vi"
            ? "bg-accent-forest text-primary-container shadow-2xs"
            : "text-text-muted hover:text-accent-forest"
        }`}
        aria-pressed={locale === "vi"}
        title="Chuyển sang Tiếng Việt"
      >
        VI
      </button>
    </div>
  );
}
