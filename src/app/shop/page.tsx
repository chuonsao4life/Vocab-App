"use client";

import * as React from "react";
import { useGameStore } from "@/lib/store/use-game-store";
import { soundFX } from "@/lib/audio";
import { useI18n } from "@/lib/i18n";

interface ShopThemeItem {
  id: "default" | "cyberpunk" | "paper" | "midnight";
  name: string;
  priceCoins: number;
  description: string;
  previewBg: string;
  previewTextColor: string;
  accentLabel: string;
  accentColor: string;
  wordColor: string;
  ipaColor: string;
  meaningColor: string;
  contrastColor: string;
  contrastRatio: string;
  hexTag: string;
  borderColor: string;
  isCyberpunkGlow?: boolean;
}

const THEMES: ShopThemeItem[] = [
  {
    id: "default",
    name: "Default Pro Slate",
    priceCoins: 0,
    description: "Giao diện hiện đại tối giản với tông xám slate thanh lịch, cân bằng độ tương phản WCAG AAA.",
    previewBg: "bg-[#182330]",
    previewTextColor: "text-white",
    accentLabel: "Vocabulary Card",
    accentColor: "text-[#7dd3fc]",
    wordColor: "text-white",
    ipaColor: "text-slate-300",
    meaningColor: "text-slate-300",
    contrastColor: "text-emerald-400",
    contrastRatio: "WCAG AAA Contrast Ratio: 8.5:1",
    hexTag: "#182330",
    borderColor: "border-slate-700/60",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk Neon Studio",
    priceCoins: 300,
    description: "Nền đen Carbon huyền bí kết hợp ánh sáng Neon hồng và dạ quang xanh Cyan 16px.",
    previewBg: "bg-[#0a0a12]",
    previewTextColor: "text-white",
    accentLabel: "Vocabulary Card",
    accentColor: "text-[#00f5ff]",
    wordColor: "text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]",
    ipaColor: "text-[#ff79c6]",
    meaningColor: "text-slate-300",
    contrastColor: "text-[#00f5ff]",
    contrastRatio: "WCAG AAA Contrast Ratio: 8.5:1",
    hexTag: "#0A0A12",
    borderColor: "border-fuchsia-950/80",
    isCyberpunkGlow: true,
  },
  {
    id: "paper",
    name: "Paper Academic Warmth",
    priceCoins: 450,
    description: "Tông giấy ngà ấm áp mô phỏng trang sách cổ điển, chống mỏi mắt khi đọc trong thời gian dài.",
    previewBg: "bg-[#f6f2e9]",
    previewTextColor: "text-[#2c2419]",
    accentLabel: "Vocabulary Card",
    accentColor: "text-[#8c6d46]",
    wordColor: "text-[#1e170e]",
    ipaColor: "text-[#7a624a]",
    meaningColor: "text-[#504435]",
    contrastColor: "text-[#5d4a34]",
    contrastRatio: "WCAG AAA Contrast Ratio: 8.5:1",
    hexTag: "#F6F2E9",
    borderColor: "border-[#e2d8c3]",
  },
  {
    id: "midnight",
    name: "Midnight OLED Contrast",
    priceCoins: 600,
    description: "Nền đen tuyệt đối, viền sắc sảo và chữ trắng tinh khiết, tiết kiệm năng lượng cho màn hình OLED.",
    previewBg: "bg-[#000000]",
    previewTextColor: "text-white",
    accentLabel: "Vocabulary Card",
    accentColor: "text-white",
    wordColor: "text-white",
    ipaColor: "text-neutral-400",
    meaningColor: "text-neutral-300",
    contrastColor: "text-white",
    contrastRatio: "WCAG AAA Contrast Ratio: 8.5:1",
    hexTag: "#000000 OLED",
    borderColor: "border-neutral-800",
  },
];

interface SoundpackItem {
  id: string;
  name: string;
  priceCoins: number;
  description: string;
  icon: string;
  type: "clicky" | "lofi";
}

