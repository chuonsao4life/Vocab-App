"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Layers,
  Library,
  Gamepad2,
  Headphones,
  PenTool,
  Newspaper,
  GraduationCap,
  Trophy,
  ShoppingBag,
  Flame,
  Coins,
  Gem,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  BookmarkCheck,
  Sparkles,
  User,
  LogIn,
  LogOut,
  ShieldCheck,
  ChevronDown,
  ArrowRight,
  Shield,
  Settings,
} from "lucide-react";
import { useGameStore } from "@/lib/store/use-game-store";
import { getActiveStudyDecks, useSrsSaver } from "@/lib/store/use-srs-saver";
import { useAuth } from "@/components/auth/auth-provider";
import { formatCurrency } from "@/lib/utils";
import { getTodayString, isCardDue } from "@/lib/srs-engine";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const NAVIGATION_GROUPS: NavGroup[] = [
  {
    title: "Học tập cốt lõi",
    items: [
      { href: "/", label: "Tổng quan", icon: LayoutDashboard },
      { href: "/study/games", label: "Ôn tập", icon: Gamepad2, badge: "6 chế độ" },
      { href: "/decks", label: "Kho từ vựng", icon: Library },
    ],
  },
  {
    title: "Luyện kỹ năng",
    items: [
      { href: "/dictation", label: "YouTube Dictation", icon: Headphones },
      { href: "/writing", label: "IELTS Writing AI", icon: PenTool },
      { href: "/reading", label: "Đọc báo song ngữ", icon: Newspaper },
      { href: "/grammar", label: "Kho ngữ pháp", icon: GraduationCap },
    ],
  },
  {
    title: "Động lực & Cửa hàng",
    items: [
      { href: "/leaderboard", label: "Bảng xếp hạng", icon: Trophy },
      { href: "/shop", label: "Cửa hàng giao diện", icon: ShoppingBag },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, profile, isLoading, signOut } = useAuth();
  const {
    coins,
    diamonds,
    currentStreak,
    dailyReviewedCount,
    dailyGoal,
    equippedTheme,
    soundEnabled,
    setSoundEnabled,
  } = useGameStore();
  const { decks: allStoreDecks, enrolledLibraryDeckIds, savedNotification, clearNotification } = useSrsSaver();

  const [userDropdownOpen, setUserDropdownOpen] = React.useState(false);
  const [guestBannerDismissed, setGuestBannerDismissed] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const todayStr = React.useMemo(() => getTodayString(), []);
  const activeStudyDecks = React.useMemo(
    () => getActiveStudyDecks(allStoreDecks, enrolledLibraryDeckIds),
    [allStoreDecks, enrolledLibraryDeckIds]
  );
  const totalDueCount = React.useMemo(() => {
    return activeStudyDecks.flatMap((d) => d.cards).filter((c) => isCardDue(c, todayStr)).length;
  }, [activeStudyDecks, todayStr]);

  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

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

  // Sync data-theme attribute
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", equippedTheme);
  }, [equippedTheme]);

  // Close mobile drawer & dropdown on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [pathname]);

  const displayStreak = profile?.streak_count ?? currentStreak;
  const displayCoins = profile?.coins ?? coins;
  const displayName =
    profile?.display_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Học viên";
  const userRole = profile?.role || "user";
  const isAdmin = userRole === "admin";
  const userInitial = (displayName || "U").charAt(0).toUpperCase();

  // Page title mapping for Top Bar
  const currentPageTitle = React.useMemo(() => {
    if (pathname === "/") return "Tổng quan học tập";
    if (pathname === "/study/srs" || pathname === "/study/games") return "Ôn tập từ vựng";
    if (pathname === "/decks") return "Kho từ & Lộ trình";
    if (pathname === "/dictation") return "YouTube Dictation & Shadowing";
    if (pathname === "/writing") return "Phòng luyện IELTS Writing";
    if (pathname === "/reading") return "Đọc báo song ngữ";
    if (pathname === "/grammar") return "Chuyên đề ngữ pháp";
    if (pathname === "/shop") return "Cửa hàng giao diện";
    if (pathname === "/leaderboard") return "Bảng xếp hạng & Cộng đồng";
    return "VocabApp";
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0F17] text-foreground flex flex-col antialiased">
      <div className="flex flex-1">
        {/* ========================================================================= */}
        {/* DESKTOP COLLAPSIBLE SIDEBAR */}
        {/* ========================================================================= */}
        <aside
          className={`hidden md:flex flex-col border-r border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0E131F] sticky top-0 h-screen z-40 select-none shadow-[1px_0_4px_rgba(0,0,0,0.02)] transition-[width] duration-300 ease-[cubic-bezier(0.2,0,0,1)] will-change-[width] ${
            isCollapsed ? "w-20" : "w-64"
          }`}
        >
          {/* LOGO & BRAND */}
          <div className="h-16 flex items-center px-4 border-b border-[#F1F5F9] dark:border-slate-800/80 overflow-hidden relative flex-shrink-0">
            <Link href="/" className="flex items-center overflow-hidden group">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-sm shadow-emerald-500/25 flex-shrink-0 group-hover:scale-105 transition-transform border border-emerald-400/40">
                <Sparkles className="h-4.5 w-4.5 fill-current" />
              </div>
              <div
                className={`flex flex-col leading-none overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${
                  isCollapsed
                    ? "max-w-0 opacity-0 -translate-x-3 pointer-events-none ml-0"
                    : "max-w-[150px] opacity-100 translate-x-0 ml-2.5"
                }`}
              >
                <span className="font-display font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                  VocabApp
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide mt-0.5">
                  Học từ vựng phản xạ
                </span>
              </div>
            </Link>

            {/* Toggle Button: Always anchored to right border, slides seamlessly with sidebar width */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="absolute -right-3.5 top-4.5 z-50 h-7 w-7 rounded-full border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800 shadow-md flex items-center justify-center text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
              title={isCollapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"}
              aria-label={isCollapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"}
            >
              <ChevronLeft
                className={`h-4 w-4 transition-transform duration-300 ease-in-out ${
                  isCollapsed ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>
          </div>

          {/* SIDEBAR NAVIGATION GROUPS */}
          <div
            className={`flex-1 px-3 py-4 space-y-6 scrollbar-none ${
              isCollapsed ? "overflow-visible" : "overflow-y-auto"
            }`}
          >
            {NAVIGATION_GROUPS.map((group, gIdx) => (
              <div key={gIdx} className="space-y-1">
                <div
                  className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 ${
                    isCollapsed
                      ? "max-h-0 opacity-0 -translate-y-1 mb-0 pointer-events-none"
                      : "max-h-6 opacity-100 translate-y-0 mb-2"
                  }`}
                >
                  {group.title}
                </div>

                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                  const badgeText = item.badge;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`relative flex items-center h-10 px-3 rounded-xl text-xs font-semibold transition-colors duration-200 group select-none ${
                        isActive
                          ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 font-bold shadow-xs border border-emerald-200/70 dark:border-emerald-800/50"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/50"
                      }`}
                    >
                      {/* Vertical Indicator Bar for Active Item: Always flush with left edge */}
                      {isActive && (
                        <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-emerald-600 dark:bg-emerald-400 shadow-[0_0_8px_rgba(5,150,105,0.4)] transition-all duration-300" />
                      )}

                      <div className="h-5 w-5 flex-shrink-0 flex items-center justify-center">
                        <Icon
                          className={`h-4.5 w-4.5 transition-colors ${
                            isActive
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300"
                          }`}
                        />
                      </div>

                      {/* Smooth text unroll/collapse */}
                      <div
                        className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out flex-1 flex items-center justify-between ${
                          isCollapsed
                            ? "max-w-0 opacity-0 -translate-x-2 pointer-events-none ml-0"
                            : "max-w-[160px] opacity-100 translate-x-0 ml-3"
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        {badgeText && (
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold ml-1.5 flex-shrink-0 ${
                              isActive
                                ? "bg-emerald-200/70 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                            }`}
                          >
                            {badgeText}
                          </span>
                        )}
                      </div>

                      {/* Floating Hover Tooltip in Collapsed Mode */}
                      {isCollapsed && (
                        <div className="absolute left-full ml-3 px-3 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold rounded-xl shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-all duration-150 z-50 flex items-center gap-2 translate-x-1 group-hover:translate-x-0 border border-slate-700 dark:border-slate-200">
                          <span>{item.label}</span>
                          {badgeText && (
                            <span className="text-[10px] px-1.5 py-0.2 rounded font-mono font-bold bg-emerald-500 text-white">
                              {badgeText}
                            </span>
                          )}
                          <div className="absolute right-full top-1/2 -translate-y-1/2 border-[5px] border-transparent border-r-slate-900 dark:border-r-white" />
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>

          {/* BOTTOM QUICK FOOTER */}
          <div className="p-2 border-t border-[#F1F5F9] dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/40 m-2 rounded-2xl flex items-center overflow-hidden transition-all duration-300 border border-slate-200/50 dark:border-slate-800 flex-shrink-0">
            <div
              className={`h-8 w-8 rounded-xl flex items-center justify-center font-bold text-xs shadow-xs flex-shrink-0 cursor-default ${
                user
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
              }`}
              title={user ? `${displayName} • ${isAdmin ? "Quản trị viên" : "Học viên"}` : "Chế độ Khách (Guest)"}
            >
              {user ? userInitial : <User className="h-4 w-4" />}
            </div>
            <div
              className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out flex items-center justify-between flex-1 ${
                isCollapsed
                  ? "max-w-0 opacity-0 -translate-x-2 pointer-events-none ml-0"
                  : "max-w-[150px] opacity-100 translate-x-0 ml-2.5"
              }`}
            >
              <div className="leading-tight truncate pr-1">
                <div className="font-bold text-slate-800 dark:text-slate-200 text-xs truncate">
                  {user ? displayName : "Khách vãng lai"}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  {user ? (isAdmin ? "Quản trị viên" : "Học viên") : "Chưa lưu tiến độ"}
                </div>
              </div>
              {user ? (
                <button
                  onClick={() => signOut()}
                  className="text-slate-400 hover:text-rose-500 p-1 rounded-lg transition-colors cursor-pointer"
                  title="Đăng xuất"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              ) : (
                <Link
                  href="/login"
                  className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  Đăng nhập
                </Link>
              )}
            </div>
          </div>
        </aside>

        {/* ========================================================================= */}
        {/* MAIN APPLICATION AREA */}
        {/* ========================================================================= */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* SLIM CLEAN TOP BAR */}
          <header className="h-16 border-b border-[#E2E8F0] dark:border-slate-800 bg-white/95 dark:bg-[#0E131F]/95 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-3">
              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden h-9 w-9 rounded-xl border border-[#E2E8F0] dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div className="flex items-baseline gap-2">
                <h1 className="text-base font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
                  {currentPageTitle}
                </h1>
                <span className="hidden sm:inline-block text-xs text-slate-500 dark:text-slate-400 font-medium">
                  • Mục tiêu: {dailyReviewedCount ?? 0}/{dailyGoal ?? 20} từ hôm nay
                </span>
              </div>
            </div>

            {/* GAMIFICATION PILLS & AUTH CONTROLS */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* STREAK PILL */}
              <Link
                href="/leaderboard"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-b from-amber-50 to-orange-50/80 dark:from-amber-950/50 dark:to-orange-950/30 border border-amber-300/80 dark:border-amber-700/60 text-amber-800 dark:text-amber-200 font-mono text-xs font-bold transition-all hover:shadow-xs shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)] group"
                title="Chuỗi ngày học liên tục"
              >
                <Flame className="h-4 w-4 text-amber-500 fill-amber-500 animate-pulse flex-shrink-0" />
                <span className="tabular-nums">{displayStreak} ngày</span>
              </Link>

              {/* COIN PILL */}
              <Link
                href="/shop"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-b from-yellow-50 to-amber-50/80 dark:from-yellow-950/50 dark:to-amber-950/30 border border-yellow-300/80 dark:border-yellow-700/60 text-yellow-800 dark:text-yellow-200 font-mono text-xs font-bold transition-all hover:shadow-xs shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)]"
                title="Coin tích lũy từ các hoạt động học"
              >
                <Coins className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                <span className="tabular-nums">{formatCurrency(displayCoins)}</span>
              </Link>

              {/* DIAMOND PILL */}
              <div
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-b from-sky-50 to-cyan-50/80 dark:from-sky-950/50 dark:to-cyan-950/30 border border-sky-300/80 dark:border-sky-700/60 text-sky-800 dark:text-sky-200 font-mono text-xs font-bold shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)]"
                title="Kim cương AI trợ lý"
              >
                <Gem className="h-3.5 w-3.5 text-sky-500 fill-sky-500 flex-shrink-0" />
                <span className="tabular-nums">{diamonds}</span>
              </div>

              {/* SOUND FX TOGGLE */}
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="h-8 w-8 rounded-full border border-[#E2E8F0] dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shadow-xs"
                title={soundEnabled ? "Tắt âm thanh hiệu ứng" : "Bật âm thanh hiệu ứng"}
              >
                {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-emerald-600" /> : <VolumeX className="h-3.5 w-3.5 text-rose-500" />}
              </button>

              <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 mx-0.5 hidden sm:block" />

              {/* USER PROFILE DROPDOWN OR GUEST CTA */}
              {isLoading ? (
                <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
              ) : user ? (
                /* AUTHENTICATED USER DROPDOWN */
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50 dark:bg-slate-900/60 transition-all cursor-pointer focus:outline-none"
                    aria-label="Menu tài khoản"
                  >
                    <div className="relative">
                      <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                        {userInitial}
                      </div>
                      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#0E131F]" />
                    </div>
                    <span className="hidden md:inline-block text-xs font-semibold text-slate-800 dark:text-slate-200 max-w-[110px] truncate">
                      {displayName}
                    </span>
                    {isAdmin && (
                      <span className="hidden lg:inline-block px-1.5 py-0.2 rounded-md bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-[9px] font-mono font-bold uppercase tracking-wider">
                        Admin
                      </span>
                    )}
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                  </button>

                  {/* DROPDOWN MENU */}
                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in-0 zoom-in-95">
                      {/* USER INFO HEADER */}
                      <div className="p-2.5 border-b border-slate-100 dark:border-slate-800/80 mb-1">
                        <div className="flex items-center gap-2.5">
                          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-bold text-sm flex items-center justify-center shadow-sm">
                            {userInitial}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {displayName}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {user.email}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/60 text-[10px] font-mono">
                          <span className="text-slate-400">Vai trò:</span>
                          <span className={`px-2 py-0.5 rounded-md font-bold uppercase ${
                            isAdmin 
                              ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          }`}>
                            {isAdmin ? "Quản trị viên" : "Học viên"}
                          </span>
                        </div>
                      </div>

                      {/* STATS SUMMARY BAR */}
                      <div className="grid grid-cols-2 gap-1.5 p-2 bg-slate-50 dark:bg-slate-900/50 rounded-xl mb-1 text-xs">
                        <div className="flex items-center gap-1.5">
                          <Flame className="h-3.5 w-3.5 text-amber-500" />
                          <span className="text-slate-500 text-[11px]">Streak:</span>
                          <strong className="font-mono tabular-nums">{displayStreak}d</strong>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Coins className="h-3.5 w-3.5 text-yellow-500" />
                          <span className="text-slate-500 text-[11px]">Xu:</span>
                          <strong className="font-mono tabular-nums">{formatCurrency(displayCoins)}</strong>
                        </div>
                      </div>

                      {/* MENU ACTIONS */}
                      <div className="space-y-0.5">
                        {isAdmin && (
                          <Link
                            href="/admin"
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/40 hover:bg-emerald-100/70 transition-colors"
                          >
                            <Shield className="h-4 w-4 text-emerald-600" />
                            <span>Trang Quản trị (Admin)</span>
                          </Link>
                        )}

                        <Link
                          href="/leaderboard"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <Trophy className="h-4 w-4 text-slate-400" />
                          <span>Bảng xếp hạng cá nhân</span>
                        </Link>

                        <Link
                          href="/shop"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <ShoppingBag className="h-4 w-4 text-slate-400" />
                          <span>Cửa hàng & Giao diện</span>
                        </Link>
                      </div>

                      <div className="border-t border-slate-100 dark:border-slate-800 my-1" />

                      <button
                        onClick={() => signOut()}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Đăng xuất tài khoản</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* GUEST CTA BUTTONS */
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Link
                    href="/login"
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all flex items-center gap-1.5 shadow-xs"
                  >
                    <LogIn className="h-3.5 w-3.5 text-slate-500" />
                    <span>Đăng nhập</span>
                  </Link>

                  <Link
                    href="/signup"
                    className="hidden sm:inline-flex px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-xs shadow-emerald-600/20 active:scale-[0.98]"
                  >
                    Đăng ký
                  </Link>
                </div>
              )}
            </div>
          </header>

          {/* GUEST NOTIFICATION BANNER */}
          {!isLoading && !user && !guestBannerDismissed && (
            <div className="bg-gradient-to-r from-emerald-50 via-teal-50/70 to-emerald-50/40 dark:from-emerald-950/40 dark:via-slate-900 dark:to-emerald-950/20 border-b border-emerald-200/80 dark:border-emerald-800/60 px-4 py-2.5 sm:px-6">
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-bold text-slate-900 dark:text-white">
                      Đăng nhập để lưu lại chuỗi Streak và đồng bộ tiến độ ôn tập SRS của bạn!
                    </span>
                    <span className="hidden md:inline text-slate-500 dark:text-slate-400 ml-1.5">
                      Tiến độ 6 cấp độ Leitner và bảng xếp hạng sẽ được bảo lưu an toàn trên đám mây.
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-xs"
                  >
                    <span>Đăng nhập ngay</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                  <button
                    onClick={() => setGuestBannerDismissed(true)}
                    className="h-7 w-7 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                    title="Đóng thông báo"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MAIN PAGE VIEWPORT WITH ARCHITECTURAL DOT GRID CANVAS */}
          <main className="flex-1 canvas-dot-grid p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-24 md:pb-12">
            {children}
          </main>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE DRAWER SHEET */}
      {/* ========================================================================= */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[80vw] bg-white dark:bg-slate-900 h-full p-4 flex flex-col shadow-2xl z-10">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="font-display font-extrabold text-base">VocabApp</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-6">
              {NAVIGATION_GROUPS.map((group, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-2 mb-1">
                    {group.title}
                  </div>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold ${
                          isActive
                            ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800"
                            : "text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MOBILE BOTTOM NAVIGATION BAR */}
      {/* ========================================================================= */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-[#E2E8F0] dark:border-slate-800 h-16 flex items-center justify-around px-2">
        {[
          { href: "/", label: "Tổng quan", icon: LayoutDashboard },
          { href: "/study/games", label: "Ôn tập", icon: Gamepad2 },
          { href: "/decks", label: "Kho từ", icon: Library },
          { href: "/dictation", label: "Dictation", icon: Headphones },
          { href: "/grammar", label: "Ngữ pháp", icon: GraduationCap },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 flex-1 py-1 text-[10px] font-semibold transition-colors ${
                isActive ? "text-emerald-600 font-bold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900"
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* TOAST THÔNG BÁO LƯU TỪ VỰNG THÀNH CÔNG VÀO KHO SRS */}
      {savedNotification && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-500/60 shadow-xl flex items-center gap-3 animate-in slide-in-from-top-4 max-w-sm">
          <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <BookmarkCheck className="h-6 w-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
              ĐÃ LƯU VÀO KHO SRS (LEVEL 0)
            </div>
            <div className="font-bold text-sm text-slate-900 dark:text-white">
              "{savedNotification.word}"
            </div>
            <div className="text-xs text-slate-500 line-clamp-1">
              {savedNotification.meaning}
            </div>
          </div>
          <button
            onClick={clearNotification}
            className="text-slate-400 hover:text-slate-600 ml-auto p-1"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
