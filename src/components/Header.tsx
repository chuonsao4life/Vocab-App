"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGameStore } from "@/lib/store/use-game-store";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { useAuth } from "@/components/auth/auth-provider";
import { formatCurrency } from "@/lib/utils";

interface NavRoute {
  href: string;
  label: string;
  icon?: string;
}

const NAV_ROUTES: NavRoute[] = [
  { href: "/", label: "Tổng quan" },
  { href: "/decks", label: "Kho từ" },
  { href: "/study/srs", label: "SRS" },
  { href: "/study/games", label: "Game" },
  { href: "/dictation", label: "Dictation" },
  { href: "/writing", label: "Viết AI" },
  { href: "/reading", label: "Đọc báo" },
  { href: "/grammar", label: "Ngữ pháp" },
  { href: "/shop", label: "Cửa hàng" },
  { href: "/leaderboard", label: "Xếp hạng" },
];

export function Header() {
  const pathname = usePathname();
  const { user, profile, isLoading, signOut } = useAuth();
  const { coins, diamonds, currentStreak, soundEnabled, setSoundEnabled } = useGameStore();
  const { savedNotification, clearNotification } = useSrsSaver();

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const displayStreak = profile?.streak_count ?? currentStreak;
  const displayCoins = profile?.coins ?? coins;
  const displayName = profile?.display_name || user?.email?.split("@")[0] || "Học viên";
  const userInitial = (displayName || "U").charAt(0).toUpperCase();

  // Close dropdown on outside click
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile drawer on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-surface-card/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-20 max-w-[1280px] mx-auto px-margin flex items-center justify-between gap-gutter">
          {/* Logo & Pill Navigation */}
          <div className="flex items-center gap-4 xl:gap-space-xl min-w-0">
            <Link className="flex items-center gap-space-xs group flex-shrink-0" href="/">
              <div className="w-10 h-10 rounded-full bg-accent-forest flex items-center justify-center text-primary-container transition-transform duration-200 group-hover:scale-105">
                <span className="material-symbols-outlined text-[22px]">bolt</span>
              </div>
              <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-accent-forest">
                Vocab<span className="text-primary">App</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm tracking-wide uppercase">
                Fast
              </span>
            </Link>

            {/* Pill Navigation Bar */}
            <nav
              className="hidden lg:flex items-center gap-0.5 p-1 bg-surface-canvas rounded-full max-w-full overflow-x-auto scrollbar-none"
              data-active-classes="text-accent-forest font-bold bg-surface-subtle"
            >
              {NAV_ROUTES.map((route) => {
                const isActive =
                  route.href === "/"
                    ? pathname === "/"
                    : pathname === route.href || pathname.startsWith(route.href + "/");

                return (
                  <Link
                    key={route.href}
                    href={route.href}
                    className={`px-3 py-1.5 rounded-full font-label-md text-label-md whitespace-nowrap transition-all ${
                      isActive
                        ? "text-accent-forest font-bold bg-surface-subtle shadow-xs"
                        : "text-text-muted hover:text-accent-forest font-medium hover:bg-surface-subtle/50"
                    }`}
                  >
                    {route.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Status Cluster & Auth Controls */}
          <div className="flex items-center gap-space-sm flex-shrink-0">
            {/* Gamification Badges: Streak, Coins, Gems, Sound */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-subtle">
              <Link
                href="/leaderboard"
                className="flex items-center gap-1.5 px-2 py-0.5 text-accent-forest font-label-lg text-label-lg hover:opacity-80 transition-opacity"
                title="Chuỗi ngày học liên tục"
              >
                <span className="material-symbols-outlined text-[18px] text-error">
                  local_fire_department
                </span>
                <span className="tabular-nums">{displayStreak} ngày</span>
              </Link>

              <div className="w-px h-4 bg-outline-variant/40" />

              <Link
                href="/shop"
                className="flex items-center gap-1.5 px-2 py-0.5 text-accent-forest font-label-lg text-label-lg hover:opacity-80 transition-opacity"
                title="Số xu tích lũy"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  monetization_on
                </span>
                <span className="tabular-nums">{formatCurrency(displayCoins)}</span>
              </Link>

              <div className="w-px h-4 bg-outline-variant/40" />

              <div
                className="flex items-center gap-1.5 px-2 py-0.5 text-accent-forest font-label-lg text-label-lg"
                title="Kim cương trợ lý AI"
              >
                <span className="material-symbols-outlined text-[18px] text-tertiary">diamond</span>
                <span className="tabular-nums">{diamonds}</span>
              </div>

              <div className="w-px h-4 bg-outline-variant/40" />

              <button
                aria-label={soundEnabled ? "Tắt âm thanh" : "Bật âm thanh"}
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-text-muted hover:text-accent-forest transition-colors cursor-pointer"
                type="button"
                title={soundEnabled ? "Âm thanh: Đang bật" : "Âm thanh: Đang tắt"}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {soundEnabled ? "volume_up" : "volume_off"}
                </span>
              </button>
            </div>

            {/* Auth Buttons or User Avatar */}
            <div className="flex items-center gap-space-xs relative" ref={dropdownRef}>
              {isLoading ? (
                <div className="w-8 h-8 rounded-full bg-surface-subtle animate-pulse" />
              ) : user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1 pl-2 pr-1.5 rounded-full bg-surface-subtle hover:bg-surface-variant transition-colors text-accent-forest cursor-pointer"
                    aria-label="Tài khoản cá nhân"
                  >
                    <span className="text-label-md font-bold max-w-[90px] truncate hidden sm:inline-block">
                      {displayName}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-xs">
                      {userInitial}
                    </div>
                  </button>

                  {/* Dropdown Menu */}
                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-surface-card border border-hairline-border shadow-xl p-2 z-50 animate-in fade-in-0 zoom-in-95">
                      <div className="px-3 py-2 border-b border-surface-subtle">
                        <div className="text-label-md font-bold text-accent-forest truncate">
                          {displayName}
                        </div>
                        <div className="text-label-sm text-text-muted truncate">{user.email}</div>
                      </div>
                      <div className="py-1 space-y-0.5">
                        <Link
                          href="/decks"
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-label-md font-medium text-accent-forest hover:bg-surface-subtle transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px] text-primary">
                            library_books
                          </span>
                          <span>Kho từ của tôi</span>
                        </Link>
                        <Link
                          href="/leaderboard"
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-label-md font-medium text-accent-forest hover:bg-surface-subtle transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px] text-secondary">
                            trophy
                          </span>
                          <span>Bảng xếp hạng</span>
                        </Link>
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            signOut();
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-label-md font-semibold text-error hover:bg-error-container/50 transition-colors cursor-pointer text-left"
                        >
                          <span className="material-symbols-outlined text-[18px]">logout</span>
                          <span>Đăng xuất</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-card hover:bg-surface-subtle text-accent-forest transition-colors shadow-2xs"
                    href="/login"
                  >
                    Đăng nhập
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-full font-label-lg text-label-lg bg-primary-container hover:bg-accent-electric text-accent-forest font-bold transition-all active:scale-[0.98] shadow-2xs"
                    href="/signup"
                  >
                    Đăng ký
                  </Link>
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ml-1">
                    <span className="material-symbols-outlined text-on-primary text-[18px]">
                      person
                    </span>
                  </div>
                </>
              )}

              {/* Mobile Menu Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center bg-surface-subtle text-accent-forest hover:bg-surface-variant transition-colors ml-1 cursor-pointer"
                aria-label="Mở menu"
              >
                <span className="material-symbols-outlined text-[22px]">
                  {mobileMenuOpen ? "close" : "menu"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface-card border-b border-hairline-border px-margin py-4 space-y-3 shadow-lg">
            {/* Mobile Gamification Bar */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-subtle text-label-sm">
              <div className="flex items-center gap-1 text-accent-forest font-bold">
                <span className="material-symbols-outlined text-[16px] text-error">
                  local_fire_department
                </span>
                <span>{displayStreak}d</span>
              </div>
              <div className="flex items-center gap-1 text-accent-forest font-bold">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  monetization_on
                </span>
                <span>{formatCurrency(displayCoins)}</span>
              </div>
              <div className="flex items-center gap-1 text-accent-forest font-bold">
                <span className="material-symbols-outlined text-[16px] text-tertiary">
                  diamond
                </span>
                <span>{diamonds}</span>
              </div>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="flex items-center gap-1 text-text-muted hover:text-accent-forest"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {soundEnabled ? "volume_up" : "volume_off"}
                </span>
              </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="grid grid-cols-2 gap-2">
              {NAV_ROUTES.map((route) => {
                const isActive =
                  route.href === "/"
                    ? pathname === "/"
                    : pathname === route.href || pathname.startsWith(route.href + "/");

                return (
                  <Link
                    key={route.href}
                    href={route.href}
                    className={`px-3 py-2 rounded-xl font-label-md text-label-md text-center transition-all ${
                      isActive
                        ? "text-accent-forest font-bold bg-primary-container"
                        : "text-text-muted bg-surface-canvas hover:text-accent-forest"
                    }`}
                  >
                    {route.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Floating SRS Word Saved Toast */}
      {savedNotification && (
        <div className="fixed top-24 right-6 z-50 p-4 rounded-2xl bg-surface-card border-2 border-primary-container shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-4 max-w-sm">
          <div className="w-10 h-10 rounded-full bg-primary-container text-accent-forest flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-[22px]">bookmark_added</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-label-sm font-bold text-accent-forest">Đã lưu từ vựng vào SRS</div>
            <div className="text-body-sm font-bold text-primary truncate">
              "{savedNotification.word}"
            </div>
            <div className="text-label-sm text-text-muted truncate">
              {savedNotification.meaning}
            </div>
          </div>
          <button
            onClick={clearNotification}
            className="text-text-muted hover:text-accent-forest p-1 rounded-full cursor-pointer"
            aria-label="Đóng thông báo"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      )}
    </>
  );
}

export default Header;
