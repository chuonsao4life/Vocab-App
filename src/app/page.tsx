"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/lib/store/use-game-store";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { useAuth } from "@/components/auth/auth-provider";
import { getTodayString, isCardDue } from "@/lib/srs-engine";
import { SelectGameModeModal } from "@/components/study/select-game-mode-modal";
import { useI18n } from "@/lib/i18n";

export default function HomePage() {
  const router = useRouter();
  const { bi } = useI18n();
  const { user, profile } = useAuth();
  const isGuest = !user;
  const getProtectedHref = (targetPath: string) =>
    isGuest ? `/login?auth_required=1&next=${encodeURIComponent(targetPath)}` : targetPath;
  const { currentStreak, longestStreak, addCoins } = useGameStore();
  const { decks, updateCardInDeck } = useSrsSaver();

  const [isModeModalOpen, setIsModeModalOpen] = React.useState(false);
  const [activeCardIndex, setActiveCardIndex] = React.useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = React.useState(false);

  const displayStreak = profile?.streak_count ?? currentStreak;
  const displayLongestStreak = profile?.longest_streak ?? longestStreak;

  // Aggregate cards & due cards
  const todayStr = React.useMemo(() => getTodayString(), []);

  const allCards = React.useMemo(() => {
    return decks.flatMap((d) => d.cards);
  }, [decks]);

  const dueCards = React.useMemo(() => {
    const due = allCards.filter((c) => isCardDue(c, todayStr));
    return due.length > 0
      ? due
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
            srsLevel: 4,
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
            srsLevel: 3,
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
            srsLevel: 2,
            nextReviewDate: todayStr,
          },
        ];
  }, [allCards, todayStr, bi]);

  const dueCount = allCards.filter((c) => isCardDue(c, todayStr)).length || 14;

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

  // Fast Card Review rating
  const handleRateCard = (rating: "forget" | "medium" | "master") => {
    if (rating === "master") {
      addCoins(10);
    } else if (rating === "medium") {
      addCoins(5);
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

  // Compute deck stats for Section 5
  const ieltsDeck = decks.find((d) => d.id === "ielts-core-2000");
  const thptDeck = decks.find((d) => d.id === "thpt-quoc-gia");
  const toeicDeck = decks.find((d) => d.id === "toeic-990");

  const getDeckStats = (deck: typeof ieltsDeck, defaultNew: number, defaultLearning: number, defaultMastered: number) => {
    if (!deck || deck.cards.length === 0) {
      const total = defaultNew + defaultLearning + defaultMastered;
      const progress = Math.round((defaultMastered / total) * 1000) / 10;
      return {
        newWords: defaultNew,
        learningWords: defaultLearning,
        masteredWords: defaultMastered,
        total,
        progress,
        deckId: deck?.id || "ielts-core-2000",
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

  const ieltsStats = getDeckStats(ieltsDeck, 420, 310, 1270);
  const thptStats = getDeckStats(thptDeck, 150, 240, 850);
  const toeicStats = getDeckStats(toeicDeck, 600, 180, 320);

  return (
    <div className="flex flex-col w-full">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO IMPACT (WISE-STYLE ULTRA BOLD HERO) */}
      {/* ========================================================================= */}
      <section className="w-full bg-primary-container text-accent-forest relative overflow-hidden py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-margin">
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
                        {bi(
                          "Words due for review today",
                          "Từ vựng đến hạn ôn tập hôm nay"
                        )}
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
                      href="/study/srs"
                    >
                      <span>
                        {bi(`Start Review (${dueCount} words)`, `Bắt đầu ôn tập (${dueCount} từ)`)}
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
                    <div className="font-headline-md text-headline-md font-bold text-accent-forest">20s</div>
                    <div className="font-label-sm text-label-sm text-accent-forest/70 uppercase">
                      {bi("Avg. reflex speed", "Tốc độ phản xạ TB")}
                    </div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md font-bold text-accent-forest">96.4%</div>
                    <div className="font-label-sm text-label-sm text-accent-forest/70 uppercase">
                      {bi("30-day retention", "Tỷ lệ nhớ 30 ngày")}
                    </div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md font-bold text-accent-forest">
                      {bi("+50 Coins", "+50 Xu")}
                    </div>
                    <div className="font-label-sm text-label-sm text-accent-forest/70 uppercase">
                      {bi("Completion bonus", "Thưởng hoàn thành")}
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
                <div className="relative bg-surface-card rounded-2xl p-6 sm:p-7 shadow-[0_20px_40px_-15px_rgba(22,51,0,0.18)] border border-hairline-border text-on-surface z-10 transition-all duration-200">
                  {/* Card Header */}
                  <div className="flex items-center justify-between pb-3.5 border-b border-surface-subtle">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-accent-electric animate-pulse" />
                      <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted font-bold">
                        {bi("SRS Focus Card", "Thẻ trọng tâm SRS")}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-primary-container/70 text-accent-forest font-label-sm text-[11px] font-extrabold">
                        {bi(
                          `Card ${(activeCardIndex % dueCards.length) + 1} / ${dueCards.length}`,
                          `Thẻ ${(activeCardIndex % dueCards.length) + 1} / ${dueCards.length}`
                        )}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-surface-subtle text-accent-forest font-label-md text-label-md font-bold">
                      {currentActiveCard?.cefrLevel ? `${currentActiveCard.cefrLevel} • Academic` : "C1 • Academic"}
                    </span>
                  </div>

                  {/* Target Word Block */}
                  <div className="py-5 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display-lg text-display-lg text-accent-forest tracking-tight">
                        {currentActiveCard?.word || "ubiquitous"}
                      </h3>
                      <button
                        aria-label={bi("Pronounce", "Phát âm")}
                        onClick={() => handlePronounce(currentActiveCard?.word || "ubiquitous")}
                        className={`w-11 h-11 rounded-full bg-surface-subtle hover:bg-primary-container text-accent-forest flex items-center justify-center transition-colors active:scale-95 shadow-sm cursor-pointer ${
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
                    <div className="flex items-center justify-between text-label-sm font-label-sm text-text-muted">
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
                  <div className="grid grid-cols-3 gap-2 mt-5">
                    <button
                      onClick={() => handleRateCard("forget")}
                      className="py-2.5 px-2 rounded-full bg-error-container hover:bg-error/20 text-on-error-container font-label-md text-label-md font-bold transition-all active:scale-[0.98] text-center cursor-pointer"
                      type="button"
                    >
                      {bi("Forgot (1d)", "Quên (1 ngày)")}
                    </button>
                    <button
                      onClick={() => handleRateCard("medium")}
                      className="py-2.5 px-2 rounded-full bg-surface-subtle hover:bg-surface-variant text-on-surface font-label-md text-label-md font-bold transition-all active:scale-[0.98] text-center cursor-pointer"
                      type="button"
                    >
                      {bi("Good (3d)", "Nhớ vừa (3 ngày)")}
                    </button>
                    <button
                      onClick={() => handleRateCard("master")}
                      className="py-2.5 px-2 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-md text-label-md font-bold transition-all active:scale-[0.98] text-center shadow-sm cursor-pointer"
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
        <div className="max-w-[1280px] mx-auto px-margin">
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

              {/* Weekly Pills */}
              <div className="flex items-center justify-between pt-4 border-t border-surface-subtle">
                {[
                  { day: bi("Mon", "T2"), done: true, today: false },
                  { day: bi("Tue", "T3"), done: true, today: false },
                  { day: bi("Wed", "T4"), done: true, today: false },
                  { day: bi("Thu", "T5"), done: true, today: false },
                  { day: bi("Fri", "T6"), done: true, today: true },
                  { day: bi("Sat", "T7"), done: false, today: false },
                  { day: bi("Sun", "CN"), done: false, today: false },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1">
                    <span
                      className={`font-label-sm text-label-sm ${
                        item.today ? "font-bold text-accent-forest" : "text-text-muted"
                      }`}
                    >
                      {item.day}
                    </span>
                    {item.today ? (
                      <div className="w-8 h-8 rounded-full bg-accent-electric text-accent-forest font-bold flex items-center justify-center text-[13px] shadow">
                        ✓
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
                ))}
              </div>
            </div>

            {/* Intuitive 30-Day Calendar Heatmap Grid (Wise Calendar Matrix) */}
            <div className="md:col-span-8 bg-surface-card rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div className="flex flex-col gap-5">
                {/* Header with Title & KPI Trend Badge + Legend */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-surface-subtle">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                      <span className="font-label-md text-label-md uppercase tracking-wider text-text-muted">
                        {bi("30-Day Review & Activity Log", "Nhật ký ôn tập & Hoạt động 30 ngày")}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-3 mt-1 flex-wrap">
                      <h4 className="font-headline-md text-headline-md text-accent-forest font-extrabold">
                        {bi("This month:", "Tháng này:")}{" "}
                        <span className="text-primary">{bi("642 words", "642 từ")}</span>
                      </h4>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold">
                        <span className="material-symbols-outlined text-[14px]">trending_up</span>
                        {bi("+18.4% vs last month", "+18.4% so với tháng trước")}
                      </span>
                    </div>
                  </div>

                  {/* Clear 4-level scale legend */}
                  <div className="flex items-center gap-3 self-start lg:self-auto bg-surface-subtle/70 px-3.5 py-1.5 rounded-full border border-hairline-border text-[11px] font-medium text-text-muted">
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
                  <div className="min-w-[560px] bg-surface-canvas/90 p-4 rounded-xl border border-hairline-border flex flex-col gap-2.5">
                    {/* Weekday Column Headers */}
                    <div className="grid grid-cols-7 gap-2 text-center text-label-sm font-bold text-text-muted uppercase tracking-wider pb-1 border-b border-hairline-border/60">
                      <div>{bi("Mon", "T2")}</div>
                      <div>{bi("Tue", "T3")}</div>
                      <div>{bi("Wed", "T4")}</div>
                      <div>{bi("Thu", "T5")}</div>
                      <div className="text-primary font-extrabold">{bi("Fri", "T6")}</div>
                      <div>{bi("Sat", "T7")}</div>
                      <div>{bi("Sun", "CN")}</div>
                    </div>

                    {/* Calendar Days Grid (30 Days) */}
                    <div className="grid grid-cols-7 gap-2">
                      {/* Tuần 1: Ngày 1 - 7 */}
                      <div className="h-11 rounded-lg bg-secondary-fixed hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 1: 8 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">1</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">8</span>
                      </div>
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 2: 18 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">2</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">18</span>
                      </div>
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 3: 28 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">3</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">28</span>
                      </div>
                      <div className="h-11 rounded-lg bg-surface-subtle hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer border border-hairline-border" title="Ngày 4: 0 từ (Nghỉ)">
                        <span className="text-[10px] font-medium text-text-muted">4</span>
                        <span className="text-[11px] font-bold text-text-muted/60 text-right">-</span>
                      </div>
                      <div className="h-11 rounded-lg bg-secondary-fixed hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 5: 15 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">5</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">15</span>
                      </div>
                      <div className="h-11 rounded-lg bg-accent-forest hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-sm" title="Ngày 6: 32 từ">
                        <span className="text-[10px] font-bold text-on-primary/70">6</span>
                        <span className="text-[11px] font-extrabold text-primary-container text-right">32</span>
                      </div>
                      <div className="h-11 rounded-lg bg-accent-forest hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-sm" title="Ngày 7: 48 từ (Kỷ lục)">
                        <span className="text-[10px] font-bold text-on-primary/70">7</span>
                        <span className="text-[11px] font-extrabold text-accent-electric text-right">48</span>
                      </div>

                      {/* Tuần 2: Ngày 8 - 14 */}
                      <div className="h-11 rounded-lg bg-secondary-fixed hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 8: 9 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">8</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">9</span>
                      </div>
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 9: 25 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">9</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">25</span>
                      </div>
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 10: 20 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">10</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">20</span>
                      </div>
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 11: 19 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">11</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">19</span>
                      </div>
                      <div className="h-11 rounded-lg bg-secondary-fixed hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 12: 12 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">12</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">12</span>
                      </div>
                      <div className="h-11 rounded-lg bg-accent-forest hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-sm" title="Ngày 13: 38 từ">
                        <span className="text-[10px] font-bold text-on-primary/70">13</span>
                        <span className="text-[11px] font-extrabold text-primary-container text-right">38</span>
                      </div>
                      <div className="h-11 rounded-lg bg-surface-subtle hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer border border-hairline-border" title="Ngày 14: 0 từ">
                        <span className="text-[10px] font-medium text-text-muted">14</span>
                        <span className="text-[11px] font-bold text-text-muted/60 text-right">-</span>
                      </div>

                      {/* Tuần 3: Ngày 15 - 21 */}
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 15: 22 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">15</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">22</span>
                      </div>
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 16: 28 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">16</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">28</span>
                      </div>
                      <div className="h-11 rounded-lg bg-accent-forest hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-sm" title="Ngày 17: 42 từ">
                        <span className="text-[10px] font-bold text-on-primary/70">17</span>
                        <span className="text-[11px] font-extrabold text-primary-container text-right">42</span>
                      </div>
                      <div className="h-11 rounded-lg bg-secondary-fixed hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 18: 14 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">18</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">14</span>
                      </div>
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 19: 25 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">19</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">25</span>
                      </div>
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 20: 30 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">20</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">30</span>
                      </div>
                      <div className="h-11 rounded-lg bg-secondary-fixed hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 21: 11 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">21</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">11</span>
                      </div>

                      {/* Tuần 4: Ngày 22 - 28 */}
                      <div className="h-11 rounded-lg bg-accent-forest hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-sm" title="Ngày 22: 31 từ">
                        <span className="text-[10px] font-bold text-on-primary/70">22</span>
                        <span className="text-[11px] font-extrabold text-primary-container text-right">31</span>
                      </div>
                      <div className="h-11 rounded-lg bg-secondary-fixed hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 23: 10 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">23</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">10</span>
                      </div>

                      {/* Hôm nay: T6 Ngày 24 (Pulsing ring + nổi bật) */}
                      <div
                        className="h-11 rounded-lg bg-accent-forest p-1.5 flex flex-col justify-between cursor-pointer relative ring-2 ring-accent-electric ring-offset-2 ring-offset-surface-canvas shadow-md transform scale-[1.03] z-10"
                        title={bi("Today: 35 words", "Hôm nay: 35 từ")}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold text-accent-electric">24</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-electric animate-ping" />
                        </div>
                        <div className="flex items-baseline justify-between">
                          <span className="text-[9px] font-bold text-primary-container uppercase tracking-tight">
                            {bi("Now", "Nay")}
                          </span>
                          <span className="text-[11px] font-black text-accent-electric text-right">35</span>
                        </div>
                      </div>

                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 25: 24 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">25</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">24</span>
                      </div>
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 26: 21 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">26</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">21</span>
                      </div>
                      <div className="h-11 rounded-lg bg-primary-container hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer group relative shadow-xs" title="Ngày 27: 26 từ">
                        <span className="text-[10px] font-bold text-accent-forest/70">27</span>
                        <span className="text-[11px] font-extrabold text-accent-forest text-right">26</span>
                      </div>
                      <div className="h-11 rounded-lg bg-surface-subtle hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer border border-hairline-border" title="Ngày 28: Kế hoạch 14 từ">
                        <span className="text-[10px] font-medium text-text-muted">28</span>
                        <span className="text-[11px] font-bold text-text-muted/60 text-right">--</span>
                      </div>

                      {/* Tuần 5: Ngày 29 - 30 + ô trống cuối tháng */}
                      <div className="h-11 rounded-lg bg-surface-subtle hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer border border-hairline-border" title="Ngày 29: Kế hoạch 18 từ">
                        <span className="text-[10px] font-medium text-text-muted">29</span>
                        <span className="text-[11px] font-bold text-text-muted/60 text-right">--</span>
                      </div>
                      <div className="h-11 rounded-lg bg-surface-subtle hover:scale-105 transition-all p-1.5 flex flex-col justify-between cursor-pointer border border-hairline-border" title="Ngày 30: Kế hoạch 20 từ">
                        <span className="text-[10px] font-medium text-text-muted">30</span>
                        <span className="text-[11px] font-bold text-text-muted/60 text-right">--</span>
                      </div>
                      <div className="h-11 rounded-lg bg-transparent border border-dashed border-hairline-border flex items-center justify-center opacity-30 select-none">
                        <span className="text-[10px] text-text-muted">1</span>
                      </div>
                      <div className="h-11 rounded-lg bg-transparent border border-dashed border-hairline-border flex items-center justify-center opacity-30 select-none">
                        <span className="text-[10px] text-text-muted">2</span>
                      </div>
                      <div className="h-11 rounded-lg bg-transparent border border-dashed border-hairline-border flex items-center justify-center opacity-30 select-none">
                        <span className="text-[10px] text-text-muted">3</span>
                      </div>
                      <div className="h-11 rounded-lg bg-transparent border border-dashed border-hairline-border flex items-center justify-center opacity-30 select-none">
                        <span className="text-[10px] text-text-muted">4</span>
                      </div>
                      <div className="h-11 rounded-lg bg-transparent border border-dashed border-hairline-border flex items-center justify-center opacity-30 select-none">
                        <span className="text-[10px] text-text-muted">5</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Weekly Goal Progress & 3 FinTech Key Metrics */}
                <div className="flex flex-col gap-3 pt-3 border-t border-surface-subtle">
                  {/* Weekly Goal Bar */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">flag</span>
                        <span className="font-label-md text-label-md font-bold text-accent-forest">
                          {bi("Weekly Goal:", "Mục tiêu tuần:")}
                        </span>
                        <span className="font-label-md text-label-md text-text-muted">
                          <strong className="text-accent-forest">150</strong> / {bi("200 words", "200 từ vựng")}
                        </span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm font-bold">
                        {bi("75% completed", "75% hoàn thành")}
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden p-0.5 flex gap-1">
                      <div className="h-full bg-primary rounded-full transition-all" style={{ width: "75%" }} />
                      <div className="h-full bg-outline-variant/30 rounded-full flex-1" />
                    </div>
                  </div>

                  {/* 3 Clear Summary Badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    <div className="bg-surface-canvas p-2.5 rounded-xl border border-hairline-border flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-text-muted">
                        {bi("Monthly words", "Tổng từ tháng")}
                      </span>
                      <span className="font-label-lg text-label-lg font-extrabold text-accent-forest">
                        {bi("642 words", "642 từ")}
                      </span>
                    </div>
                    <div className="bg-surface-canvas p-2.5 rounded-xl border border-hairline-border flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-text-muted">
                        {bi("Streak", "Chuỗi ngày")}
                      </span>
                      <span className="font-label-lg text-label-lg font-extrabold text-error inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">local_fire_department</span>
                        {bi(`${displayStreak} days`, `${displayStreak} ngày`)}
                      </span>
                    </div>
                    <div className="bg-surface-canvas p-2.5 rounded-xl border border-hairline-border flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-text-muted">
                        {bi("Retention rate", "Tỷ lệ nhớ")}
                      </span>
                      <span className="font-label-lg text-label-lg font-extrabold text-primary">91.2%</span>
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
        <div className="max-w-[1280px] mx-auto px-margin">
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
        <div className="max-w-[1280px] mx-auto px-margin">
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
            <div className="bg-surface-canvas rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-4 min-w-[280px]">
                <div className="w-14 h-14 rounded-2xl bg-accent-forest text-primary-container flex items-center justify-center font-bold font-headline-sm text-headline-sm">
                  IELTS
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                      IELTS Academic 2000
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm font-bold">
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
            <div className="bg-surface-canvas rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-4 min-w-[280px]">
                <div className="w-14 h-14 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-bold font-headline-sm text-headline-sm">
                  {bi("EXAM", "THPT")}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                      {bi("National High School Exam 2026", "THPT Quốc Gia 2026")}
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold">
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
            <div className="bg-surface-canvas rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-4 min-w-[280px]">
                <div className="w-14 h-14 rounded-2xl bg-secondary text-on-secondary flex items-center justify-center font-bold font-headline-sm text-headline-sm">
                  TOEIC
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                      TOEIC 990 Economy
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold">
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
        <div className="max-w-[1280px] mx-auto px-margin text-center flex flex-col items-center gap-6">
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
              href={getProtectedHref("/study/srs")}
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
