"use client";

import * as React from "react";
import { ShoppingBag, Coins, Palette, Volume2, Sparkles, Check, Lock } from "lucide-react";
import { useGameStore } from "@/lib/store/use-game-store";
import { formatCurrency } from "@/lib/utils";

interface ShopThemeItem {
  id: "default" | "cyberpunk" | "paper" | "midnight";
  name: string;
  category: "theme";
  priceCoins: number;
  description: string;
  previewBg: string;
  previewBorder: string;
  previewText: string;
}

const THEME_CATALOG: ShopThemeItem[] = [
  {
    id: "default",
    name: "Default Pro Slate",
    category: "theme",
    priceCoins: 0,
    description: "Giao diện hiện đại tối giản với tông xám slate thanh lịch, cân bằng độ tương phản WCAG AAA.",
    previewBg: "bg-slate-900",
    previewBorder: "border-slate-700",
    previewText: "text-emerald-400",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk Neon Studio",
    category: "theme",
    priceCoins: 300,
    description: "Nền đen Carbon huyền bí kết hợp ánh sáng Neon hồng và dạ quang xanh Cyan 16px.",
    previewBg: "bg-zinc-950",
    previewBorder: "border-pink-500",
    previewText: "text-cyan-400",
  },
  {
    id: "paper",
    name: "Paper Academic Warmth",
    category: "theme",
    priceCoins: 450,
    description: "Tông giấy ngà ấm áp mô phỏng trang sách cổ điển, chống mỏi mắt khi đọc trong thời gian dài.",
    previewBg: "bg-amber-950",
    previewBorder: "border-amber-600",
    previewText: "text-amber-200",
  },
  {
    id: "midnight",
    name: "Midnight OLED Contrast",
    category: "theme",
    priceCoins: 600,
    description: "Nền đen tuyệt đối, viền sắc sảo và chữ trắng tinh khiết, tiết kiệm năng lượng cho màn hình OLED.",
    previewBg: "bg-black",
    previewBorder: "border-zinc-800",
    previewText: "text-white",
  },
];

export default function ShopPage() {
  const { coins, equippedTheme, ownedThemes, equipTheme, buyTheme } = useGameStore();
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const handleAction = (theme: ShopThemeItem) => {
    const isOwned = ownedThemes.includes(theme.id);
    if (isOwned) {
      equipTheme(theme.id);
      setFeedback(`Đã kích hoạt giao diện "${theme.name}"!`);
    } else {
      const success = buyTheme(theme.id, theme.priceCoins);
      if (success) {
        equipTheme(theme.id);
        setFeedback(`Mua thành công và kích hoạt giao diện "${theme.name}"!`);
      } else {
        setFeedback("Không đủ Coin để mở khóa vật phẩm này! Hãy tích lũy thêm từ các ván phản xạ.");
      }
    }
    setTimeout(() => setFeedback(null), 3500);
  };

  return (
    <div className="space-y-8 select-none">
      {/* ========================================================================= */}
      {/* 1. HEADER SHOP BENTO */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-3xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white">
              Cửa hàng giao diện & Âm thanh
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Dùng Coin tích lũy từ các hoạt động học tập để mở khóa giao diện đạt chuẩn WCAG AAA.
          </p>
        </div>

        {/* Số dư Coin khả dụng */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-b from-amber-50 to-yellow-100/80 dark:from-amber-950/60 dark:to-yellow-950/40 border border-amber-300/80 dark:border-amber-700/60 shadow-xs">
          <Coins className="h-5 w-5 text-amber-500" />
          <span className="text-xs text-amber-800 dark:text-amber-200 font-semibold">Số dư khả dụng:</span>
          <span className="text-lg font-black text-amber-700 dark:text-amber-300 font-mono tabular-nums">
            {formatCurrency(coins)}
          </span>
        </div>
      </div>

      {feedback && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm font-semibold flex items-center gap-2.5 animate-in fade-in shadow-xs">
          <Sparkles className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* DANH MỤC GIAO DIỆN HỌC TẬP (THEMES) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="h-5 w-5 text-emerald-600" />
          <h2 className="text-xl font-extrabold font-display text-slate-900 dark:text-white">
            Bộ giao diện động
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {THEME_CATALOG.map((theme) => {
            const isOwned = ownedThemes.includes(theme.id);
            const isEquipped = equippedTheme === theme.id;

            return (
              <div
                key={theme.id}
                className={`p-6 rounded-3xl border transition-all duration-200 space-y-4 relative overflow-hidden flex flex-col justify-between shadow-xs ${
                  isEquipped
                    ? "bg-white dark:bg-[#121826] border-emerald-500 ring-2 ring-emerald-500/20"
                    : "bg-white dark:bg-[#121826] border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white font-display">
                        {theme.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {theme.description}
                      </p>
                    </div>

                    {isEquipped ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200 border border-emerald-300">
                        <Check className="h-3 w-3" /> Đang dùng
                      </span>
                    ) : isOwned ? (
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        Đã sở hữu
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border border-amber-300/80 shadow-2xs">
                        {theme.priceCoins} 🪙
                      </span>
                    )}
                  </div>

                  {/* Khung Preview màu sắc */}
                  <div className={`mt-4 h-24 w-full rounded-2xl p-4 border ${theme.previewBg} ${theme.previewBorder} flex flex-col justify-between shadow-inner`}>
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-bold ${theme.previewText}`}>Vocabulary Card</span>
                      <span className="text-[10px] text-zinc-400 font-mono">Level 3 (7d)</span>
                    </div>
                    <div className="text-sm font-bold text-white">resilient • /rɪˈzɪl.jənt/</div>
                    <div className="text-[10px] text-zinc-400 font-mono">WCAG AAA Contrast Ratio: 8.5:1</div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  {isEquipped ? (
                    <button
                      disabled
                      className="btn-tactile-secondary py-2.5 px-5 text-xs opacity-60 cursor-default"
                    >
                      Đang kích hoạt
                    </button>
                  ) : isOwned ? (
                    <button
                      onClick={() => handleAction(theme)}
                      className="btn-tactile-primary py-2.5 px-5 text-xs"
                    >
                      Kích hoạt giao diện
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAction(theme)}
                      className="btn-tactile-amber py-2.5 px-5 text-xs inline-flex items-center gap-1.5"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      <span>Mở khóa ({theme.priceCoins} Xu)</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
