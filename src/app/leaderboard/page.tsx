"use client";

import * as React from "react";
import Link from "next/link";
import { useGameStore } from "@/lib/store/use-game-store";
import { soundFX } from "@/lib/audio";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/components/auth/auth-provider";
import { createClient } from "@/utils/supabase/client";

interface LeaderboardLearner {
  id: string;
  rank: number;
  name: string;
  badge: string;
  badgeEn?: string;
  badgeType?: "gold" | "silver" | "bronze" | "standard";
  coins: number;
  exp: string;
  subText: string;
  subTextEn: string;
  streakDays: number;
  promotion?: boolean;
  isCurrentUser?: boolean;
}

interface ChatItem {
  id: string;
  rank: number;
  sender: string;
  senderBadge?: string;
  time: string;
  content: string;
  contentEn?: string;
  actionButton?: {
    type: "dictionary" | "duel";
    label: string;
    labelEn?: string;
    sub?: string;
    subEn?: string;
  };
  isSelf?: boolean;
}

const INITIAL_MESSAGES: ChatItem[] = [
  {
    id: "msg-1",
    rank: 1,
    sender: "Minh Anh",
    senderBadge: "Top 1",
    time: "10:15",
    content:
      'Mọi người ôn từ vựng IELTS writing task 2 chưa? Cụm "demographic shift" và "infrastructure strain" thầy cô chuộng dùng lắm!',
    contentEn:
      'Has everyone reviewed IELTS Writing Task 2 vocabulary yet? Examiners love phrases like "demographic shift" and "infrastructure strain"!',
    actionButton: {
      type: "dictionary",
      label: "Tra từ: demographic shift",
      labelEn: "Look up: demographic shift",
      sub: "+5 Xu",
      subEn: "+5 Coins",
    },
  },
  {
    id: "msg-2",
    rank: 2,
    sender: "Hoàng Long",
    senderBadge: "Top 2",
    time: "10:18",
    content:
      "Vừa cày xong 8 ván trắc nghiệm phản xạ 30s được +80 coin, phê thật! Có bạn nào muốn solo nối từ nhanh 1-1 không?",
    contentEn:
      "Just finished 8 rounds of 30s speed quiz for +80 coins, feels awesome! Anyone up for a 1v1 word match duel?",
    actionButton: {
      type: "duel",
      label: "Thách đấu phản xạ ⚡",
      labelEn: "Challenge to Duel ⚡",
    },
  },
  {
    id: "msg-3",
    rank: 3,
    sender: "Thảo Vy",
    senderBadge: "Top 3",
    time: "10:22",
    content:
      "Chúc cả nhà giữ vững ngọn lửa Streak hôm nay nhé 🔥🔥 Đừng để đứt chuỗi uổng công lắm! Hôm nay tớ đạt mốc 31 ngày rồi.",
    contentEn:
      "Keep your streak flame alive today everyone 🔥🔥 Don't break the chain! Just hit my 31-day milestone today.",
  },
  {
    id: "msg-4",
    rank: 4,
    sender: "Đức Trí",
    time: "10:35",
    content:
      "Bài Dictation bài nghe hôm nay giọng Oxford hơi nhanh ở đoạn 2, nghe đi nghe lại 3 lần mới đục lỗ đúng hết 😅",
    contentEn:
      "Today's Oxford-accent Dictation track was pretty fast in part 2 — had to replay it 3 times to nail every blank 😅",
  },
];

