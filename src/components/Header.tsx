"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGameStore } from "@/lib/store/use-game-store";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { useAuth } from "@/components/auth/auth-provider";
import { formatCurrency } from "@/lib/utils";
import { useI18n, TranslationKey } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/ui/language-switcher";

interface NavRoute {
  href: string;
  labelKey: TranslationKey;
  icon?: string;
}

const NAV_ROUTES: NavRoute[] = [
  { href: "/", labelKey: "nav.dashboard" },
  { href: "/decks", labelKey: "nav.decks" },
  // { href: "/study/srs", labelKey: "nav.srs" },
  { href: "/study/games", labelKey: "nav.games" },
  // { href: "/dictation", labelKey: "nav.dictation" },
  // { href: "/writing", labelKey: "nav.writing" },
  // { href: "/reading", labelKey: "nav.reading" },
  { href: "/grammar", labelKey: "nav.grammar" },
  { href: "/blog", labelKey: "nav.blog" },
  // { href: "/shop", labelKey: "nav.shop" },
  // { href: "/leaderboard", labelKey: "nav.leaderboard" },
];

export function Header() {
  const pathname = usePathname();
  const { locale, t } = useI18n();
  const { user, profile, isLoading, signOut } = useAuth();
  const { coins, diamonds, currentStreak, soundEnabled, setSoundEnabled } = useGameStore();
  const { savedNotification, clearNotification } = useSrsSaver();

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const displayStreak = profile?.streak_count ?? currentStreak;
  const displayCoins = profile?.coins ?? coins;
  const displayName = profile?.display_name || user?.email?.split("@")[0] || t("nav.learner");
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
        <div className="h-16 md:h-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-margin flex items-center justify-between gap-2 sm:gap-4 lg:gap-gutter">
          {/* Logo & Pill Navigation */}
          <div className="flex items-center gap-4 xl:gap-space-xl min-w-0">
            <Link className="flex items-center gap-space-xs group flex-shrink-0" href="/">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-accent-forest flex items-center justify-center text-primary-container transition-transform duration-200 group-hover:scale-105">
                <span className="material-symbols-outlined text-[18px] sm:text-[22px]">bolt</span>
              </div>
              <span className="font-headline-sm text-base sm:text-headline-sm font-bold tracking-tight text-accent-forest">
                Vocab<span className="text-primary">App</span>
              </span>
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm tracking-wide uppercase">
                Fast
              </span>
            </Link>

            {/* Pill Navigation Bar (đầy đủ khi đã đăng nhập, hiển thị Blog cho khách) */}
            {user ? (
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
                      {t(route.labelKey)}
                    </Link>
                  );
                })}
              </nav>
            ) : (
              <nav className="flex items-center gap-0.5 p-1 bg-surface-canvas rounded-full">
                <Link
                  href="/blog"
                  className={`px-3 py-1.5 rounded-full font-label-md text-xs sm:text-label-md whitespace-nowrap transition-all ${
                    pathname === "/blog" || pathname.startsWith("/blog/")
                      ? "text-accent-forest font-bold bg-surface-subtle shadow-xs"
                      : "text-text-muted hover:text-accent-forest font-medium hover:bg-surface-subtle/50"
                  }`}
                >
                  {t("nav.blog")}
                </Link>
              </nav>
            )}
          </div>

          {/* Right Status Cluster & Auth Controls */}
          <div className="flex items-center gap-1.5 sm:gap-space-sm flex-shrink-0">
            {/* Language Switcher (EN / VI) - always accessible */}
            <LanguageSwitcher />

            {/* Gamification Badges: Streak, Coins, Gems, Sound (chỉ hiển thị khi đã đăng nhập) */}
            {user && (
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-subtle">
                <div
                  className="flex items-center gap-1.5 px-2 py-0.5 text-accent-forest font-label-lg text-label-lg"
                  title={t("nav.streakTooltip")}
                >
                  <span className="material-symbols-outlined text-[18px] text-error">
                    local_fire_department
                  </span>
                  <span className="tabular-nums">
                    {displayStreak} {t("nav.days")}
                  </span>
                </div>

                <div className="w-px h-4 bg-outline-variant/40" />

                <div
                  className="flex items-center gap-1.5 px-2 py-0.5 text-accent-forest font-label-lg text-label-lg"
                  title={t("nav.coinsTooltip")}
                >
                  <span className="material-symbols-outlined text-[18px] text-secondary">
                    monetization_on
                  </span>
                  <span className="tabular-nums">{formatCurrency(displayCoins, locale)}</span>
                </div>

                <div className="w-px h-4 bg-outline-variant/40" />

                <div
                  className="flex items-center gap-1.5 px-2 py-0.5 text-accent-forest font-label-lg text-label-lg"
                  title={t("nav.diamondsTooltip")}
                >
                  <span className="material-symbols-outlined text-[18px] text-tertiary">diamond</span>
                  <span className="tabular-nums">{diamonds}</span>
                </div>

                <div className="w-px h-4 bg-outline-variant/40" />

                <button
                  aria-label={soundEnabled ? t("nav.muteSound") : t("nav.unmuteSound")}
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-text-muted hover:text-accent-forest transition-colors cursor-pointer"
                  type="button"
                  title={soundEnabled ? t("nav.soundOn") : t("nav.soundOff")}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {soundEnabled ? "volume_up" : "volume_off"}
                  </span>
                </button>
              </div>
            )}

            {/* Auth Buttons or User Avatar */}
            <div className="flex items-center gap-space-xs relative" ref={dropdownRef}>
              {isLoading ? (
                <div className="w-8 h-8 rounded-full bg-surface-subtle animate-pulse" />
              ) : user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1 pl-2 pr-1.5 rounded-full bg-surface-subtle hover:bg-surface-variant transition-colors text-accent-forest cursor-pointer"
                    aria-label={t("nav.accountMenu")}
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
                          <span>{t("nav.myDecks")}</span>
                        </Link>
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            signOut();
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-label-md font-semibold text-error hover:bg-error-container/50 transition-colors cursor-pointer text-left"
                        >
                          <span className="material-symbols-outlined text-[18px]">logout</span>
                          <span>{t("nav.logout")}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    className="inline-flex items-center justify-center px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full font-label-lg text-xs sm:text-label-lg whitespace-nowrap bg-surface-card hover:bg-surface-subtle text-accent-forest border border-hairline-border transition-colors shadow-2xs"
                    href="/login"
                  >
                    {t("nav.login")}
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center px-3.5 sm:px-6 py-1.5 sm:py-2.5 rounded-full font-label-lg text-xs sm:text-label-lg whitespace-nowrap bg-primary-container hover:bg-accent-electric text-accent-forest font-bold transition-all active:scale-[0.98] shadow-2xs"
                    href="/signup"
                  >
                    {t("nav.signup")}
                  </Link>
                </>
              )}

              {/* Mobile Menu Hamburger Button (chỉ hiển thị khi đã đăng nhập) */}
              {user && (
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center bg-surface-subtle text-accent-forest hover:bg-surface-variant transition-colors ml-1 cursor-pointer"
                  aria-label={t("nav.openMenu")}
                >
                  <span className="material-symbols-outlined text-[22px]">
                    {mobileMenuOpen ? "close" : "menu"}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {user && mobileMenuOpen && (
          <div className="lg:hidden bg-surface-card border-b border-hairline-border px-4 sm:px-6 py-4 space-y-3 shadow-lg">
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
                    {t(route.labelKey)}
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
            <div className="text-label-sm font-bold text-accent-forest">{t("nav.savedToSrs")}</div>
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
            aria-label={t("nav.closeNotice")}
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      )}
    </>
  );
}

export default Header;
