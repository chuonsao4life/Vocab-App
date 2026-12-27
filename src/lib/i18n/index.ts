"use client";

import * as React from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Locale = "en" | "vi";

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set, get) => ({
      locale: "en",
      setLocale: (locale) => set({ locale }),
      toggleLocale: () => set({ locale: get().locale === "en" ? "vi" : "en" }),
    }),
    {
      name: "vocabapp-locale",
    }
  )
);

const DICTIONARIES = {
  en: {
    // Navigation
    "nav.dashboard": "Overview",
    "nav.decks": "Decks",
    "nav.srs": "SRS",
    "nav.games": "Games",
    "nav.dictation": "Dictation",
    "nav.writing": "AI Writing",
    "nav.reading": "Reading",
    "nav.grammar": "Grammar",
    "nav.blog": "Blog",
    "nav.shop": "Shop",
    "nav.leaderboard": "Leaderboard",
    "nav.myDecks": "My Decks",
    "nav.admin": "Admin",
    "nav.login": "Sign In",
    "nav.signup": "Sign Up",
    "nav.logout": "Sign Out",
    "nav.learner": "Learner",
    "nav.streakTooltip": "Daily study streak",
    "nav.coinsTooltip": "Accumulated coins",
    "nav.diamondsTooltip": "AI assistant diamonds",
    "nav.soundOn": "Sound: On",
    "nav.soundOff": "Sound: Off",
    "nav.muteSound": "Mute sound",
    "nav.unmuteSound": "Unmute sound",
    "nav.accountMenu": "Personal account",
    "nav.openMenu": "Open menu",
    "nav.savedToSrs": "Saved word to SRS",
    "nav.closeNotice": "Close notification",
    "nav.days": "days",

    // Footer
    "footer.tagline": "Accelerate English fluency with modern spaced repetition",
    "footer.overview": "Overview",
    "footer.decks": "Vocabulary Decks",
    "footer.grammar": "Grammar",
    "footer.practice": "Skill Practice",
    "footer.copyright": "© 2025 VocabApp. Independent, effective, breakthrough language mastery.",
    "footer.status": "System ready",
    "footer.cefr": "CEFR A1 - C2 Standard",

    // Common Actions
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.saveChanges": "Save Changes",
    "common.close": "Close",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.confirm": "Confirm",
    "common.loading": "Loading...",
    "common.optional": "optional",
    "common.all": "All",
    "common.words": "words",
  },
  vi: {
    // Navigation
    "nav.dashboard": "Tổng quan",
    "nav.decks": "Kho từ",
    "nav.srs": "SRS",
    "nav.games": "Game",
    "nav.dictation": "Dictation",
    "nav.writing": "Viết AI",
    "nav.reading": "Đọc báo",
    "nav.grammar": "Ngữ pháp",
    "nav.blog": "Blog",
    "nav.shop": "Cửa hàng",
    "nav.leaderboard": "Xếp hạng",
    "nav.myDecks": "Kho từ của tôi",
    "nav.admin": "Quản trị",
    "nav.login": "Đăng nhập",
    "nav.signup": "Đăng ký",
    "nav.logout": "Đăng xuất",
    "nav.learner": "Học viên",
    "nav.streakTooltip": "Chuỗi ngày học liên tục",
    "nav.coinsTooltip": "Số xu tích lũy",
    "nav.diamondsTooltip": "Kim cương trợ lý AI",
    "nav.soundOn": "Âm thanh: Đang bật",
    "nav.soundOff": "Âm thanh: Đang tắt",
    "nav.muteSound": "Tắt âm thanh",
    "nav.unmuteSound": "Bật âm thanh",
    "nav.accountMenu": "Tài khoản cá nhân",
    "nav.openMenu": "Mở menu",
    "nav.savedToSrs": "Đã lưu từ vựng vào SRS",
    "nav.closeNotice": "Đóng thông báo",
    "nav.days": "ngày",

    // Footer
    "footer.tagline": "Tăng tốc phản xạ tiếng Anh theo phong cách hiện đại",
    "footer.overview": "Tổng quan",
    "footer.decks": "Kho từ vựng",
    "footer.grammar": "Ngữ pháp",
    "footer.practice": "Luyện kỹ năng",
    "footer.copyright": "© 2025 VocabApp. Độc lập, hiệu quả, bứt phá năng lực ngôn ngữ.",
    "footer.status": "Hệ thống sẵn sàng",
    "footer.cefr": "Tiêu chuẩn CEFR A1 - C2",

    // Common Actions
    "common.cancel": "Hủy",
    "common.save": "Lưu",
    "common.saveChanges": "Lưu thay đổi",
    "common.close": "Đóng",
    "common.delete": "Xóa",
    "common.edit": "Sửa",
    "common.confirm": "Xác nhận",
    "common.loading": "Đang tải...",
    "common.optional": "tùy chọn",
    "common.all": "Tất cả",
    "common.words": "từ",
  },
} as const;

export type TranslationKey = keyof typeof DICTIONARIES.en;

/**
 * Helper dịch trực tiếp chuỗi có tham số nội suy {key}.
 */
export function translate(
  locale: Locale,
  key: TranslationKey,
  params?: Record<string, string | number>
): string {
  const dict = DICTIONARIES[locale] ?? DICTIONARIES.en;
  let text: string = dict[key] ?? DICTIONARIES.en[key] ?? key;
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    });
  }
  return text;
}

/**
 * Hook i18n dùng trong toàn bộ Client Components.
 * - `t(key, params)`: tra cứu từ điển chuẩn theo key.
 * - `bi(en, vi)`: chọn nhanh chuỗi theo ngôn ngữ hiện tại (mặc định English).
 */
export function useI18n() {
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const toggleLocale = useLocaleStore((s) => s.toggleLocale);

  const t = React.useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) =>
      translate(locale, key, params),
    [locale]
  );

  const bi = React.useCallback(
    <T = string>(enText: T, viText: T): T => (locale === "en" ? enText : viText),
    [locale]
  );

  return {
    locale,
    isEn: locale === "en",
    isVi: locale === "vi",
    setLocale,
    toggleLocale,
    t,
    bi,
  };
}