export default function LeaderboardPage() {
  const { bi } = useI18n();
  const { user, profile } = useAuth();
  const { currentStreak, coins } = useGameStore();
  const { saveWordToSrs } = useSrsSaver();

  // Real Leaderboard data from Supabase public.profiles
  const [realLearners, setRealLearners] = React.useState<LeaderboardLearner[]>([]);
  const [isLoadingBoard, setIsLoadingBoard] = React.useState<boolean>(true);

  React.useEffect(() => {
    let isMounted = true;
    async function loadLeaderboard() {
      setIsLoadingBoard(true);
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("profiles")
          .select("id, display_name, coins, streak_count, longest_streak")
          .order("coins", { ascending: false })
          .order("streak_count", { ascending: false })
          .limit(50);

        if (isMounted && !error && data) {
          const mapped: LeaderboardLearner[] = data.map((row, idx) => {
            const rank = idx + 1;
            const userCoins = row.coins ?? 0;
            const streakDays = row.streak_count ?? 0;
            const longest = row.longest_streak ?? streakDays;
            const tierBadge =
              userCoins >= 5000
                ? { vi: "Hạng Cao Thủ", en: "Master Tier" }
                : userCoins >= 1000
                ? { vi: "Hạng Kim Cương", en: "Diamond Tier" }
                : userCoins >= 300
                ? { vi: "Hạng Vàng", en: "Gold Tier" }
                : { vi: "Học viên tích cực", en: "Active Learner" };

            return {
              id: row.id,
              rank,
              name: row.display_name || `Learner #${rank}`,
              badge: tierBadge.vi,
              badgeEn: tierBadge.en,
              badgeType:
                rank === 1 ? "gold" : rank === 2 ? "silver" : rank === 3 ? "bronze" : "standard",
              coins: userCoins,
              exp: `${userCoins.toLocaleString()} Coins`,
              subText: `Kỷ lục ${longest} ngày`,
              subTextEn: `Best: ${longest}-day streak`,
              streakDays,
              promotion: rank <= 3,
              isCurrentUser: user?.id === row.id,
            };
          });
          setRealLearners(mapped);
        }
      } catch (err) {
        console.warn("Could not load leaderboard profiles:", err);
      } finally {
        if (isMounted) setIsLoadingBoard(false);
      }
    }
    loadLeaderboard();
    return () => {
      isMounted = false;
    };
  }, [user?.id, profile?.coins, profile?.streak_count]);

  // Filters
  const [scope, setScope] = React.useState<"national" | "friends">("national");
  const [timeframe, setTimeframe] = React.useState<"week" | "month" | "all">("week");
  const [activeChatFilter, setActiveChatFilter] = React.useState<"general" | "qa" | "buddy">("general");

  // Community Chat
  const [messages, setMessages] = React.useState<ChatItem[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = React.useState("");
  const chatScrollRef = React.useRef<HTMLDivElement>(null);

  // Toast
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const learnersList = React.useMemo(() => {
    if (scope === "friends") {
      return realLearners.slice(0, 10);
    }
    return realLearners;
  }, [scope, realLearners]);

  const myDisplayName =
    profile?.display_name || user?.email?.split("@")[0] || bi("You", "Bạn");
  const myCoins = profile?.coins ?? coins;
  const myStreak = profile?.streak_count ?? currentStreak;
  const myEntry = realLearners.find((l) => l.id === user?.id);
  const myRank = myEntry?.rank ?? (realLearners.length > 0 ? realLearners.length + 1 : 1);
  const top3ThresholdCoins = realLearners[2]?.coins ?? 0;
  const coinsToTop3 = Math.max(0, top3ThresholdCoins - myCoins);

  // Auto scroll chat to bottom on new message
  React.useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Send message handler
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    soundFX.playClick();
    const newMsg: ChatItem = {
      id: `msg-${Date.now()}`,
      rank: myRank,
      sender: myDisplayName,
      senderBadge: bi("Just now", "Vừa xong"),
      time: bi("Now", "Bây giờ"),
      content: inputText.trim(),
      isSelf: true,
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
  };

  // Tra tu action
  const handleLookupWord = (phrase: string) => {
    soundFX.playCorrect();
    saveWordToSrs({
      word: phrase,
      meaning: "Sự dịch chuyển nhân khẩu học giữa nông thôn và thành thị",
      partOfSpeech: "phrase",
      exampleEn: `In contemporary sociological studies, ${phrase} is a predominant trend.`,
      exampleVi: `Trong các nghiên cứu xã hội học đương đại, ${phrase} là xu hướng chủ đạo.`,
    });
    showToast(
      bi(
        `Looked up & saved "${phrase}" to SRS (+5 Coins)!`,
        `Đã tra & lưu cụm từ "${phrase}" vào SRS (+5 Xu)!`
      )
    );
  };

  return (
    <div className="flex flex-col w-full selection:bg-primary-container selection:text-accent-forest">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 px-4 py-2.5 rounded-2xl bg-accent-forest text-primary-container font-label-md text-label-md shadow-xl flex items-center gap-2 border border-primary-container/20 animate-in fade-in slide-in-from-top-2">
          <span className="material-symbols-outlined text-[18px]">verified</span>
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-[1280px] w-full mx-auto px-gutter-mobile sm:px-margin py-space-md sm:py-space-xl space-y-space-lg">
        {/* ========================================================================= */}
        {/* Top Meta & Title Banner */}
        {/* ========================================================================= */}
        <div className="flex flex-col gap-space-md">
          {/* Breadcrumb Badges & Live Status */}
          <div className="flex flex-wrap items-center justify-between gap-space-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-forest text-primary-container font-label-sm text-label-sm tracking-wider uppercase font-bold shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-electric animate-pulse"></span>
                {bi("Speed Race • Season Week 42", "Đua Top Phản Xạ • Mùa Giải Tuần 42")}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-card text-text-muted font-label-sm text-label-sm shadow-sm">
                <span className="material-symbols-outlined text-[15px] text-primary">sync</span>
                {bi("Auto-syncs every 15 min", "Tự động đồng bộ mỗi 15 phút")}
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-accent-forest font-label-md text-label-md font-semibold">
              <span className="material-symbols-outlined text-[16px] text-error">timer</span>
              <span>
                {bi("Ranking cycle:", "Chu kỳ xếp hạng:")}{" "}
                <strong className="text-accent-forest">{bi("2d 14h left", "Còn 2 ngày 14 giờ")}</strong>
              </span>
            </div>
          </div>

          {/* Main Heading & Dual Filters */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
            <div className="space-y-1.5 max-w-2xl">
              <h1 className="font-headline-lg text-headline-lg font-bold text-accent-forest tracking-tight">
                {bi("Leaderboard & Community", "Bảng xếp hạng & Cộng đồng")}
              </h1>
              <p className="font-body-md text-body-md text-text-muted">
                {bi(
                  "Compete on daily learning streaks, earn academic XP, and share study strategies with over 25,000 learners.",
                  "Cạnh tranh chuỗi ngày học kỷ luật liên tục (Streak), tích lũy XP học thuật và trao đổi phương pháp học cùng hơn 25,000 học viên."
                )}
              </p>
            </div>

            {/* Controls: Timeframe & Scope */}
            <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
              {/* Scope pills */}
              <div className="bg-surface-subtle p-1 rounded-full flex items-center shadow-inner">
                <button
                  type="button"
                  onClick={() => {
                    setScope("national");
                    soundFX.playClick();
                  }}
                  className={`px-3.5 py-1.5 rounded-full font-label-md text-label-md transition-all cursor-pointer ${
                    scope === "national"
                      ? "text-accent-forest bg-surface-card shadow-sm font-bold"
                      : "text-text-muted hover:text-accent-forest font-medium"
                  }`}
                >
                  {bi("National", "Toàn quốc")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setScope("friends");
                    soundFX.playClick();
                  }}
                  className={`px-3.5 py-1.5 rounded-full font-label-md text-label-md transition-colors cursor-pointer ${
                    scope === "friends"
                      ? "text-accent-forest bg-surface-card shadow-sm font-bold"
                      : "text-text-muted hover:text-accent-forest font-medium"
                  }`}
                >
                  {bi("Friends (18)", "Bạn bè (18)")}
                </button>
              </div>

              {/* Timeframe pills */}
              <div className="bg-surface-subtle p-1 rounded-full flex items-center shadow-inner">
                <button
                  type="button"
                  onClick={() => {
                    setTimeframe("week");
                    soundFX.playClick();
                  }}
                  className={`px-4 py-1.5 rounded-full font-label-md text-label-md transition-all shadow-sm cursor-pointer ${
                    timeframe === "week"
                      ? "text-accent-forest bg-primary-container font-bold"
                      : "text-text-muted hover:text-accent-forest font-medium"
                  }`}
                >
                  {bi("This Week", "Tuần này")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimeframe("month");
                    soundFX.playClick();
                  }}
                  className={`px-4 py-1.5 rounded-full font-label-md text-label-md transition-colors cursor-pointer ${
                    timeframe === "month"
                      ? "text-accent-forest bg-primary-container font-bold"
                      : "text-text-muted hover:text-accent-forest font-medium"
                  }`}
                >
                  {bi("This Month", "Tháng này")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimeframe("all");
                    soundFX.playClick();
                  }}
                  className={`px-4 py-1.5 rounded-full font-label-md text-label-md transition-colors cursor-pointer ${
                    timeframe === "all"
                      ? "text-accent-forest bg-primary-container font-bold"
                      : "text-text-muted hover:text-accent-forest font-medium"
                  }`}
                >
                  {bi("All Time", "Mọi thời đại")}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* Main 2-Column Split: 60% Leaderboard / 40% Community */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          {/* ===================================================================== */}
          {/* LEFT COLUMN: Leaderboard (7 Cols on desktop) */}
          {/* ===================================================================== */}
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            {/* League Tier Progress Notice */}
            <div className="bg-accent-forest text-on-primary rounded-2xl p-space-md shadow-md flex items-center justify-between gap-space-sm relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-primary-container/10 blur-xl pointer-events-none"></div>
              <div className="flex items-center gap-3 z-10">
                <div className="w-12 h-12 rounded-xl bg-primary-container/20 flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[28px] text-tertiary-container"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    diamond
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-headline-sm text-headline-sm font-bold text-on-primary">Diamond League</h3>
                    <span className="px-2 py-0.5 rounded-full bg-accent-electric text-accent-forest font-label-sm text-label-sm font-extrabold uppercase">
                      {bi("Diamond Tier", "Hạng Kim Cương")}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-surface-variant/90">
                    {bi(
                      "Top 10 leaders advance to ",
                      "Top 10 người dẫn đầu thăng hạng lên "
                    )}
                    <strong>Master League</strong>
                    {bi(" in 58 hours.", " sau 58 giờ nữa.")}
                  </p>
                </div>
              </div>
              <div className="hidden sm:flex flex-col items-end shrink-0 z-10">
                <span className="font-label-sm text-label-sm text-primary-container uppercase font-bold tracking-wide">
                  {bi("Safe Zone", "Vùng an toàn")}
                </span>
                <span className="font-headline-sm text-headline-sm font-extrabold text-on-primary">Top 1 - 10</span>
              </div>
            </div>

            {/* Leaderboard Card Container */}
            <div className="bg-surface-card rounded-2xl p-space-md sm:p-space-lg shadow-sm flex flex-col gap-space-md">
              {/* Card Header & Meta */}
              <div className="flex items-center justify-between pb-space-sm border-b-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-primary">
                    <span
                      className="material-symbols-outlined text-[20px] text-error"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      local_fire_department
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                      {bi("Top Streaks & EXP", "Top chuỗi kỷ luật & EXP")}
                    </h2>
                    <p className="font-body-sm text-body-sm text-text-muted">
                      {bi(
                        "Ranked by consecutive streak days and SRS experience points",
                        "Tính theo ngày Streak liên tục và điểm kinh nghiệm SRS"
                      )}
                    </p>
                  </div>
                </div>
                <span className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider font-semibold hidden sm:inline-block">
                  {isLoadingBoard
                    ? bi("Loading...", "Đang tải...")
                    : bi(`${realLearners.length} learners`, `${realLearners.length} học viên`)}
                </span>
              </div>

              {/* Ranked List */}
              <div className="flex flex-col gap-2.5">
                {/* Rank #1 (Minh Anh) - Gold Focus Card */}
                {learnersList[0] && (
                  <div className="group p-space-sm sm:p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container transition-all flex items-center justify-between gap-space-sm shadow-sm">
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      {/* Rank Index Badge with Crown */}
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F59E0B] text-white font-headline-sm text-headline-sm font-extrabold flex items-center justify-center shrink-0 shadow-sm relative">
                        <span>1</span>
                        <span
                          className="material-symbols-outlined absolute -top-2.5 -right-1 text-[16px] text-accent-forest"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          crown
                        </span>
                      </div>
                      {/* Learner Info */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-headline-sm text-headline-sm font-bold text-accent-forest truncate">
                            {learnersList[0].name}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-surface-card text-accent-forest font-label-sm text-label-sm font-bold shrink-0">
                            {bi(learnersList[0].badgeEn || learnersList[0].badge, learnersList[0].badge)}
                          </span>
                          {learnersList[0].promotion && (
                            <span className="hidden md:inline-flex items-center gap-0.5 text-tertiary font-label-sm text-label-sm font-bold">
                              <span className="material-symbols-outlined text-[14px]">arrow_upward</span>{" "}
                              {bi("Promoted", "Thăng hạng")}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 font-body-sm text-body-sm text-text-muted">
                          <span className="font-semibold text-accent-forest">{learnersList[0].exp}</span>
                          <span>•</span>
                          <span>{bi(learnersList[0].subTextEn, learnersList[0].subText)}</span>
                        </div>
                      </div>
                    </div>
                    {/* Streak Pill & Gold Trophy */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="px-3.5 py-1.5 rounded-full bg-surface-card text-accent-forest flex items-center gap-1.5 font-label-lg text-label-lg font-bold shadow-sm">
                        <span
                          className="material-symbols-outlined text-[18px] text-error"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          local_fire_department
                        </span>
                        <span>
                          {learnersList[0].streakDays} {bi("days", "ngày")}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#FEF3C7] text-[#D97706] hidden sm:flex items-center justify-center">
                        <span
                          className="material-symbols-outlined text-[18px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          emoji_events
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Rank #2 (Hoàng Long) - Silver */}
                {learnersList[1] && (
                  <div className="group p-space-sm sm:p-space-md rounded-xl bg-surface-subtle/80 hover:bg-surface-subtle transition-all flex items-center justify-between gap-space-sm">
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#94A3B8] text-white font-headline-sm text-headline-sm font-extrabold flex items-center justify-center shrink-0">
                        <span>2</span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-headline-sm text-headline-sm font-bold text-accent-forest truncate">
                            {learnersList[1].name}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-surface-card text-text-muted font-label-sm text-label-sm font-medium">
                            {bi(learnersList[1].badgeEn || learnersList[1].badge, learnersList[1].badge)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 font-body-sm text-body-sm text-text-muted">
                          <span className="font-semibold text-accent-forest">{learnersList[1].exp}</span>
                          <span>•</span>
                          <span>{bi(learnersList[1].subTextEn, learnersList[1].subText)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="px-3.5 py-1.5 rounded-full bg-surface-card text-accent-forest flex items-center gap-1.5 font-label-lg text-label-lg font-bold shadow-sm shrink-0">
                      <span
                        className="material-symbols-outlined text-[18px] text-error"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        local_fire_department
                      </span>
                      <span>
                        {learnersList[1].streakDays} {bi("days", "ngày")}
                      </span>
                    </div>
                  </div>
                )}

                {/* Rank #3 (Thảo Vy) - Bronze */}
                {learnersList[2] && (
                  <div className="group p-space-sm sm:p-space-md rounded-xl bg-surface-subtle/60 hover:bg-surface-subtle transition-all flex items-center justify-between gap-space-sm">
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#B45309] text-white font-headline-sm text-headline-sm font-extrabold flex items-center justify-center shrink-0">
                        <span>3</span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-headline-sm text-headline-sm font-bold text-accent-forest truncate">
                            {learnersList[2].name}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-surface-card text-text-muted font-label-sm text-label-sm font-medium">
                            {bi(learnersList[2].badgeEn || learnersList[2].badge, learnersList[2].badge)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 font-body-sm text-body-sm text-text-muted">
                          <span className="font-semibold text-accent-forest">{learnersList[2].exp}</span>
                          <span>•</span>
                          <span>{bi(learnersList[2].subTextEn, learnersList[2].subText)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="px-3.5 py-1.5 rounded-full bg-surface-card text-accent-forest flex items-center gap-1.5 font-label-lg text-label-lg font-bold shadow-sm shrink-0">
                      <span
                        className="material-symbols-outlined text-[18px] text-error"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        local_fire_department
                      </span>
                      <span>
                        {learnersList[2].streakDays} {bi("days", "ngày")}
                      </span>
                    </div>
                  </div>
                )}

                {/* Remaining ranks (4, 5, 6...) */}
                {learnersList.slice(3).map((item) => (
                  <div
                    key={item.rank}
                    className="p-space-sm sm:p-space-md rounded-xl hover:bg-surface-subtle/50 transition-colors flex items-center justify-between gap-space-sm"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-subtle text-accent-forest font-headline-sm text-headline-sm font-bold flex items-center justify-center shrink-0">
                        <span>{item.rank}</span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-body-lg text-body-lg font-bold text-accent-forest truncate">
                            {item.name}
                          </span>
                          <span className="text-text-muted font-body-sm text-body-sm">
                            {bi(item.badgeEn || item.badge, item.badge)}
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-text-muted">
                          {item.exp} • {bi(item.subTextEn, item.subText)}
                        </p>
                      </div>
                    </div>
                    <div className="px-3.5 py-1 rounded-full bg-surface-subtle text-accent-forest flex items-center gap-1.5 font-label-md text-label-md font-semibold shrink-0">
                      <span
                        className="material-symbols-outlined text-[16px] text-error"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        local_fire_department
                      </span>
                      <span>
                        {item.streakDays} {bi("days", "ngày")}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Subtle Row Indicator */}
                <div className="flex items-center justify-center py-1 text-text-muted/60 tracking-widest font-bold">
                  •••
                </div>

                {/* PINNED USER CARD (Real Current User Rank & Stats) */}
                <div className="p-space-md rounded-2xl bg-surface-card shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm relative overflow-hidden bg-gradient-to-r from-surface-card via-surface-container-low/40 to-surface-card border border-hairline-border">
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-primary"></div>
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 pl-1">
                    <div className="w-10 h-10 rounded-xl bg-accent-forest text-primary-container font-headline-sm text-headline-sm font-extrabold flex items-center justify-center shrink-0 shadow-sm">
                      #{myRank}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-headline-sm text-headline-sm font-extrabold text-accent-forest truncate">
                          {myDisplayName}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm font-bold uppercase">
                          {bi("You are here", "Bạn đang ở đây")}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body-sm text-body-sm text-text-muted">
                        <span className="font-bold text-primary">
                          {myCoins.toLocaleString()} {bi("Coins", "Xu")}
                        </span>
                        <span>•</span>
                        <span>{bi("Active learning streak", "Chuỗi ngày học liên tục")}</span>
                        {myRank > 3 && coinsToTop3 > 0 && (
                          <>
                            <span>•</span>
                            <span className="text-error font-medium">
                              {bi(
                                `To Top 3: ${coinsToTop3.toLocaleString()} Coins`,
                                `Cách Top 3: ${coinsToTop3.toLocaleString()} Xu`
                              )}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Streak & Quick Action */}
                  <div className="flex items-center gap-2.5 sm:self-center shrink-0 pl-1 sm:pl-0">
                    <div className="px-3.5 py-1.5 rounded-full bg-secondary-container text-accent-forest flex items-center gap-1.5 font-label-lg text-label-lg font-bold">
                      <span
                        className="material-symbols-outlined text-[18px] text-error"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        local_fire_department
                      </span>
                      <span>
                        {myStreak} {bi("days", "ngày")}
                      </span>
                    </div>
                    <Link
                      href="/study/games"
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-accent-forest hover:bg-primary text-on-primary font-label-md text-label-md font-bold transition-all shadow-sm active:scale-95"
                    >
                      <span>{bi("Review to Rank Up", "Ôn tập leo rank")}</span>
                      <span className="material-symbols-outlined text-[16px] text-primary-container">bolt</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* RIGHT COLUMN: Social Community & Chat (5 Cols on desktop) */}
          {/* ===================================================================== */}
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            {/* Chat & Discussion Box */}
            <div className="bg-surface-card rounded-2xl shadow-sm flex flex-col h-full min-h-[640px] overflow-hidden border border-hairline-border">
              {/* Chat Header */}
              <div className="p-space-md bg-surface-card border-b-0 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-accent-forest">
                      <span className="material-symbols-outlined text-[20px]">forum</span>
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                        {bi("Learning Community", "Cộng đồng học tập")}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold">
                    <span className="w-2 h-2 rounded-full bg-accent-electric animate-pulse"></span>
                    <span>{bi("418 online", "418 trực tuyến")}</span>
                  </div>
                </div>

                {/* Feed Filter Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  <button
                    type="button"
                    onClick={() => setActiveChatFilter("general")}
                    className={`px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shrink-0 transition-colors cursor-pointer ${
                      activeChatFilter === "general"
                        ? "bg-accent-forest text-primary-container"
                        : "bg-surface-subtle hover:bg-surface-variant text-text-muted"
                    }`}
                  >
                    {bi("General Chat", "Thảo luận chung")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveChatFilter("qa")}
                    className={`px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shrink-0 transition-colors cursor-pointer ${
                      activeChatFilter === "qa"
                        ? "bg-accent-forest text-primary-container"
                        : "bg-surface-subtle hover:bg-surface-variant text-text-muted font-medium"
                    }`}
                  >
                    {bi("Q&A", "Hỏi bài tập")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveChatFilter("buddy")}
                    className={`px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shrink-0 transition-colors cursor-pointer ${
                      activeChatFilter === "buddy"
                        ? "bg-accent-forest text-primary-container"
                        : "bg-surface-subtle hover:bg-surface-variant text-text-muted font-medium"
                    }`}
                  >
                    {bi("Find a Study Buddy", "Tìm bạn học (Study Buddy)")}
                  </button>
                </div>
              </div>

              {/* Pinned Community Challenge Strip */}
              <div className="px-space-md py-2.5 bg-surface-container-high/60 flex items-center gap-2.5">
                <span
                  className="material-symbols-outlined text-[20px] text-primary shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  stars
                </span>
                <p className="font-label-sm text-label-sm text-accent-forest leading-snug">
                  <strong>{bi("Weekly Challenge:", "Thử thách tuần:")}</strong>{" "}
                  {bi(
                    "Maintain a 7-day Streak to earn ",
                    "Duy trì Streak 7 ngày nhận ngay "
                  )}
                  <strong>{bi("+100 Coins", "+100 Xu")}</strong>{" "}
                  {bi("& the Discipline Badge!", "& Huy hiệu Kỷ luật!")}
                </p>
              </div>

              {/* Message Stream */}
              <div ref={chatScrollRef} className="flex-1 p-space-md space-y-3.5 overflow-y-auto max-h-[480px]">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-space-sm rounded-xl space-y-2 transition-all ${
                      msg.isSelf
                        ? "bg-surface-container-low/70 border border-primary/20 animate-in fade-in"
                        : "bg-surface-subtle/50 hover:bg-surface-subtle"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-6 h-6 rounded-full font-label-sm text-label-sm font-extrabold flex items-center justify-center ${
                            msg.rank === 1
                              ? "bg-[#F59E0B] text-white"
                              : msg.rank === 2
                              ? "bg-[#94A3B8] text-white"
                              : msg.rank === 3
                              ? "bg-[#B45309] text-white"
                              : msg.isSelf
                              ? "bg-primary text-on-primary"
                              : "bg-surface-container text-accent-forest"
                          }`}
                        >
                          {msg.rank}
                        </span>
                        <span className="font-label-lg text-label-lg font-bold text-accent-forest">
                          {msg.sender}
                        </span>
                        {msg.senderBadge && (
                          <span
                            className={`px-1.5 py-0.2 rounded font-label-sm text-label-sm ${
                              msg.rank === 1
                                ? "bg-primary-container text-accent-forest font-extrabold"
                                : "bg-surface-container-high text-accent-forest font-semibold"
                            }`}
                          >
                            {msg.senderBadge}
                          </span>
                        )}
                      </div>
                      <span className="font-label-sm text-label-sm text-text-muted">{msg.time}</span>
                    </div>

                    <p className="font-body-sm text-body-sm text-accent-forest leading-relaxed">
                      {bi(msg.contentEn || msg.content, msg.content)}
                    </p>

                    {/* Integrated Action Chips */}
                    {msg.actionButton && (
                      <div className="pt-1">
                        {msg.actionButton.type === "dictionary" ? (
                          <button
                            type="button"
                            onClick={() => handleLookupWord("demographic shift")}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-card hover:bg-surface-container text-primary font-label-sm text-label-sm font-bold shadow-sm transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[14px]">dictionary</span>
                            <span>{bi(msg.actionButton.labelEn || msg.actionButton.label, msg.actionButton.label)}</span>
                            <span className="text-text-muted font-normal">
                              {msg.actionButton.sub ? bi(msg.actionButton.subEn || msg.actionButton.sub, msg.actionButton.sub) : ""}
                            </span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              soundFX.playClick();
                              showToast(
                                bi(
                                  "Sent 1v1 duel invite to Hoang Long! Wager: 10 Coins",
                                  "Đã gửi lời mời thách đấu 1-1 tới Hoàng Long! Cược 10 Xu"
                                )
                              );
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-forest hover:bg-primary text-primary-container font-label-sm text-label-sm font-bold shadow-sm transition-all active:scale-95 cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[14px] text-accent-electric">
                              swords
                            </span>
                            <span>{bi(msg.actionButton.labelEn || msg.actionButton.label, msg.actionButton.label)}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Interactive Message Input */}
              <div className="p-space-sm sm:p-space-md bg-surface-card border-t-0 mt-auto">
                <form
                  id="communityChatForm"
                  onSubmit={handleSendMessage}
                  className="relative flex items-center gap-2"
                >
                  <div className="relative flex-1">
                    <input
                      id="chatInputField"
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder={bi("Message the community (press Enter)...", "Nhắn tin với cộng đồng (nhấn Enter)...")}
                      className="w-full h-12 pl-4 pr-20 rounded-full bg-surface-canvas text-accent-forest placeholder:text-text-muted/70 font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                    />
                    {/* Quick tools inside input */}
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 text-text-muted">
                      <button
                        type="button"
                        aria-label={bi("Insert emoji", "Chèn icon")}
                        onClick={() => {
                          setInputText((prev) => prev + " 🔥 ");
                          soundFX.playClick();
                        }}
                        className="w-7 h-7 rounded-full hover:bg-surface-subtle flex items-center justify-center hover:text-accent-forest transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">sentiment_satisfied</span>
                      </button>
                      <button
                        type="button"
                        aria-label={bi("Tag vocabulary", "Gắn thẻ từ vựng")}
                        onClick={() => {
                          setInputText((prev) => prev + " #IELTS_Vocab ");
                          soundFX.playClick();
                        }}
                        className="w-7 h-7 rounded-full hover:bg-surface-subtle flex items-center justify-center hover:text-accent-forest transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">label</span>
                      </button>
                    </div>
                  </div>
                  {/* Send Button */}
                  <button
                    type="submit"
                    aria-label={bi("Send message", "Gửi tin nhắn")}
                    className="w-12 h-12 rounded-full bg-accent-forest hover:bg-primary-container text-primary-container hover:text-accent-forest flex items-center justify-center transition-all shadow-md active:scale-95 shrink-0 cursor-pointer"
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      send
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* Bottom Motivational & Season Reward Banner */}
        {/* ========================================================================= */}
        <div className="rounded-2xl bg-surface-card p-space-md sm:p-space-lg shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md border border-hairline-border">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[26px]">workspace_premium</span>
            </div>
            <div>
              <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                {bi("End-of-Season Honor Rewards", "Phần thưởng vinh danh cuối mùa")}
              </h4>
              <p className="font-body-sm text-body-sm text-text-muted">
                {bi("Weekly Top 3 earn ", "Top 3 mỗi tuần nhận ")}
                <strong className="text-accent-forest">{bi("500 Coins + 50 Gems", "500 Xu + 50 Kim Cương")}</strong>
                {bi(
                  " plus an exclusive glowing avatar frame.",
                  " và khung đại diện độc quyền có hiệu ứng ánh hào quang."
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              type="button"
              onClick={() =>
                showToast(
                  bi(
                    "Rules: Total lesson EXP plus weekly consecutive Streak bonus points!",
                    "Quy chế: Tính tổng EXP bài học và điểm cộng Streak liên tục trong tuần!"
                  )
                )
              }
              className="px-5 py-2.5 rounded-full bg-surface-subtle hover:bg-surface-variant text-accent-forest font-label-md text-label-md font-bold transition-colors cursor-pointer"
            >
              {bi("Ranking Rules & Rewards", "Xem quy chế xếp hạng & Thưởng")}
            </button>
            <Link
              href="/study/games"
              className="px-5 py-2.5 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-md text-label-md font-bold transition-all shadow-sm"
            >
              {bi("Start Practicing Now", "Bắt đầu luyện tập ngay")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
