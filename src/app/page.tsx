"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/lib/store/use-game-store";
import { getActiveStudyDecks, useSrsSaver } from "@/lib/store/use-srs-saver";
import { useAuth } from "@/components/auth/auth-provider";
import { getTodayString, isCardDue, calculateSrsRating } from "@/lib/srs-engine";
import { computeDashboardStats } from "@/lib/analytics/study-stats";
import { SelectGameModeModal } from "@/components/study/select-game-mode-modal";
import { useI18n } from "@/lib/i18n";

export default function HomePage() {
  const router = useRouter();
  const { bi } = useI18n();
  const { user, profile, syncGamificationDelta, logStudySession } = useAuth();
  const isGuest = !user;
  const getProtectedHref = (targetPath: string) =>
    isGuest ? `/login?auth_required=1&next=${encodeURIComponent(targetPath)}` : targetPath;
  const {
    currentStreak,
    longestStreak,
    studyLogs,
    weeklyGoal,
    addCoins,
    recordDailyActivity,
  } = useGameStore();
  const { decks: allStoreDecks, enrolledLibraryDeckIds, updateCardSrs } = useSrsSaver();
  const decks = React.useMemo(
    () => getActiveStudyDecks(allStoreDecks, enrolledLibraryDeckIds),
    [allStoreDecks, enrolledLibraryDeckIds]
  );

  const [isModeModalOpen, setIsModeModalOpen] = React.useState(false);
  const [activeCardIndex, setActiveCardIndex] = React.useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = React.useState(false);

  // Real Dashboard Analytics from Supabase study_logs
  const stats = React.useMemo(
    () => computeDashboardStats(studyLogs, weeklyGoal),
    [studyLogs, weeklyGoal]
  );

  const displayStreak = isGuest ? 0 : stats.currentStreak;
  const displayLongestStreak = isGuest ? 0 : Math.max(stats.longestStreak, profile?.longest_streak ?? 0);

  // Aggregate cards & due cards
  const todayStr = stats.todayStr;

  const allCards = React.useMemo(() => {
    return decks.flatMap((d) => d.cards);
  }, [decks]);

  const realDueCards = React.useMemo(() => {
    return allCards.filter((c) => isCardDue(c, todayStr));
  }, [allCards, todayStr]);

  const dueCount = realDueCards.length;

  const dueCards = React.useMemo(() => {
    return realDueCards.length > 0
      ? realDueCards
      : [
          {
            id: "sample-1",
            deckId: "ielts-core-2000",
            word: "ubiquitous",
            phoneticIpa: "/juːˈbɪk.wɪ.təs/",
            meaning: bi(
              "Present, appearing, or found everywhere at the same time.",
              "Có mặt ở khắp mọi nơi, rất phổ biến cùng lúc."
            ),
            partOfSpeech: bi("Adjective (adj)", "Tính từ (adj)"),
            cefrLevel: "C1",
            exampleEn: "Smartphones have become ubiquitous in modern daily communication.",
            exampleVi: "Điện thoại thông minh đã trở nên phổ biến ở khắp mọi nơi trong giao tiếp thường nhật.",
            srsLevel: 0,
            nextReviewDate: todayStr,
          },
          {
            id: "sample-2",
            deckId: "ielts-core-2000",
            word: "ephemeral",
            phoneticIpa: "/ɪˈfem.ər.əl/",
            meaning: bi(
              "Lasting for a very short time; fleeting and transitory.",
              "Phù du, chóng tàn, tồn tại trong khoảng thời gian rất ngắn."
            ),
            partOfSpeech: bi("Adjective (adj)", "Tính từ (adj)"),
            cefrLevel: "C2",
            exampleEn: "Fashion trends are ephemeral, but true personal style remains timeless.",
            exampleVi: "Xu hướng thời trang là phù du, nhưng phong cách cá nhân đích thực là vĩnh cửu.",
            srsLevel: 0,
            nextReviewDate: todayStr,
          },
          {
            id: "sample-3",
            deckId: "ielts-core-2000",
            word: "resilience",
            phoneticIpa: "/rɪˈzɪl.jəns/",
            meaning: bi(
              "The capacity to recover quickly from difficulties; toughness.",
              "Khả năng phục hồi, kiên cường vượt qua khó khăn nghịch cảnh."
            ),
            partOfSpeech: bi("Noun (n)", "Danh từ (noun)"),
            cefrLevel: "B2",
            exampleEn: "The community showed remarkable resilience after the severe storm.",
            exampleVi: "Cộng đồng đã thể hiện sự kiên cường phi thường sau cơn bão lớn.",
            srsLevel: 0,
            nextReviewDate: todayStr,
          },
        ];
  }, [realDueCards, todayStr, bi]);

  const currentActiveCard = dueCards[activeCardIndex % dueCards.length];
  const nextCard = dueCards[(activeCardIndex + 1) % dueCards.length];
  const thirdCard = dueCards[(activeCardIndex + 2) % dueCards.length];

  // Speech pronunciation
  const handlePronounce = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    window.speechSynthesis.speak(utterance);
  };

  // Fast Card Review rating (updates real SRS, coins, streak & study_logs when signed in)
  const handleRateCard = (rating: "forget" | "medium" | "master") => {
    const earned = rating === "master" ? 10 : rating === "medium" ? 5 : 0;
    const isCorrect = rating !== "forget";

    if (!isGuest && currentActiveCard && !currentActiveCard.id.startsWith("sample-")) {
      const cardIsDue = isCardDue(currentActiveCard, todayStr);
      const shouldSkipSrsUpdate = isCorrect && !cardIsDue;
      const effectiveEarned = shouldSkipSrsUpdate ? 0 : earned;

      if (!shouldSkipSrsUpdate) {
        const srsRating = rating === "forget" ? "again" : rating === "medium" ? "good" : "easy";
        const schedule = calculateSrsRating(currentActiveCard.srsLevel || 0, srsRating, todayStr);
        updateCardSrs(currentActiveCard.id, schedule, isCorrect);
      }

      if (effectiveEarned > 0) {
        addCoins(effectiveEarned);
      }
      recordDailyActivity();
      const updatedStore = useGameStore.getState();

      void syncGamificationDelta({
        coinsDelta: effectiveEarned,
        streakCount: updatedStore.currentStreak,
        longestStreak: updatedStore.longestStreak,
        lastStudyDate: todayStr,
      });

      void logStudySession({
        activity_date: todayStr,
        mode: "flashcard",
        words_reviewed: 1,
        correct_count: isCorrect ? 1 : 0,
        coins_earned: effectiveEarned,
        metadata: {
          source: "dashboard_quick_card",
          cardId: currentActiveCard.id,
          cardIds: [currentActiveCard.id],
        },
      });
    } else if (earned > 0) {
      addCoins(earned);
    }

    // Advance to next card
    setActiveCardIndex((prev) => prev + 1);
  };

  // Keyboard shortcut Space to flip/next card
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" && document.activeElement === document.body) {
        e.preventDefault();
        setActiveCardIndex((prev) => prev + 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Compute real deck stats for Section 5 (zero fake fallback numbers)
  const ieltsDeck = decks.find((d) => d.id === "ielts-core-2000");
  const thptDeck = decks.find((d) => d.id === "thpt-quoc-gia");
  const toeicDeck = decks.find((d) => d.id === "toeic-990");

  const getDeckStats = (deck: typeof ieltsDeck, fallbackDeckId: string) => {
    if (!deck || deck.cards.length === 0) {
      return {
        newWords: 0,
        learningWords: 0,
        masteredWords: 0,
        total: 0,
        progress: 0,
        deckId: deck?.id || fallbackDeckId,
      };
    }
    const newWords = deck.cards.filter((c) => c.srsLevel === 0).length;
    const learningWords = deck.cards.filter((c) => c.srsLevel > 0 && c.srsLevel < 5).length;
    const masteredWords = deck.cards.filter((c) => c.srsLevel >= 5).length;
    const total = deck.cards.length;
    const progress = total > 0 ? Math.round((masteredWords / total) * 1000) / 10 : 0;
    return {
      newWords,
      learningWords,
      masteredWords,
      total,
      progress,
      deckId: deck.id,
    };
  };

  const ieltsStats = getDeckStats(ieltsDeck, "ielts-core-2000");
  const thptStats = getDeckStats(thptDeck, "thpt-quoc-gia");
  const toeicStats = getDeckStats(toeicDeck, "toeic-990");

  return (
    <div className="flex flex-col w-full">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO IMPACT (WISE-STYLE ULTRA BOLD HERO) */}
      {/* ========================================================================= */}
      <section className="w-full bg-primary-container text-accent-forest relative overflow-hidden py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            {/* Left Hero Column */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col">
                {isGuest ? (
                  <>
                    <h1 className="font-display-lg text-display-lg sm:text-[52px] sm:leading-[1.08] font-extrabold text-accent-forest uppercase tracking-tight">
                      {bi(
                        "Master vocabulary in just 5 minutes a day",
                        "Làm chủ từ vựng chỉ với 5 phút mỗi ngày"
                      )}
                    </h1>
                    <p className="font-body-lg text-body-lg text-accent-forest/85 mt-3 max-w-xl">
                      {bi(
                        "Spaced Repetition (SRS) combined with 6 smart reflex training modes. No rote memorization — just 5 minutes daily for lasting recall.",
                        "Hệ thống lặp lại ngắt quãng (SRS) kết hợp 6 chế độ luyện phản xạ thông minh. Không học vẹt, chỉ cần 5 phút mỗi ngày để ghi nhớ sâu lâu dài."
                      )}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="flex items-baseline gap-4 flex-wrap">
                      <span className="font-display-xl text-display-xl text-accent-forest tracking-tighter tabular-nums">
                        {dueCount}
                      </span>
                      <span className="font-headline-lg text-headline-lg text-accent-forest uppercase tracking-tight">
                        {dueCount > 0
                          ? bi("Words due for review today", "Từ vựng đến hạn ôn tập hôm nay")
                          : bi("All caught up for today!", "Bạn đã hoàn thành hết từ hôm nay!")}
                      </span>
                    </div>
                    <p className="font-body-lg text-body-lg text-accent-forest/85 mt-2 max-w-xl">
                      {bi(
                        "Our Spaced Repetition (SRS) algorithm schedules your optimal recall intervals. Boost reflex speed, skip rote memorization, remember permanently.",
                        "Hệ thống thuật toán lặp lại ngắt quãng (SRS) tính toán chu kỳ ghi nhớ đỉnh cao của bạn. Tăng tốc phản xạ, không học vẹt, ghi nhớ vĩnh viễn."
                      )}
                    </p>
                  </>
                )}
              </div>

              {/* Action Stack */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {isGuest ? (
                  <Link
                    className="px-8 py-4 rounded-full bg-accent-forest hover:bg-accent-forest/90 text-primary-container font-headline-sm text-headline-sm font-bold shadow-lg transition-transform active:scale-[0.98] flex items-center gap-3"
                    href="/login"
                  >
                    <span>{bi("Get Started", "Bắt đầu ngay")}</span>
                    <span className="material-symbols-outlined text-[22px]">arrow_forward</span>
                  </Link>
                ) : (
                  <>
                    <Link
                      className="px-8 py-4 rounded-full bg-accent-forest hover:bg-accent-forest/90 text-primary-container font-headline-sm text-headline-sm font-bold shadow-lg transition-transform active:scale-[0.98] flex items-center gap-3"
                      href="/study/games"
                    >
                      <span>
                        {dueCount > 0
                          ? bi(`Start Review (${dueCount} words)`, `Bắt đầu ôn tập (${dueCount} từ)`)
                          : bi("Practice More Words", "Ôn tập nâng cao thêm")}
                      </span>
                      <span className="material-symbols-outlined text-[22px]">arrow_forward</span>
                    </Link>
                    <button
                      onClick={() => setIsModeModalOpen(true)}
                      className="px-6 py-4 rounded-full bg-surface-card/60 hover:bg-surface-card text-accent-forest font-label-lg text-label-lg transition-colors flex items-center gap-2 cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">shuffle</span>
                      <span>{bi("Quick Quiz", "Kiểm tra đột xuất")}</span>
                    </button>
                  </>
                )}
              </div>

              {/* Quick Metrics Bar (Wise Trust Bar Style) */}
              {isGuest ? (
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-accent-forest/15 max-w-xl">
                  <div>
                    <div className="font-headline-md text-headline-md font-bold text-accent-forest">
                      {bi("5 min", "5 phút")}
                    </div>
                    <div className="font-label-sm text-label-sm text-accent-forest/70 uppercase">
                      {bi("Daily for long-term memory", "Mỗi ngày để ghi nhớ")}
                    </div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md font-bold text-accent-forest">x3</div>
                    <div className="font-label-sm text-label-sm text-accent-forest/70 uppercase">
                      {bi("Vocabulary recall speed", "Tốc độ phản xạ từ vựng")}
                    </div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md font-bold text-accent-forest">
                      {bi("6 modes", "6 chế độ")}
                    </div>
                    <div className="font-label-sm text-label-sm text-accent-forest/70 uppercase">
                      {bi("Targeted practice drills", "Luyện tập chuyên biệt")}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-accent-forest/15 max-w-lg">
                  <div>
                    <div className="font-headline-md text-headline-md font-bold text-accent-forest tabular-nums">
                      {stats.avgReflexSeconds !== null ? `${stats.avgReflexSeconds}s` : "—"}
                    </div>
                    <div className="font-label-sm text-label-sm text-accent-forest/70 uppercase">
                      {bi("Avg. reflex speed", "Tốc độ phản xạ TB")}
                    </div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md font-bold text-accent-forest tabular-nums">
                      {stats.retentionRate !== null ? `${stats.retentionRate}%` : "—"}
                    </div>
                    <div className="font-label-sm text-label-sm text-accent-forest/70 uppercase">
                      {bi("30-day retention", "Tỷ lệ nhớ 30 ngày")}
                    </div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md font-bold text-accent-forest tabular-nums">
                      {bi(`${stats.todayWords} words`, `${stats.todayWords} từ`)}
                    </div>
                    <div className="font-label-sm text-label-sm text-accent-forest/70 uppercase">
                      {bi("Reviewed today", "Đã ôn hôm nay")}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Hero Column: Interactive Active SRS Flashcard (Tactile Stacked Cards Deck) */}
            <div className="lg:col-span-5 relative py-4 lg:py-6">
              {/* Stack Container */}
              <div className="relative w-full max-w-[490px] mx-auto select-none">
                {/* Layer 3: Bottom Background Card */}
                <div className="absolute inset-0 bg-surface-card/75 border border-hairline-border/80 rounded-2xl shadow-md transform -rotate-3 translate-y-3.5 scale-[0.93] origin-bottom transition-transform duration-300 pointer-events-none flex flex-col justify-between p-6 opacity-70">
                  <div className="flex items-center justify-between text-text-muted/60">
                    <span className="font-label-sm text-[11px] font-bold uppercase tracking-wider">
                      {bi(`Card 3 / ${dueCards.length}`, `Thẻ 3 / ${dueCards.length}`)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-subtle text-[11px] font-bold">
                      B2 • General
                    </span>
                  </div>
                  <div className="py-2">
                    <span className="font-display-lg text-2xl text-accent-forest/40 font-bold">
                      {thirdCard?.word || "resilience"}
                    </span>
                  </div>
                  <div className="h-6" />
                </div>

                {/* Layer 2: Middle Background Card (Preview of next card) */}
                <div className="absolute inset-0 bg-surface-card/90 border border-hairline-border rounded-2xl shadow-lg transform rotate-2 translate-y-1.5 scale-[0.97] origin-bottom transition-transform duration-300 pointer-events-none flex flex-col justify-between p-6 opacity-90">
                  <div className="flex items-center justify-between text-text-muted">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-outline-variant" />
                      <span className="font-label-sm text-label-sm uppercase tracking-wider text-text-muted font-semibold">
                        {bi(`Next Card • 2 / ${dueCards.length}`, `Thẻ kế tiếp • 2 / ${dueCards.length}`)}
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold">
                      C2 • Advanced
                    </span>
                  </div>
                  <div className="py-2 flex items-baseline justify-between">
                    <div>
                      <span className="font-headline-lg text-headline-lg text-accent-forest/70 font-extrabold tracking-tight">
                        {nextCard?.word || "ephemeral"}
                      </span>
                      <span className="font-body-sm text-body-sm text-text-muted italic ml-2">
                        {nextCard?.phoneticIpa || "/ɪˈfem.ər.əl/"}
                      </span>
                    </div>
                    <span className="font-label-sm text-text-muted">
                      {nextCard?.partOfSpeech || bi("Adjective", "Tính từ")}
                    </span>
                  </div>
                  <div className="bg-surface-canvas/60 rounded-lg p-2.5 text-xs text-text-muted truncate">
                    {nextCard?.meaning || bi("Lasting for a very short time...", "Phù du, chóng tàn, tồn tại trong khoảng thời gian rất ngắn...")}
                  </div>
                </div>

                {/* Layer 1: Top Active Front Card */}
                <div className="relative bg-surface-card rounded-2xl p-4 sm:p-7 shadow-[0_20px_40px_-15px_rgba(22,51,0,0.18)] border border-hairline-border text-on-surface z-10 transition-all duration-200">
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-surface-subtle">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-3 h-3 rounded-full bg-accent-electric animate-pulse shrink-0" />
                      <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted font-bold truncate">
                        {bi("SRS Focus Card", "Thẻ trọng tâm SRS")}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-primary-container/70 text-accent-forest font-label-sm text-[11px] font-extrabold whitespace-nowrap shrink-0">
                        {bi(
                          `Card ${(activeCardIndex % dueCards.length) + 1} / ${dueCards.length}`,
                          `Thẻ ${(activeCardIndex % dueCards.length) + 1} / ${dueCards.length}`
                        )}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-surface-subtle text-accent-forest font-label-md text-label-md font-bold whitespace-nowrap shrink-0">
                      {currentActiveCard?.cefrLevel ? `${currentActiveCard.cefrLevel} • Academic` : "C1 • Academic"}
                    </span>
                  </div>

                  {/* Target Word Block */}
                  <div className="py-5 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display-lg text-[28px] leading-tight sm:text-display-lg text-accent-forest tracking-tight break-words min-w-0">
                        {currentActiveCard?.word || "ubiquitous"}
                      </h3>
                      <button
                        aria-label={bi("Pronounce", "Phát âm")}
                        onClick={() => handlePronounce(currentActiveCard?.word || "ubiquitous")}
                        className={`w-11 h-11 rounded-full shrink-0 bg-surface-subtle hover:bg-primary-container text-accent-forest flex items-center justify-center transition-colors active:scale-95 shadow-sm cursor-pointer ${
                          isPlayingAudio ? "scale-105 bg-primary-container" : ""
                        }`}
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[24px]">volume_up</span>
                      </button>
                    </div>
                    <span className="font-body-md text-body-md text-text-muted italic">
                      {currentActiveCard?.phoneticIpa || "/juːˈbɪk.wɪ.təs/"} •{" "}
                      {currentActiveCard?.partOfSpeech || bi("Adjective (adj)", "Tính từ (adj)")}
                    </span>
                  </div>

                  {/* Definition Box */}
                  <div className="bg-surface-canvas rounded-xl p-4 flex flex-col gap-2 border border-hairline-border/60">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                      <span className="font-label-lg text-label-lg font-bold text-accent-forest">
                        {bi("Definition & Context:", "Định nghĩa & Ngữ cảnh:")}
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface font-medium leading-relaxed">
                      {currentActiveCard?.meaning ||
                        bi("Present, appearing, or found everywhere.", "Có mặt ở khắp mọi nơi, phổ biến cùng một lúc.")}
                    </p>
                    <div className="mt-1 pl-3 border-l-2 border-primary text-text-muted font-body-sm text-body-sm italic">
                      "{currentActiveCard?.exampleEn || "Smartphones have become ubiquitous in modern daily communication."}"
                    </div>
                  </div>

                  {/* Spaced Repetition Practice Bar */}
                  <div className="mt-5 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-label-sm font-label-sm text-text-muted">
                      <span className="font-medium">
                        {bi("Memory level:", "Cấp độ trí nhớ:")}{" "}
                        <strong className="text-accent-forest font-bold">
                          {bi(
                            `SRS Box ${Math.min(5, Math.max(1, currentActiveCard?.srsLevel || 4))}/5`,
                            `Hộp SRS ${Math.min(5, Math.max(1, currentActiveCard?.srsLevel || 4))}/5`
                          )}
                        </strong>
                      </span>
                      <span className="text-accent-forest font-bold inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px] text-secondary">monetization_on</span>
                        {bi("+10 Reflex Coins", "+10 Xu phản xạ")}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5 h-2.5">
                      {[1, 2, 3, 4, 5].map((lvl) => {
                        const cardLevel = currentActiveCard?.srsLevel ?? 4;
                        const isFilled = lvl <= cardLevel;
                        return (
                          <div
                            key={lvl}
                            className={`rounded-full transition-colors ${
                              isFilled ? "bg-primary" : "bg-surface-subtle"
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Fast Interaction Controls */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mt-5">
                    <button
                      onClick={() => handleRateCard("forget")}
                      className="py-2.5 px-1.5 sm:px-2 rounded-full bg-error-container hover:bg-error/20 text-on-error-container font-label-md text-[11px] sm:text-label-md font-bold whitespace-nowrap transition-all active:scale-[0.98] text-center cursor-pointer"
                      type="button"
                    >
                      {bi("Forgot (1d)", "Quên (1 ngày)")}
                    </button>
                    <button
                      onClick={() => handleRateCard("medium")}
                      className="py-2.5 px-1.5 sm:px-2 rounded-full bg-surface-subtle hover:bg-surface-variant text-on-surface font-label-md text-[11px] sm:text-label-md font-bold whitespace-nowrap transition-all active:scale-[0.98] text-center cursor-pointer"
                      type="button"
                    >
                      {bi("Good (3d)", "Nhớ vừa (3 ngày)")}
                    </button>
                    <button
                      onClick={() => handleRateCard("master")}
                      className="py-2.5 px-1.5 sm:px-2 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-md text-[11px] sm:text-label-md font-bold whitespace-nowrap transition-all active:scale-[0.98] text-center shadow-sm cursor-pointer"
                      type="button"
                    >
                      {bi("Mastered (7d)", "Thuộc lầu (7 ngày)")}
                    </button>
                  </div>

                  {/* Tactile Deck Hint Footer */}
                  <div className="mt-4 pt-3 border-t border-surface-subtle flex items-center justify-center gap-1.5 text-text-muted font-label-sm text-[12px]">
                    <span className="material-symbols-outlined text-[16px] text-text-muted/80">touch_app</span>
                    <span>
                      {bi("Swipe or press ", "Vuốt hoặc nhấn ")}
                      <kbd className="px-1.5 py-0.5 rounded bg-surface-subtle font-mono text-[10px] font-bold text-accent-forest uppercase">
                        Space
                      </kbd>
                      {bi(" for the next card", " để lật thẻ tiếp theo")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: METRICS & STREAK DASHBOARD (ẨN KHI CHƯA ĐĂNG NHẬP) */}
      {/* ========================================================================= */}
      {!isGuest && (
      <section className="w-full py-12 bg-surface-canvas">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-margin">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Streak Card */}
            <div className="md:col-span-4 bg-surface-card rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted">
                    {bi("Study Streak", "Chuỗi học tập")}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-error-container text-error flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">local_fire_department</span>
                  </div>
                </div>
                <div className="py-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-stat-counter text-stat-counter text-accent-forest font-extrabold tabular-nums">
                      {displayStreak}
                    </span>
                    <span className="font-headline-md text-headline-md text-accent-forest font-bold">
                      {bi("Days in a row", "Ngày liên tiếp")}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-text-muted mt-1">
                    {bi(
                      `Personal best: ${displayLongestStreak} days • Keep the streak for 2x weekend XP`,
                      `Kỷ lục của bạn: ${displayLongestStreak} ngày • Giữ lửa để nhận x2 XP cuối tuần`
                    )}
                  </p>
                </div>
              </div>

              {/* Weekly Pills (Real Data from study_logs) */}
              <div className="flex items-center justify-between pt-4 border-t border-surface-subtle">
                {stats.weeklyDays.map((item) => {
                  const dayLabels = [
                    bi("Mon", "T2"),
                    bi("Tue", "T3"),
                    bi("Wed", "T4"),
                    bi("Thu", "T5"),
                    bi("Fri", "T6"),
                    bi("Sat", "T7"),
                    bi("Sun", "CN"),
                  ];
                  return (
                    <div
                      key={item.dateStr}
                      title={`${item.dateStr}: ${item.words} ${bi("words", "từ")}`}
                      className="flex flex-col items-center gap-1"
                    >
                      <span
                        className={`font-label-sm text-label-sm ${
                          item.isToday ? "font-bold text-accent-forest" : "text-text-muted"
                        }`}
                      >
                        {dayLabels[item.dayIndex]}
                      </span>
                      {item.isToday && item.done ? (
                        <div className="w-8 h-8 rounded-full bg-accent-electric text-accent-forest font-bold flex items-center justify-center text-[13px] shadow">
                          ✓
                        </div>
                      ) : item.isToday ? (
                        <div className="w-8 h-8 rounded-full bg-surface-subtle ring-2 ring-accent-forest text-accent-forest font-bold flex items-center justify-center text-[12px]">
                          •
                        </div>
                      ) : item.done ? (
                        <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-[12px] font-bold">
                          ✓
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-surface-subtle text-text-muted flex items-center justify-center text-[12px]">
                          •
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Intuitive Monthly Calendar Heatmap Grid (100% Real Data from study_logs) */}
            <div className="md:col-span-8 bg-surface-card rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div className="flex flex-col gap-5">
                {/* Header with Title & KPI Trend Badge + Legend */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-surface-subtle">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                      <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted">
                        {bi("Monthly Review & Activity Log", "Nhật ký ôn tập & Hoạt động trong tháng")}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-3 mt-1 flex-wrap">
                      <h4 className="font-headline-md text-headline-md text-accent-forest font-extrabold">
                        {bi("This month:", "Tháng này:")}{" "}
                        <span className="text-primary tabular-nums">
                          {bi(`${stats.monthlyWords} words`, `${stats.monthlyWords} từ`)}
                        </span>
                      </h4>
                      {stats.monthGrowthPercent !== null ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold">
                          <span className="material-symbols-outlined text-[14px]">
                            {stats.monthGrowthPercent >= 0 ? "trending_up" : "trending_down"}
                          </span>
                          {stats.monthGrowthPercent >= 0 ? "+" : ""}
                          {stats.monthGrowthPercent}% {bi("vs last month", "so với tháng trước")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-subtle text-text-muted font-label-sm text-label-sm font-semibold">
                          {stats.monthlyWords > 0
                            ? bi("Active this month", "Đang hoạt động tháng này")
                            : bi("Start your first session today!", "Bắt đầu phiên học đầu tiên hôm nay!")}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Clear 4-level scale legend */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 self-start lg:self-auto bg-surface-subtle/70 px-3 py-1.5 rounded-2xl sm:rounded-full border border-hairline-border text-[11px] font-medium text-text-muted">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-sm bg-surface-subtle border border-outline-variant/40" />
                      <span>{bi("0", "0 từ")}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-sm bg-secondary-fixed" />
                      <span>{bi("1-15", "1-15 từ")}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-sm bg-primary-container" />
                      <span>{bi("16-30", "16-30 từ")}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-sm bg-accent-forest" />
                      <span className="font-semibold text-accent-forest">{bi("31+", "31+ từ")}</span>
                    </div>
                  </div>
                </div>

                {/* Calendar Matrix */}
                <div className="overflow-x-auto pb-1">
                  <div className="w-full bg-surface-canvas/90 p-2.5 sm:p-4 rounded-xl border border-hairline-border flex flex-col gap-1.5 sm:gap-2.5">
                    {/* Weekday Column Headers */}
                    <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-[10px] sm:text-label-sm font-bold text-text-muted uppercase tracking-normal sm:tracking-wider pb-1 border-b border-hairline-border/60">
                      {[
                        bi("Mon", "T2"),
                        bi("Tue", "T3"),
                        bi("Wed", "T4"),
                        bi("Thu", "T5"),
                        bi("Fri", "T6"),
                        bi("Sat", "T7"),
                        bi("Sun", "CN"),
                      ].map((label, idx) => (
                        <div
                          key={idx}
                          className={idx === stats.todayWeekdayIndex ? "text-primary font-extrabold" : ""}
                        >
                          {label}
                        </div>
                      ))}
                    </div>

                    {/* Dynamic Calendar Days Grid (Current Month) */}
                    <div className="grid grid-cols-7 gap-1 sm:gap-2">
                      {Array.from({ length: stats.leadingOffset }).map((_, idx) => (
                        <div
                          key={`lead-${idx}`}
                          className="h-10 sm:h-11 rounded-md sm:rounded-lg bg-transparent border border-dashed border-hairline-border/50 opacity-25 select-none"
                        />
                      ))}

                      {stats.monthCalendar.map((day) => {
                        const bgClass =
                          day.intensity === 3
                            ? "bg-accent-forest shadow-sm"
                            : day.intensity === 2
                            ? "bg-primary-container shadow-xs"
                            : day.intensity === 1
                            ? "bg-secondary-fixed shadow-xs"
                            : "bg-surface-subtle border border-hairline-border";

                        const dayNumClass =
                          day.intensity === 3
                            ? "text-on-primary/80 font-bold"
                            : day.intensity > 0
                            ? "text-accent-forest/80 font-bold"
                            : "text-text-muted font-medium";

                        const countClass =
                          day.intensity === 3
                            ? "text-primary-container font-extrabold"
                            : day.intensity > 0
                            ? "text-accent-forest font-extrabold"
                            : "text-text-muted/60 font-bold";

                        if (day.isToday) {
                          const todayLabelClass =
                            day.intensity === 3
                              ? "text-accent-electric"
                              : "text-primary";
                          const todayCountClass =
                            day.intensity === 3
                              ? "text-accent-electric font-black"
                              : day.intensity > 0
                              ? "text-accent-forest font-black"
                              : "text-text-muted font-bold";

                          return (
                            <div
                              key={day.dateStr}
                              className={`h-10 sm:h-11 rounded-md sm:rounded-lg ${bgClass} p-1 sm:p-1.5 flex flex-col justify-between cursor-pointer relative ring-2 ring-primary ring-offset-1 sm:ring-offset-2 ring-offset-surface-canvas shadow-md transform scale-[1.03] z-10`}
                              title={bi(
                                `Today (${day.dateStr}): ${day.words} words`,
                                `Hôm nay (${day.dateStr}): ${day.words} từ`
                              )}
                            >
                              <div className="flex items-center justify-between">
                                <span className={`text-[9px] sm:text-[10px] font-extrabold ${todayLabelClass}`}>
                                  {day.dayOfMonth}
                                </span>
                                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                              </div>
                              <div className="flex items-baseline justify-end sm:justify-between">
                                <span className={`hidden sm:inline text-[9px] font-bold uppercase tracking-tight ${todayLabelClass}`}>
                                  {bi("Now", "Nay")}
                                </span>
                                <span className={`text-[10px] sm:text-[11px] text-right tabular-nums ${todayCountClass}`}>
                                  {day.words > 0 ? day.words : "0"}
                                </span>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div
                            key={day.dateStr}
                            className={`h-10 sm:h-11 rounded-md sm:rounded-lg ${bgClass} hover:scale-105 transition-all p-1 sm:p-1.5 flex flex-col justify-between cursor-pointer`}
                            title={
                              day.isFuture
                                ? `${day.dateStr}`
                                : `${day.dateStr}: ${day.words} ${bi("words", "từ")}`
                            }
                          >
                            <span className={`text-[9px] sm:text-[10px] ${dayNumClass}`}>{day.dayOfMonth}</span>
                            <span className={`text-[10px] sm:text-[11px] text-right tabular-nums ${countClass}`}>
                              {day.isFuture ? "--" : day.words > 0 ? day.words : "-"}
                            </span>
                          </div>
                        );
                      })}

                      {Array.from({ length: stats.trailingEmptySlots }).map((_, idx) => (
                        <div
                          key={`trail-${idx}`}
                          className="h-10 sm:h-11 rounded-md sm:rounded-lg bg-transparent border border-dashed border-hairline-border/50 opacity-25 select-none"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Weekly Goal Progress & 3 Real Key Metrics */}
                <div className="flex flex-col gap-3 pt-3 border-t border-surface-subtle">
                  {/* Weekly Goal Bar */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">flag</span>
                        <span className="font-label-md text-label-md font-bold text-accent-forest">
                          {bi("Weekly Goal:", "Mục tiêu tuần:")}
                        </span>
                        <span className="font-label-md text-label-md text-text-muted tabular-nums">
                          <strong className="text-accent-forest">{stats.weeklyWords}</strong> /{" "}
                          {bi(`${stats.weeklyGoal} words`, `${stats.weeklyGoal} từ vựng`)}
                        </span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm font-bold tabular-nums">
                        {bi(`${stats.weeklyGoalPercent}% completed`, `${stats.weeklyGoalPercent}% hoàn thành`)}
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden p-0.5 flex gap-1">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-300"
                        style={{ width: `${stats.weeklyGoalPercent}%` }}
                      />
                      {stats.weeklyGoalPercent < 100 && (
                        <div className="h-full bg-outline-variant/30 rounded-full flex-1" />
                      )}
                    </div>
                  </div>

                  {/* 3 Clear Summary Badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    <div className="bg-surface-canvas p-2.5 rounded-xl border border-hairline-border flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-text-muted">
                        {bi("Monthly words", "Tổng từ tháng")}
                      </span>
                      <span className="font-label-lg text-label-lg font-extrabold text-accent-forest tabular-nums">
                        {bi(`${stats.monthlyWords} words`, `${stats.monthlyWords} từ`)}
                      </span>
                    </div>
                    <div className="bg-surface-canvas p-2.5 rounded-xl border border-hairline-border flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-text-muted">
                        {bi("Streak", "Chuỗi ngày")}
                      </span>
                      <span className="font-label-lg text-label-lg font-extrabold text-error inline-flex items-center gap-1 tabular-nums">
                        <span className="material-symbols-outlined text-[15px]">local_fire_department</span>
                        {bi(`${displayStreak} days`, `${displayStreak} ngày`)}
                      </span>
                    </div>
                    <div className="bg-surface-canvas p-2.5 rounded-xl border border-hairline-border flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-text-muted">
                        {bi("Retention rate", "Tỷ lệ nhớ")}
                      </span>
                      <span className="font-label-lg text-label-lg font-extrabold text-primary tabular-nums">
                        {stats.retentionRate !== null ? `${stats.retentionRate}%` : "—"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ========================================================================= */}
      {/* SECTION 4: 6 CHẾ ĐỘ LUYỆN PHẢN XẠ (WISE CARDS STYLE) */}
      {/* ========================================================================= */}
      <section className="w-full py-16 bg-surface-canvas" id="quick-modes">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted">
                {bi("Specialized Training System", "Hệ thống bài tập chuyên biệt")}
              </span>
              <h2 className="font-headline-lg text-headline-lg font-extrabold text-accent-forest mt-1">
                {bi("6 High-Velocity Reflex Modes", "6 Chế độ luyện phản xạ đỉnh cao")}
              </h2>
            </div>
            <p className="font-body-md text-body-md text-text-muted max-w-md">
              {bi(
                "Each mode activates a distinct cognitive pathway: visual recall, auditory recognition, and active semantic reflexes.",
                "Mỗi chế độ kích thích một vùng bán cầu não riêng biệt: thị giác, thính giác, và phản xạ cơ bắp ngữ nghĩa."
              )}
            </p>
          </div>

          {/* 6 Large Rounded Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Mode Card 1 */}
            <div className="bg-surface-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-surface-subtle text-accent-forest flex items-center justify-center">
                    <span className="material-symbols-outlined text-[26px]">view_carousel</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container text-accent-forest font-label-md text-label-md font-bold">
                    {bi("+5 Coins", "+5 Xu")}
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                  {bi("3D Flashcards", "Flashcard 3D")}
                </h4>
                <p className="font-body-sm text-body-sm text-text-muted mt-2">
                  {bi(
                    "Flip two-sided cards with visual imagery, native examples, and clear contextual definitions.",
                    "Lật thẻ không gian hai mặt với hình ảnh trực quan, ví dụ chuẩn người bản xứ và giải nghĩa song ngữ."
                  )}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-surface-subtle flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-text-muted">
                  {bi("Duration: ~2 min", "Thời gian: ~2 phút")}
                </span>
                <Link
                  className="font-label-lg text-label-lg font-bold text-primary hover:text-accent-forest flex items-center gap-1"
                  href={getProtectedHref("/study/games?mode=flashcard")}
                >
                  <span>{bi("Practice now", "Luyện ngay")}</span>
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </Link>
              </div>
            </div>

            {/* Mode Card 2 */}
            <div className="bg-surface-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-surface-subtle text-accent-forest flex items-center justify-center">
                    <span className="material-symbols-outlined text-[26px]">timer</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container text-accent-forest font-label-md text-label-md font-bold">
                    {bi("+10 Coins", "+10 Xu")}
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                  {bi("30s Speed Quiz", "Trắc nghiệm 30s")}
                </h4>
                <p className="font-body-sm text-body-sm text-text-muted mt-2">
                  {bi(
                    "Pick the right answer under countdown pressure to sharpen rapid meaning recognition.",
                    "Chọn đáp án đúng dưới áp lực đồng hồ đếm ngược. Rèn luyện tư duy nhận diện nghĩa cực nhanh."
                  )}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-surface-subtle flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-text-muted">
                  {bi("Limit: 30s / turn", "Thời gian: 30 giây/lượt")}
                </span>
                <Link
                  className="font-label-lg text-label-lg font-bold text-primary hover:text-accent-forest flex items-center gap-1"
                  href={getProtectedHref("/study/games?mode=quiz")}
                >
                  <span>{bi("Practice now", "Luyện ngay")}</span>
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </Link>
              </div>
            </div>

            {/* Mode Card 3 */}
            <div className="bg-surface-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-surface-subtle text-accent-forest flex items-center justify-center">
                    <span className="material-symbols-outlined text-[26px]">join_inner</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container text-accent-forest font-label-md text-label-md font-bold">
                    {bi("+10 Coins", "+10 Xu")}
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                  {bi("8-Pair Matching", "Nối từ 8 cặp")}
                </h4>
                <p className="font-body-sm text-body-sm text-text-muted mt-2">
                  {bi(
                    "Tap and pair vocabulary words with their definitions to boost high-speed word scanning.",
                    "Chạm và ghép cặp từ vựng tương ứng với nghĩa tiếng Việt. Tăng cường khả năng quét mặt chữ tốc độ cao."
                  )}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-surface-subtle flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-text-muted">
                  {bi("Scale: 8 pairs / round", "Quy mô: 8 cặp / ván")}
                </span>
                <Link
                  className="font-label-lg text-label-lg font-bold text-primary hover:text-accent-forest flex items-center gap-1"
                  href={getProtectedHref("/study/games?mode=matching")}
                >
                  <span>{bi("Practice now", "Luyện ngay")}</span>
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </Link>
              </div>
            </div>

            {/* Mode Card 4 */}
            <div className="bg-surface-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-surface-subtle text-accent-forest flex items-center justify-center">
                    <span className="material-symbols-outlined text-[26px]">keyboard</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container text-accent-forest font-label-md text-label-md font-bold">
                    {bi("+10 Coins", "+10 Xu")}
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                  {bi("Active Typing", "Gõ từ vựng")}
                </h4>
                <p className="font-body-sm text-body-sm text-text-muted mt-2">
                  {bi(
                    "Type exact spellings into real contextual sentences to lock in orthography and phrasing.",
                    "Điền chính xác từng ký tự vào chỗ trống trong đoạn văn thực tế. Khắc sâu chính tả và cấu trúc câu."
                  )}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-surface-subtle flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-text-muted">
                  {bi("Focus: Active recall", "Cường độ: Viết chủ động")}
                </span>
                <Link
                  className="font-label-lg text-label-lg font-bold text-primary hover:text-accent-forest flex items-center gap-1"
                  href={getProtectedHref("/study/games?mode=typing")}
                >
                  <span>{bi("Practice now", "Luyện ngay")}</span>
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </Link>
              </div>
            </div>

            {/* Mode Card 5 */}
            <div className="bg-surface-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-surface-subtle text-accent-forest flex items-center justify-center">
                    <span className="material-symbols-outlined text-[26px]">headphones</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container text-accent-forest font-label-md text-label-md font-bold">
                    {bi("+15 Coins", "+15 Xu")}
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                  {bi("Listening Dictation", "Nghe viết chính tả")}
                </h4>
                <p className="font-body-sm text-body-sm text-text-muted mt-2">
                  {bi(
                    "Listen to native UK/US pronunciation and transcribe accurately to master connected speech.",
                    "Nghe âm thanh với giọng chuẩn Anh - Mỹ và viết lại chuẩn xác. Phát hiện các biến đổi phát âm nối âm."
                  )}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-surface-subtle flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-text-muted">
                  {bi("Audio: Oxford Standard", "Chất lượng: Chuẩn Oxford")}
                </span>
                <Link
                  className="font-label-lg text-label-lg font-bold text-primary hover:text-accent-forest flex items-center gap-1"
                  href={getProtectedHref("/study/games?mode=listening")}
                >
                  <span>{bi("Practice now", "Luyện ngay")}</span>
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </Link>
              </div>
            </div>

            {/* Mode Card 6 (Special Inverted Focus Card) */}
            <div className="bg-accent-forest text-on-primary rounded-2xl p-6 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-accent-forest flex items-center justify-center">
                    <span className="material-symbols-outlined text-[26px]">auto_awesome</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary text-on-primary font-label-md text-label-md font-bold">
                    {bi("+25 Coins", "+25 Xu")}
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm font-bold text-on-primary">
                  {bi("Mixed Reflex Challenge", "Tổng hợp phản xạ")}
                </h4>
                <p className="font-body-sm text-body-sm text-surface-variant mt-2">
                  {bi(
                    "A rapid-fire gauntlet combining all 5 modes under intense time pressure. Ultimate mastery test.",
                    "Chuỗi thử thách liên hoàn trộn lẫn cả 5 thể loại trên cùng áp lực thời gian dồn dập. Đỉnh cao thử lửa."
                  )}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-surface-subtle/20 flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-surface-variant">
                  {bi("Pro Streak Mode", "Chế độ Pro Streak")}
                </span>
                <Link
                  className="font-label-lg text-label-lg font-bold text-accent-electric hover:underline flex items-center gap-1"
                  href={getProtectedHref("/study/games?mode=mixed")}
                >
                  <span>{bi("Break through", "Bứt phá ngay")}</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: STANDARDIZED LEARNING ROADMAPS */}
      {/* ========================================================================= */}
      <section className="w-full py-16 bg-surface-card">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted">
                {bi("Your Curricula", "Bộ giáo trình của bạn")}
              </span>
              <h2 className="font-headline-lg text-headline-lg font-extrabold text-accent-forest mt-1">
                {bi("Standardized Learning Roadmaps", "Lộ trình học tập chuẩn hoá")}
              </h2>
            </div>
            <Link
              className="px-5 py-2.5 rounded-full bg-surface-subtle hover:bg-surface-variant text-accent-forest font-label-lg text-label-lg font-bold transition-colors w-fit flex items-center gap-2"
              href={getProtectedHref("/decks")}
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span>{bi("Add New Deck", "Thêm bộ từ mới")}</span>
            </Link>
          </div>

          {/* Course Rows */}
          <div className="flex flex-col gap-4">
            {/* Row 1: IELTS Academic */}
            <div className="bg-surface-canvas rounded-2xl p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-surface-container-low transition-colors">
              <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0 lg:min-w-[280px]">
                <div className="w-14 h-14 shrink-0 rounded-2xl bg-accent-forest text-primary-container flex items-center justify-center font-bold font-headline-sm text-headline-sm">
                  IELTS
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                      IELTS Academic 2000
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm font-bold whitespace-nowrap">
                      {bi("Target 7.5+", "Mục tiêu 7.5+")}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                    {bi(
                      "2,000 core academic words for IELTS Reading & Writing",
                      "2,000 từ vựng cốt lõi cho kỹ năng Đọc & Viết học thuật"
                    )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 lg:gap-8 text-center sm:text-left">
                <div>
                  <div className="font-headline-sm text-headline-sm font-bold text-accent-forest tabular-nums">
                    {ieltsStats.newWords}
                  </div>
                  <div className="font-label-sm text-label-sm text-text-muted uppercase">
                    {bi("New", "Từ mới")}
                  </div>
                </div>
                <div>
                  <div className="font-headline-sm text-headline-sm font-bold text-secondary tabular-nums">
                    {ieltsStats.learningWords}
                  </div>
                  <div className="font-label-sm text-label-sm text-text-muted uppercase">
                    {bi("Learning", "Đang học")}
                  </div>
                </div>
                <div>
                  <div className="font-headline-sm text-headline-sm font-bold text-primary tabular-nums">
                    {ieltsStats.masteredWords}
                  </div>
                  <div className="font-label-sm text-label-sm text-text-muted uppercase">
                    {bi("Mastered", "Đã thuộc")}
                  </div>
                </div>
              </div>

              <div className={`flex flex-col sm:flex-row items-center gap-6 ${isGuest ? "" : "lg:min-w-[320px]"}`}>
                {!isGuest && (
                  <div className="w-full flex flex-col gap-1.5">
                    <div className="flex justify-between font-label-sm text-label-sm">
                      <span className="text-text-muted">{bi("Course progress", "Tiến độ khóa")}</span>
                      <span className="font-bold text-accent-forest">{ieltsStats.progress}%</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-surface-subtle overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${Math.min(100, ieltsStats.progress)}%` }}
                      />
                    </div>
                  </div>
                )}
                <Link
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-accent-forest text-on-primary hover:bg-accent-forest/90 font-label-lg text-label-lg font-bold whitespace-nowrap text-center transition-colors"
                  href={getProtectedHref(`/decks?deckId=${ieltsStats.deckId}`)}
                >
                  {isGuest ? bi("Start Now", "Bắt đầu ngay") : bi("Continue", "Tiếp tục học")}
                </Link>
              </div>
            </div>

            {/* Row 2: THPT Quốc Gia */}
            <div className="bg-surface-canvas rounded-2xl p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-surface-container-low transition-colors">
              <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0 lg:min-w-[280px]">
                <div className="w-14 h-14 shrink-0 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-bold font-headline-sm text-headline-sm">
                  {bi("EXAM", "THPT")}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                      {bi("National High School Exam 2026", "THPT Quốc Gia 2026")}
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold whitespace-nowrap">
                      {bi("Target 9.0+", "Mục tiêu 9.0+")}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                    {bi(
                      "Core textbook vocabulary aligned with national exam blueprints",
                      "Trọng tâm sách giáo khoa mới và ma trận đề thi Bộ GD&ĐT"
                    )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 lg:gap-8 text-center sm:text-left">
                <div>
                  <div className="font-headline-sm text-headline-sm font-bold text-accent-forest tabular-nums">
                    {thptStats.newWords}
                  </div>
                  <div className="font-label-sm text-label-sm text-text-muted uppercase">
                    {bi("New", "Từ mới")}
                  </div>
                </div>
                <div>
                  <div className="font-headline-sm text-headline-sm font-bold text-secondary tabular-nums">
                    {thptStats.learningWords}
                  </div>
                  <div className="font-label-sm text-label-sm text-text-muted uppercase">
                    {bi("Learning", "Đang học")}
                  </div>
                </div>
                <div>
                  <div className="font-headline-sm text-headline-sm font-bold text-primary tabular-nums">
                    {thptStats.masteredWords}
                  </div>
                  <div className="font-label-sm text-label-sm text-text-muted uppercase">
                    {bi("Mastered", "Đã thuộc")}
                  </div>
                </div>
              </div>

              <div className={`flex flex-col sm:flex-row items-center gap-6 ${isGuest ? "" : "lg:min-w-[320px]"}`}>
                {!isGuest && (
                  <div className="w-full flex flex-col gap-1.5">
                    <div className="flex justify-between font-label-sm text-label-sm">
                      <span className="text-text-muted">{bi("Course progress", "Tiến độ khóa")}</span>
                      <span className="font-bold text-accent-forest">{thptStats.progress}%</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-surface-subtle overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${Math.min(100, thptStats.progress)}%` }}
                      />
                    </div>
                  </div>
                )}
                <Link
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-accent-forest text-on-primary hover:bg-accent-forest/90 font-label-lg text-label-lg font-bold whitespace-nowrap text-center transition-colors"
                  href={getProtectedHref(`/decks?deckId=${thptStats.deckId}`)}
                >
                  {isGuest ? bi("Start Now", "Bắt đầu ngay") : bi("Continue", "Tiếp tục học")}
                </Link>
              </div>
            </div>

            {/* Row 3: TOEIC 990 Economy */}
            <div className="bg-surface-canvas rounded-2xl p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-surface-container-low transition-colors">
              <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0 lg:min-w-[280px]">
                <div className="w-14 h-14 shrink-0 rounded-2xl bg-secondary text-on-secondary flex items-center justify-center font-bold font-headline-sm text-headline-sm">
                  TOEIC
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                      TOEIC 990 Economy
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold whitespace-nowrap">
                      {bi("Target 850+", "Mục tiêu 850+")}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                    {bi(
                      "International business, office, and financial terminology",
                      "Thuật ngữ thương mại, văn phòng, tài chính quốc tế"
                    )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 lg:gap-8 text-center sm:text-left">
                <div>
                  <div className="font-headline-sm text-headline-sm font-bold text-accent-forest tabular-nums">
                    {toeicStats.newWords}
                  </div>
                  <div className="font-label-sm text-label-sm text-text-muted uppercase">
                    {bi("New", "Từ mới")}
                  </div>
                </div>
                <div>
                  <div className="font-headline-sm text-headline-sm font-bold text-secondary tabular-nums">
                    {toeicStats.learningWords}
                  </div>
                  <div className="font-label-sm text-label-sm text-text-muted uppercase">
                    {bi("Learning", "Đang học")}
                  </div>
                </div>
                <div>
                  <div className="font-headline-sm text-headline-sm font-bold text-primary tabular-nums">
                    {toeicStats.masteredWords}
                  </div>
                  <div className="font-label-sm text-label-sm text-text-muted uppercase">
                    {bi("Mastered", "Đã thuộc")}
                  </div>
                </div>
              </div>

              <div className={`flex flex-col sm:flex-row items-center gap-6 ${isGuest ? "" : "lg:min-w-[320px]"}`}>
                {!isGuest && (
                  <div className="w-full flex flex-col gap-1.5">
                    <div className="flex justify-between font-label-sm text-label-sm">
                      <span className="text-text-muted">{bi("Course progress", "Tiến độ khóa")}</span>
                      <span className="font-bold text-accent-forest">{toeicStats.progress}%</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-surface-subtle overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${Math.min(100, toeicStats.progress)}%` }}
                      />
                    </div>
                  </div>
                )}
                <Link
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-accent-forest text-on-primary hover:bg-accent-forest/90 font-label-lg text-label-lg font-bold whitespace-nowrap text-center transition-colors"
                  href={getProtectedHref(`/decks?deckId=${toeicStats.deckId}`)}
                >
                  {isGuest ? bi("Start Now", "Bắt đầu ngay") : bi("Continue", "Tiếp tục học")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 7: CALL TO ACTION BANNER (FULL-BLEED WISE ACCENT) */}
      {/* ========================================================================= */}
      <section className="w-full bg-accent-forest text-on-primary py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-margin text-center flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-primary-container text-accent-forest flex items-center justify-center">
            <span className="material-symbols-outlined text-[36px]">bolt</span>
          </div>
          <h2 className="font-display-lg text-display-lg font-extrabold max-w-2xl tracking-tight">
            {bi("Ready to master 500 new words every week?", "Sẵn sàng làm chủ 500 từ mới mỗi tuần?")}
          </h2>
          <p className="font-body-lg text-body-lg text-surface-variant max-w-xl">
            {bi(
              "Join over 25,000 learners accelerating their language fluency with our modern spaced repetition engine.",
              "Tham gia cùng hơn 25,000 học viên đang nâng cao tốc độ phản xạ ngôn ngữ với hệ thống lặp lại ngắt quãng hiện đại nhất."
            )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              className="px-8 py-4 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-headline-sm text-headline-sm font-bold shadow transition-transform active:scale-[0.98]"
              href={getProtectedHref("/study/games")}
            >
              {isGuest ? bi("Practice Now", "Ôn tập ngay") : bi("Start Review Session", "Bắt đầu phiên ôn tập ngay")}
            </Link>
            {!isGuest && (
              <Link
                className="px-8 py-4 rounded-full bg-surface-card/10 hover:bg-surface-card/20 text-on-primary font-headline-sm text-headline-sm font-bold transition-colors"
                href="/decks"
              >
                {bi("Browse Vocabulary Decks", "Xem kho từ vựng")}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Select Game Mode Modal */}
      <SelectGameModeModal
        isOpen={isModeModalOpen}
        onClose={() => setIsModeModalOpen(false)}
        initialDeckId="all"
      />
    </div>
  );
}
