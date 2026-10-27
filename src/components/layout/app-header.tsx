"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Flame,
  Coins,
  Gem,
  Volume2,
  VolumeX,
  Sparkles,
  BookOpen,
  Layers,
  Trophy,
  ShoppingBag,
  Gamepad2,
  Headphones,
  PenTool,
  BookmarkCheck,
  User,
  LogIn,
  LogOut,
  Shield,
} from "lucide-react";
import { useGameStore } from "@/lib/store/use-game-store";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { useAuth } from "@/components/auth/auth-provider";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function AppHeader() {
  const pathname = usePathname();
  const { user, profile, isLoading, signOut } = useAuth();
  const { coins, diamonds, currentStreak, equippedTheme, soundEnabled, setSoundEnabled } = useGameStore();
  const { savedNotification, clearNotification } = useSrsSaver();

  const displayStreak = profile?.streak_count ?? currentStreak;
  const displayCoins = profile?.coins ?? coins;
  const displayName = profile?.display_name || user?.email?.split("@")[0] || "Học viên";
  const isAdmin = profile?.role === "admin";

  // Áp dụng data-theme lên document element khi mount hoặc đổi theme
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", equippedTheme);
  }, [equippedTheme]);

  const navLinks = [
    { href: "/", label: "Dashboard", icon: Sparkles },
    { href: "/decks", label: "Kho từ", icon: BookOpen },
    { href: "/study/games", label: "Ôn tập", icon: Gamepad2 },
    { href: "/dictation", label: "Dictation", icon: Headphones },
    { href: "/writing", label: "IELTS Writing", icon: PenTool },
    { href: "/reading", label: "Đọc báo", icon: BookOpen },
    { href: "/grammar", label: "Ngữ pháp", icon: Layers },
    { href: "/shop", label: "Cửa hàng", icon: ShoppingBag },
    { href: "/leaderboard", label: "Xếp hạng", icon: Trophy },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          {/* LOGO & BRAND */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary to-violet-600 flex items-center justify-center text-white shadow-md shadow-primary/25 transition-transform group-hover:scale-105">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
                VocabApp
              </span>
            </Link>

            {/* DESKTOP NAV LINKS */}
            <nav className="hidden lg:flex items-center gap-1 overflow-x-auto py-1 scrollbar-none">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* GAMIFICATION STATS & CONTROLS */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            {/* STREAK BADGE */}
            <Link href="/leaderboard" className="group">
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 text-orange-600 dark:text-orange-400 font-bold text-xs shadow-sm transition-transform group-hover:scale-105">
                <Flame className="h-4 w-4 text-orange-500 animate-pulse" />
                <span className="tabular-nums">{displayStreak}d</span>
              </div>
            </Link>

            {/* COINS COUNTER */}
            <Link href="/shop" className="group">
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 font-bold text-xs shadow-sm transition-transform group-hover:scale-105">
                <Coins className="h-4 w-4 text-amber-500" />
                <span className="tabular-nums">{formatCurrency(displayCoins)}</span>
              </div>
            </Link>

            {/* DIAMONDS COUNTER */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 font-bold text-xs shadow-sm">
              <Gem className="h-4 w-4 text-cyan-500" />
              <span className="tabular-nums">{diamonds}</span>
            </div>

            {/* SOUND FX TOGGLE */}
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0 rounded-xl text-muted-foreground hover:text-foreground"
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? "Tắt âm thanh" : "Bật âm thanh"}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-rose-500" />}
            </Button>

            {/* AUTH ACTIONS */}
            {isLoading ? (
              <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
            ) : user ? (
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 text-xs font-semibold"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    <span>Admin</span>
                  </Link>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => signOut()}
                  className="h-8 px-2.5 text-xs rounded-xl"
                  title="Đăng xuất"
                >
                  <LogOut className="h-3.5 w-3.5 mr-1 text-rose-500" />
                  <span>Đăng xuất</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/login"
                  className="px-2.5 py-1 rounded-xl text-xs font-semibold border border-border hover:bg-muted"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/signup"
                  className="px-2.5 py-1 rounded-xl text-xs font-bold bg-primary text-primary-foreground hover:opacity-90 shadow-xs"
                >
                  Đăng ký
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE HORIZONTAL SUBNAV */}
        <div className="lg:hidden flex items-center gap-1 overflow-x-auto px-4 py-2 border-t border-border/40 scrollbar-none bg-muted/20">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                  isActive ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      </header>

      {/* TOAST THÔNG BÁO LƯU TỪ VỰNG THÀNH CÔNG VÀO KHO SRS */}
      {savedNotification && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-card border-2 border-emerald-500/60 shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-4 max-w-sm">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center flex-shrink-0">
            <BookmarkCheck className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-500 uppercase tracking-wider">
              ĐÃ LƯU VÀO KHO SRS (LEVEL 0)
            </div>
            <div className="font-bold text-sm text-foreground">
              "{savedNotification.word}"
            </div>
            <div className="text-xs text-muted-foreground line-clamp-1">
              {savedNotification.meaning}
            </div>
          </div>
          <button
            onClick={clearNotification}
            className="text-muted-foreground hover:text-foreground ml-auto"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}