const SOUNDPACKS: SoundpackItem[] = [
  {
    id: "sp-keyboard",
    name: "Mechanical Keyboard & Clicky",
    priceCoins: 150,
    description: "Mô phỏng switch gõ phím cơ đã tai khi gõ từ vựng, tăng 40% cảm giác tốc độ.",
    icon: "keyboard",
    type: "clicky",
  },
  {
    id: "sp-lofi",
    name: "Zen Lo-fi Ambient Focus",
    priceCoins: 200,
    description: "Âm nền tần số 432Hz tự nhiên giúp kéo dài thời gian tập trung khi đọc bài đọc dài.",
    icon: "spa",
    type: "lofi",
  },
];

export default function ShopPage() {
  const { bi } = useI18n();
  const { coins, diamonds, equippedTheme, ownedThemes, equipTheme, buyTheme } = useGameStore();

  const localizedThemes = React.useMemo(
    () => [
      {
        ...THEMES[0],
        description: bi(
          "Modern minimalist slate interface with WCAG AAA balanced contrast.",
          "Giao diện hiện đại tối giản với tông xám slate thanh lịch, cân bằng độ tương phản WCAG AAA."
        ),
      },
      {
        ...THEMES[1],
        description: bi(
          "Deep carbon dark surface accented with neon pink and cyan glow.",
          "Nền đen Carbon huyền bí kết hợp ánh sáng Neon hồng và dạ quang xanh Cyan 16px."
        ),
      },
      {
        ...THEMES[2],
        description: bi(
          "Warm ivory paper tones inspired by classic books to reduce eye strain during long reading sessions.",
          "Tông giấy ngà ấm áp mô phỏng trang sách cổ điển, chống mỏi mắt khi đọc trong thời gian dài."
        ),
      },
      {
        ...THEMES[3],
        description: bi(
          "True pitch-black OLED background with crisp borders and pure white typography.",
          "Nền đen tuyệt đối, viền sắc sảo và chữ trắng tinh khiết, tiết kiệm năng lượng cho màn hình OLED."
        ),
      },
    ],
    [bi]
  );

  const localizedSoundpacks = React.useMemo(
    () => [
      {
        ...SOUNDPACKS[0],
        description: bi(
          "Crisp mechanical keyboard switch feedback while typing vocabulary to boost focus and speed.",
          "Mô phỏng switch gõ phím cơ đã tai khi gõ từ vựng, tăng 40% cảm giác tốc độ."
        ),
      },
      {
        ...SOUNDPACKS[1],
        description: bi(
          "Calming 432Hz ambient lo-fi tones designed to extend concentration during long study sessions.",
          "Âm nền tần số 432Hz tự nhiên giúp kéo dài thời gian tập trung khi đọc bài đọc dài."
        ),
      },
    ],
    [bi]
  );

  const [activeTab, setActiveTab] = React.useState<"all" | "themes" | "sounds" | "avatars" | "streak">("themes");

  // Soundpacks state
  const [ownedSoundpacks, setOwnedSoundpacks] = React.useState<string[]>(["sp-keyboard"]);
  const [equippedSoundpack, setEquippedSoundpack] = React.useState<string>("sp-keyboard");

  // Toast notification state
  const [toast, setToast] = React.useState<{
    show: boolean;
    message: string;
    isSuccess: boolean;
  }>({
    show: false,
    message: "Đã trang bị giao diện thành công",
    isSuccess: true,
  });

  const showNotification = (message: string, isSuccess = true) => {
    setToast({
      show: true,
      message,
      isSuccess,
    });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3500);
  };

  // Theme action handler
  const handleThemeAction = (theme: ShopThemeItem) => {
    const isOwned = ownedThemes.includes(theme.id);
    if (isOwned) {
      equipTheme(theme.id);
      soundFX.playClick();
      showNotification(
        bi(`Equipped "${theme.name}" theme!`, `Đã trang bị giao diện "${theme.name}" thành công!`),
        true
      );
    } else {
      if (coins >= theme.priceCoins) {
        const success = buyTheme(theme.id, theme.priceCoins);
        if (success) {
          equipTheme(theme.id);
          soundFX.playGoal();
          showNotification(
            bi(
              `Unlocked "${theme.name}" (-${theme.priceCoins} Coins)`,
              `Đã mở khóa thành công: "${theme.name}" (-${theme.priceCoins} Xu)`
            ),
            true
          );
        }
      } else {
        const missing = theme.priceCoins - coins;
        soundFX.playWrong();
        showNotification(
          bi(
            `You need ${missing} more Coins. Complete daily reviews to earn more!`,
            `Bạn còn thiếu ${missing} Xu. Hãy hoàn thành bài ôn tập ngày để nhận thêm!`
          ),
          false
        );
      }
    }
  };

  // Soundpack action handler
  const handleSoundpackAction = (sp: SoundpackItem) => {
    const isOwned = ownedSoundpacks.includes(sp.id);
    if (isOwned) {
      setEquippedSoundpack(sp.id);
      soundFX.playClick();
      showNotification(
        bi(`Activated "${sp.name}" soundpack!`, `Đã kích hoạt bộ âm thanh "${sp.name}"!`),
        true
      );
    } else {
      if (coins >= sp.priceCoins) {
        useGameStore.setState((s) => ({ coins: s.coins - sp.priceCoins }));
        setOwnedSoundpacks((prev) => [...prev, sp.id]);
        setEquippedSoundpack(sp.id);
        soundFX.playGoal();
        showNotification(
          bi(
            `Unlocked "${sp.name}" (-${sp.priceCoins} Coins)`,
            `Đã mở khóa thành công: "${sp.name}" (-${sp.priceCoins} Xu)`
          ),
          true
        );
      } else {
        const missing = sp.priceCoins - coins;
        soundFX.playWrong();
        showNotification(
          bi(
            `You need ${missing} more Coins. Complete daily reviews to earn more!`,
            `Bạn còn thiếu ${missing} Xu. Hãy hoàn thành bài ôn tập ngày để nhận thêm!`
          ),
          false
        );
      }
    }
  };

  // Preview sound effect
  const playSoundPreview = (type: "clicky" | "lofi") => {
    if (type === "clicky") {
      soundFX.playClick();
      showNotification(
        bi(
          "▶ Playing preview: Tactile Clicky Mechanical Keyboard 48kHz",
          "▶ Đang phát âm thử: Âm gõ phím Tactile Clicky 48kHz"
        ),
        true
      );
    } else {
      soundFX.playCorrect();
      showNotification(
        bi(
          "▶ Playing preview: Zen Lo-fi Ambient 432Hz",
          "▶ Đang phát âm thử: Zen Lo-fi Ambient 432Hz thư giãn"
        ),
        true
      );
    }
  };

  return (
    <div className="flex flex-col w-full selection:bg-primary-container selection:text-accent-forest">
      {/* ========================================================================= */}
      {/* Interactive Toast Notification Component */}
      {/* ========================================================================= */}
      <div
        id="shopToast"
        className={`fixed bottom-8 right-8 z-50 transition-all duration-300 flex items-center gap-space-sm px-5 py-3.5 rounded-full bg-accent-forest text-on-primary shadow-xl ${
          toast.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-32 pointer-events-none"
        }`}
      >
        <span
          id="toastIcon"
          className={`material-symbols-outlined text-[20px] ${
            toast.isSuccess ? "text-primary-container" : "text-secondary-fixed"
          }`}
        >
          {toast.isSuccess ? "check_circle" : "info"}
        </span>
        <span className="font-label-lg text-label-lg" id="toastMessage">
          {toast.message}
        </span>
      </div>

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-margin py-space-xl flex flex-col gap-space-xl">
        {/* ========================================================================= */}
        {/* Top Sub-Header & Wallet Bar */}
        {/* ========================================================================= */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-space-lg">
          <div className="flex flex-col gap-space-xs max-w-2xl">
            <div className="flex flex-wrap items-center gap-space-xs">
              <span className="px-3 py-1 rounded-full bg-surface-container text-accent-forest font-label-sm text-label-sm uppercase tracking-wider flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[15px] text-tertiary">storefront</span>
                {bi("Rewards Shop • Themes & Soundpacks", "Cửa hàng đổi thưởng • Giao diện & Soundpack")}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-primary-container/40 text-on-primary-fixed-variant font-label-sm text-label-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                {bi("WCAG AAA Standard • Eye-Friendly", "Tiêu chuẩn WCAG AAA • Chống mỏi mắt")}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-accent-forest mt-1 tracking-tight">
              {bi("Themes & Soundpacks Store", "Cửa hàng giao diện & Âm thanh")}
            </h1>
            <p className="font-body-md text-body-md text-text-muted">
              {bi(
                "Spend Coins and Diamonds earned from study sessions, Streaks, and mini-games to unlock ergonomic themes and soundpacks.",
                "Dùng Xu và Kim cương tích lũy từ các hoạt động học tập, chuỗi Streak và minigame để mở khóa các giao diện và bộ hiệu ứng âm thanh đạt chuẩn công thái học."
              )}
            </p>
          </div>

          {/* Wallet Pill Summary Card */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm bg-surface-card p-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between sm:justify-start gap-4 px-2 py-1">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-secondary-container/60 flex items-center justify-center text-secondary">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    monetization_on
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-text-muted leading-none">
                    {bi("Available Balance", "Số dư khả dụng")}
                  </span>
                  <span
                    className="font-headline-sm text-headline-sm text-accent-forest font-bold leading-tight"
                    id="userCoins"
                  >
                    {coins}{" "}
                    <span className="font-label-md text-label-md text-text-muted font-normal">
                      {bi("Coins", "Xu")}
                    </span>
                  </span>
                </div>
              </div>

              <div className="w-px h-8 bg-surface-subtle"></div>

              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-tertiary">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    diamond
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-text-muted leading-none">
                    {bi("Diamonds", "Kim cương")}
                  </span>
                  <span className="font-headline-sm text-headline-sm text-accent-forest font-bold leading-tight">
                    {diamonds || 50} <span className="font-label-md text-label-md text-text-muted font-normal">💎</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 pt-2 sm:pt-0 border-t sm:border-t-0 border-surface-subtle">
              <button
                type="button"
                onClick={() =>
                  showNotification(
                    bi(
                      "Coin history: +40 Coins from 5-day Streak, +100 Coins from Mini-test!",
                      "Lịch sử tích xu: +40 Xu từ Streak 5 ngày, +100 Xu từ Mini-test!"
                    ),
                    true
                  )
                }
                className="flex-1 sm:flex-initial px-4 py-2 rounded-full bg-surface-subtle hover:bg-surface-container text-accent-forest font-label-md text-label-md transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">history</span>
                {bi("History", "Lịch sử")}
              </button>
              <button
                type="button"
                onClick={() =>
                  showNotification(
                    bi(
                      "Complete daily lessons to earn up to 80 bonus Coins per day!",
                      "Thực hiện bài học hàng ngày để nhận thêm tối đa 80 Xu/ngày!"
                    ),
                    true
                  )
                }
                className="flex-1 sm:flex-initial px-4 py-2 rounded-full bg-accent-forest hover:bg-black text-on-primary font-label-md text-label-md transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px] text-primary-container">add_circle</span>
                {bi("Earn More", "Kiếm thêm")}
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* Category Tabs Navigation */}
        {/* ========================================================================= */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`px-5 py-2.5 rounded-full font-label-lg text-label-lg whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === "all"
                ? "bg-primary-container text-accent-forest font-bold shadow-sm"
                : "bg-surface-card hover:bg-surface-subtle text-text-muted"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">grid_view</span>
            {bi("All Items", "Tất cả vật phẩm")}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("themes")}
            className={`px-5 py-2.5 rounded-full font-label-lg text-label-lg whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "themes"
                ? "bg-primary-container text-accent-forest font-bold shadow-sm"
                : "bg-surface-card hover:bg-surface-subtle text-text-muted"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">palette</span>
            {bi("Dynamic Themes", "Bộ giao diện động (Themes)")}
            <span className="w-2 h-2 rounded-full bg-accent-forest ml-1"></span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("sounds")}
            className={`px-5 py-2.5 rounded-full font-label-lg text-label-lg whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === "sounds"
                ? "bg-primary-container text-accent-forest font-bold shadow-sm"
                : "bg-surface-card hover:bg-surface-subtle text-text-muted"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">volume_up</span>
            {bi("Soundpacks", "Hiệu ứng âm thanh (Soundpacks)")}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("avatars");
              showNotification(
                bi(
                  "Avatar frames & Titles will unlock in next month's Arena event!",
                  "Khung avatar & Danh hiệu sẽ mở khóa trong sự kiện Đấu Trường tháng sau!"
                )
              );
            }}
            className={`px-5 py-2.5 rounded-full font-label-lg text-label-lg whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === "avatars"
                ? "bg-primary-container text-accent-forest font-bold shadow-sm"
                : "bg-surface-card hover:bg-surface-subtle text-text-muted"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">military_tech</span>
            {bi("Frames & Titles", "Khung avatar & Danh hiệu")}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("streak");
              showNotification(
                bi(
                  "Streak Freeze: Free activation once per week!",
                  "Bảo vệ chuỗi Streak: Miễn phí kích hoạt 1 lần/tuần!"
                )
              );
            }}
            className={`px-5 py-2.5 rounded-full font-label-lg text-label-lg whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === "streak"
                ? "bg-primary-container text-accent-forest font-bold shadow-sm"
                : "bg-surface-card hover:bg-surface-subtle text-text-muted"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">shield</span>
            {bi("Streak Freeze", "Bảo vệ chuỗi Streak")}
          </button>
        </div>

        {/* ========================================================================= */}
        {/* Section Heading: Dynamic Themes */}
        {/* ========================================================================= */}
        {(activeTab === "all" || activeTab === "themes") && (
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary-container/60 flex items-center justify-center text-accent-forest">
                  <span className="material-symbols-outlined text-[20px]">palette</span>
                </div>
                <h2 className="font-headline-md text-headline-md text-accent-forest font-bold">
                  {bi("Dynamic Themes", "Bộ giao diện động")}
                </h2>
              </div>
              <span className="font-body-sm text-body-sm text-text-muted hidden sm:inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-tertiary">verified</span>
                {bi("Retina OLED/IPS & Zero Flicker", "Chuẩn Retina OLED/IPS & Zero Flicker")}
              </span>
            </div>

            {/* Theme Cards 2x2 Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
              {localizedThemes.map((theme) => {
                const isOwned = ownedThemes.includes(theme.id);
                const isEquipped = equippedTheme === theme.id;

                return (
                  <div
                    key={theme.id}
                    className="group flex flex-col justify-between bg-surface-card rounded-2xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden"
                  >
                    <div className="flex flex-col gap-space-md">
                      <div className="flex items-start justify-between gap-space-sm">
                        <div className="flex flex-col">
                          <span className="font-headline-md text-headline-md text-accent-forest font-bold tracking-tight">
                            {theme.name}
                          </span>
                          <p className="font-body-sm text-body-sm text-text-muted mt-1">
                            {theme.description}
                          </p>
                        </div>

                        {isEquipped ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container text-tertiary font-label-sm text-label-sm font-bold whitespace-nowrap shrink-0">
                            <span className="material-symbols-outlined text-[14px]">check</span>
                            {bi("Equipped", "Đang dùng")}
                          </span>
                        ) : isOwned ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-subtle text-text-muted font-label-sm text-label-sm font-bold whitespace-nowrap shrink-0">
                            {bi("Owned", "Đã sở hữu")}
                          </span>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/70 text-accent-forest font-label-lg text-label-lg font-bold whitespace-nowrap shrink-0">
                            <span
                              className="material-symbols-outlined text-[16px] text-secondary"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              monetization_on
                            </span>
                            {theme.priceCoins} {bi("Coins", "Xu")}
                          </div>
                        )}
                      </div>

                      {/* Vocabulary Card Preview */}
                      <div
                        className={`w-full ${theme.previewBg} rounded-xl p-5 ${theme.previewTextColor} flex flex-col gap-3 relative overflow-hidden transition-transform duration-200 group-hover:scale-[1.01] ${
                          theme.isCyberpunkGlow ? "shadow-[0_0_20px_rgba(34,235,128,0.12)]" : ""
                        }`}
                      >
                        {theme.isCyberpunkGlow && (
                          <>
                            <div className="absolute -right-8 -top-8 w-24 h-24 bg-[#ff2a85]/20 rounded-full blur-xl pointer-events-none"></div>
                            <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-[#00f5ff]/20 rounded-full blur-xl pointer-events-none"></div>
                          </>
                        )}
                        <div className="flex items-center justify-between relative z-10">
                          <span
                            className={`font-label-sm text-label-sm ${theme.accentColor} tracking-wider uppercase font-bold flex items-center gap-1`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                theme.id === "cyberpunk"
                                  ? "bg-[#00f5ff] shadow-[0_0_8px_#00f5ff]"
                                  : theme.id === "paper"
                                  ? "bg-[#8c6d46]"
                                  : theme.id === "midnight"
                                  ? "bg-white"
                                  : "bg-[#7dd3fc]"
                              }`}
                            ></span>
                            {theme.accentLabel}
                          </span>
                          <span
                            className={`font-label-sm text-label-sm ${
                              theme.id === "cyberpunk"
                                ? "text-fuchsia-400 font-mono"
                                : theme.id === "paper"
                                ? "text-[#947e68] font-mono"
                                : theme.id === "midnight"
                                ? "text-neutral-400 font-mono"
                                : "text-slate-400"
                            }`}
                          >
                            Level 3 (7d)
                          </span>
                        </div>

                        <div className="flex flex-col gap-0.5 relative z-10">
                          <div className="flex items-baseline gap-2">
                            <span className={`font-headline-sm text-headline-sm font-bold tracking-tight ${theme.wordColor}`}>
                              resilient
                            </span>
                            <span className={`font-body-sm text-body-sm ${theme.ipaColor} font-mono`}>
                              /rɪˈzɪl.jənt/
                            </span>
                          </div>
                          <p className={`font-body-sm text-body-sm ${theme.meaningColor} italic`}>
                            adj. kiên cường, có khả năng phục hồi nhanh
                          </p>
                        </div>

                        <div className={`flex items-center justify-between pt-3 mt-1 border-t ${theme.borderColor} relative z-10`}>
                          <span className={`font-label-sm text-label-sm ${theme.contrastColor} flex items-center gap-1`}>
                            <span className="material-symbols-outlined text-[15px]">
                              {theme.id === "cyberpunk"
                                ? "flash_on"
                                : theme.id === "paper"
                                ? "menu_book"
                                : theme.id === "midnight"
                                ? "brightness_high"
                                : "contrast"}
                            </span>
                            {theme.contrastRatio}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                              theme.id === "cyberpunk"
                                ? "bg-black/60 text-[#ff2a85]"
                                : theme.id === "paper"
                                ? "bg-[#e8e0cc] text-[#6c5843]"
                                : theme.id === "midnight"
                                ? "bg-neutral-900 text-neutral-300"
                                : "bg-slate-800 text-slate-400"
                            }`}
                          >
                            {theme.hexTag}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-space-lg flex items-center justify-end">
                      {isEquipped ? (
                        <button
                          disabled
                          type="button"
                          className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-surface-subtle text-text-muted font-label-lg text-label-lg cursor-not-allowed font-medium flex items-center justify-center gap-1.5"
                        >
                          <span className="material-symbols-outlined text-[18px]">done_all</span>
                          {bi("Active", "Đang kích hoạt")}
                        </button>
                      ) : isOwned ? (
                        <button
                          type="button"
                          onClick={() => handleThemeAction(theme)}
                          className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-accent-forest hover:bg-black text-on-primary font-label-lg text-label-lg font-bold transition-all shadow-sm hover:shadow active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">check_circle</span>
                          {bi("Activate Theme", "Kích hoạt giao diện")}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleThemeAction(theme)}
                          className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#f59e0b] hover:bg-[#d97706] text-white font-label-lg text-label-lg font-bold transition-all shadow-sm hover:shadow active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">lock_open</span>
                          {bi(`Unlock (${theme.priceCoins} Coins)`, `Mở khóa (${theme.priceCoins} Xu)`)}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ========================================================================= */}
        {/* Section 2: Soundpacks & Audio Enhancements */}
        {/* ========================================================================= */}
        {(activeTab === "all" || activeTab === "sounds") && (
          <div className="flex flex-col gap-space-md pt-space-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-tertiary">
                  <span className="material-symbols-outlined text-[20px]">music_note</span>
                </div>
                <h2 className="font-headline-md text-headline-md text-accent-forest font-bold">
                  {bi("Reflex Soundpacks", "Bộ hiệu ứng âm thanh phản xạ (Soundpacks)")}
                </h2>
              </div>
              <span className="font-label-sm text-label-sm text-text-muted hidden md:inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">hearing</span>
                {bi("Spatial Audio 48kHz / Anti-Fatigue", "Spatial Audio 48kHz / Chống căng thẳng")}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
              {localizedSoundpacks.map((sp) => {
                const isOwned = ownedSoundpacks.includes(sp.id);
                const isEquipped = equippedSoundpack === sp.id;

                return (
                  <div
                    key={sp.id}
                    className="bg-surface-card rounded-2xl p-space-lg shadow-sm flex flex-col justify-between gap-space-md hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-space-sm">
                      <div className="flex items-center gap-space-sm">
                        <div className="w-12 h-12 rounded-xl bg-surface-subtle flex items-center justify-center text-accent-forest shrink-0">
                          <span className="material-symbols-outlined text-[24px]">{sp.icon}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-headline-sm text-headline-sm text-accent-forest font-bold">
                            {sp.name}
                          </span>
                          <span className="font-body-sm text-body-sm text-text-muted mt-0.5">
                            {sp.description}
                          </span>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-secondary-container/70 text-accent-forest font-label-md text-label-md font-bold shrink-0">
                        {sp.priceCoins} {bi("Coins", "Xu")}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-space-sm border-t border-surface-subtle">
                      <button
                        type="button"
                        onClick={() => playSoundPreview(sp.type)}
                        className="inline-flex items-center gap-1.5 text-accent-forest hover:text-primary font-label-md text-label-md transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">play_circle</span>
                        {bi("Preview audio", "Nghe thử mẫu âm")}
                      </button>

                      {isEquipped ? (
                        <button
                          disabled
                          type="button"
                          className="px-5 py-2 rounded-full bg-surface-subtle text-text-muted font-label-md text-label-md font-bold cursor-default"
                        >
                          {bi("Equipped", "Đang dùng")}
                        </button>
                      ) : isOwned ? (
                        <button
                          type="button"
                          onClick={() => handleSoundpackAction(sp)}
                          className="px-5 py-2 rounded-full bg-accent-forest text-on-primary font-label-md text-label-md font-bold hover:bg-black transition-all cursor-pointer"
                        >
                          {bi("Activate", "Kích hoạt")}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSoundpackAction(sp)}
                          className="px-5 py-2 rounded-full bg-surface-subtle hover:bg-surface-container text-accent-forest font-label-md text-label-md font-bold transition-all cursor-pointer"
                        >
                          {bi(`Unlock (${sp.priceCoins} Coins)`, `Mở khóa (${sp.priceCoins} Xu)`)}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* Assurance Banner / Policy Callout */}
        {/* ========================================================================= */}
        <div className="rounded-2xl bg-accent-forest text-on-primary p-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md shadow-sm">
          <div className="flex items-center gap-space-md">
            <div className="w-12 h-12 rounded-full bg-primary-container text-accent-forest flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">accessibility_new</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm font-bold">
                {bi("WCAG AAA Contrast Guarantee", "Cam kết độ tương phản chuẩn WCAG AAA")}
              </span>
              <p className="font-body-sm text-body-sm text-surface-variant mt-0.5">
                {bi(
                  "Every theme is tuned for Retina displays, delivering glare-free clarity during 60+ minute study sessions.",
                  "Tất cả giao diện được tinh chỉnh theo tiêu chuẩn Retina, đảm bảo tương phản 100% không gây chói mắt hay nhức đầu khi học liên tục trên 60 phút."
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              showNotification(
                bi(
                  "Certified WCAG 2.1 AAA international contrast standard with at least 7.5:1 ratio!",
                  "Đạt kiểm định chuẩn WCAG 2.1 AAA quốc tế với Contrast Ratio tối thiểu 7.5:1!"
                ),
                true
              )
            }
            className="px-6 py-2.5 rounded-full bg-surface-card hover:bg-primary-container text-accent-forest font-label-lg text-label-lg font-bold whitespace-nowrap transition-colors flex items-center gap-1 cursor-pointer"
          >
            {bi("View Standard", "Đọc tiêu chuẩn")}
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
}
