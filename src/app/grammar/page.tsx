"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useGameStore } from "@/lib/store/use-game-store";
import curriculumIndex from "@/data/grammar-curriculum-index.json";
import {
  cleanUnitTitle,
  cleanSectionTitle,
  parseQuestionPrompt,
  isAnswerCorrect,
  normalizeAnswer,
} from "@/lib/grammar-utils";

interface BookSummary {
  id: string;
  trackId: "co-ban" | "destination" | "luyen-thi";
  trackName: string;
  title: string;
  description: string;
  levelBadge: string;
  totalUnits: number;
  totalExercises: number;
  units: {
    id: string;
    unitNumber: number;
    title: string;
    cefrLevel: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
    exercisesCount: number;
    sectionCount?: number;
    sectionsSummary?: { id: string; title: string; order: number; badgeColor?: string }[];
  }[];
}

interface GrammarSection {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  badgeColor?: "indigo" | "emerald" | "amber" | "rose" | "cyan";
  formulas: { form: string; structure: string; note?: string }[];
  usageRules: { ruleTitle: string; description: string; example: { en: string; vi: string } }[];
  signalWords: { keywords: string[]; note?: string };
  specialNotes?: string[];
  bilingualExamples: { en: string; vi: string; highlightWord?: string }[];
}

interface GrammarExercise {
  id: string;
  questionNumber: number;
  type: "multiple_choice" | "fill_in_blank" | "error_identification" | "rewrite";
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  signalHighlight?: string;
  rewardCoins: number;
}

interface GrammarUnit {
  id: string;
  unitNumber: number;
  title: string;
  cefrLevel: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  grammarSections: GrammarSection[];
  exercises: GrammarExercise[];
}

export default function GrammarPage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-text-muted">Đang tải Thư viện Ngữ pháp...</div>}>
      <GrammarPageContent />
    </React.Suspense>
  );
}

function GrammarPageContent() {
  const searchParams = useSearchParams();
  const { addCoins } = useGameStore();

  const allBooks = React.useMemo(() => curriculumIndex.books as BookSummary[], []);

  // Filter State: 'all' | 'basic' | 'destination' | 'test-prep'
  const [selectedCategory, setSelectedCategory] = React.useState<"all" | "basic" | "destination" | "test-prep">("all");
  const [searchQuery, setSearchQuery] = React.useState<string>("");

  // Navigation states for deep drilling into a book's units & exercises
  const initialBookParam = searchParams.get("book") || searchParams.get("bookId");
  const initialUnitParam = searchParams.get("unit") || searchParams.get("unitId");

  const [activeBookId, setActiveBookId] = React.useState<string | null>(initialBookParam || null);
  const [activeUnitId, setActiveUnitId] = React.useState<string | null>(initialUnitParam || null);

  // Sync state with URL params
  React.useEffect(() => {
    const bookParam = searchParams.get("book") || searchParams.get("bookId");
    const unitParam = searchParams.get("unit") || searchParams.get("unitId");
    if (unitParam) {
      setActiveUnitId(unitParam);
      if (bookParam) {
        setActiveBookId(bookParam);
      } else {
        const found = allBooks.find((b) => b.units.some((u) => u.id === unitParam));
        if (found) setActiveBookId(found.id);
      }
    } else if (bookParam) {
      setActiveBookId(bookParam);
      setActiveUnitId(null);
    } else {
      setActiveBookId(null);
      setActiveUnitId(null);
    }
  }, [searchParams, allBooks]);

  const updateUrlParams = (bookId: string | null, unitId: string | null) => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (bookId) params.set("book", bookId);
    if (unitId) params.set("unit", unitId);
    const newQuery = params.toString();
    const newUrl = newQuery ? `/grammar?${newQuery}` : "/grammar";
    window.history.pushState({}, "", newUrl);
  };

  const handleSelectBook = (bookId: string) => {
    setActiveBookId(bookId);
    setActiveUnitId(null);
    updateUrlParams(bookId, null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToCatalog = () => {
    setActiveBookId(null);
    setActiveUnitId(null);
    updateUrlParams(null, null);
  };

  const handleSelectUnit = (unitId: string) => {
    setActiveUnitId(unitId);
    updateUrlParams(activeBookId, unitId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToUnits = () => {
    setActiveUnitId(null);
    updateUrlParams(activeBookId, null);
  };

  // Active book object
  const activeBook = React.useMemo(() => {
    if (!activeBookId) return null;
    return allBooks.find((b) => b.id === activeBookId) || null;
  }, [allBooks, activeBookId]);

  // Unit detail cache for exercise workspace
  const [unitCache, setUnitCache] = React.useState<Record<string, GrammarUnit>>({});
  const [isLoadingUnit, setIsLoadingUnit] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (!activeUnitId) return;
    if (unitCache[activeUnitId]) return;

    let isMounted = true;
    setIsLoadingUnit(true);

    fetch(`/api/grammar?unitId=${encodeURIComponent(activeUnitId)}`, {
      headers: { "ngrok-skip-browser-warning": "true" },
    })
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data.success && data.unit) {
          setUnitCache((prev) => ({
            ...prev,
            [activeUnitId]: data.unit,
          }));
        }
      })
      .catch((err) => {
        console.error("Failed to load unit details:", err);
      })
      .finally(() => {
        if (isMounted) setIsLoadingUnit(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeUnitId, unitCache]);

  const currentUnit = activeUnitId ? unitCache[activeUnitId] || null : null;

  // Workspace practice state
  const [userAnswers, setUserAnswers] = React.useState<Record<string, string>>({});
  const [checkedAnswers, setCheckedAnswers] = React.useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = React.useState<"theory" | "exercises">("theory");

  // Filter 7 books by category & search query
  const filteredCards = React.useMemo(() => {
    return [
      {
        id: "bo-ngu-phap-co-ban",
        category: "basic",
        levelBadge: "Level A1 - B1",
        badgeBg: "bg-secondary-container",
        tag: "Căn bản",
        title: "Bộ Ngữ Pháp Cơ Bản",
        desc: "Nền tảng 12 thì cốt lõi, từ loại căn bản, cấu trúc câu đơn và câu ghép cho người bắt đầu hoặc mất gốc tiếng Anh.",
        unitsCount: "30 Units",
        exerciseCount: "1,080 bài",
        featureIcon: "check_circle",
        featureText: "Phương pháp trực quan",
        inverted: false,
      },
      {
        id: "grammar-in-use",
        category: "basic",
        levelBadge: "Level A2 - B2",
        badgeBg: "bg-primary-container",
        tag: "Cambridge Best-seller",
        title: "English Grammar in Use",
        desc: "Tác giả Raymond Murphy. Bộ cẩm nang huyền thoại toàn diện về ngữ pháp thực dụng, chuẩn văn phong đời sống và công sở.",
        unitsCount: "115 Units",
        exerciseCount: "3,031 bài",
        featureIcon: "star",
        featureText: "Ấn bản số hóa độc quyền",
        inverted: false,
      },
      {
        id: "destination-b1",
        category: "destination",
        levelBadge: "Level B1",
        badgeBg: "bg-secondary-container",
        tag: "Cambridge PET & B1",
        title: "Destination B1",
        desc: "Ngữ pháp và từ vựng chuyển tiếp chuẩn bị cho kỳ thi Cambridge Preliminary (PET) và nền tảng B1 trung cấp.",
        unitsCount: "28 Units",
        exerciseCount: "1,167 bài",
        featureIcon: "tune",
        featureText: "Kèm bài test sau 3 unit",
        inverted: false,
      },
      {
        id: "destination-b2",
        category: "destination",
        levelBadge: "Level B2",
        badgeBg: "bg-primary-container",
        tag: "FCE & IELTS 5.5 - 6.5",
        title: "Destination B2",
        desc: "Tập trung cấu trúc trung cao cấp: mệnh đề quan hệ, thể bị động nâng cao, cụm động từ và đảo ngữ thường gặp trong FCE.",
        unitsCount: "14 Units",
        exerciseCount: "1,301 bài",
        featureIcon: "bolt",
        featureText: "Chuyên sâu từ loại & collocations",
        inverted: false,
      },
      {
        id: "destination-c1-c2",
        category: "destination",
        levelBadge: "Level C1 - C2",
        badgeBg: "bg-accent-electric text-accent-forest",
        tag: "CAE & C2 Proficiency",
        title: "Destination C1 & C2",
        desc: "Đỉnh cao ngữ pháp học thuật, đảo ngữ phức hợp, câu điều kiện hỗn hợp và biến thể văn phong nghị luận tinh tế.",
        unitsCount: "13 Units",
        exerciseCount: "1,373 bài",
        featureIcon: "diamond",
        featureText: "Mức độ cao nhất",
        inverted: true,
      },
      {
        id: "ngu-phap-toeic",
        category: "test-prep",
        levelBadge: "Level TOEIC 550 - 850+",
        badgeBg: "bg-surface-subtle",
        tag: "ETS Format",
        title: "Ngữ pháp TOEIC (Part 5 & 6)",
        desc: "Kỹ xảo nhận diện đáp án siêu tốc trong 15 giây/câu: từ loại, liên từ, giới từ, đại từ quan hệ và rút gọn mệnh đề.",
        unitsCount: "46 Units",
        exerciseCount: "2,300 bài",
        featureIcon: "timer",
        featureText: "Tối ưu hóa tốc độ làm bài",
        inverted: false,
      },
      {
        id: "ngu-phap-ielts-thpt",
        category: "test-prep",
        levelBadge: "Level IELTS 6.5 - 8.0+",
        badgeBg: "bg-secondary-container",
        tag: "Grammatical Range & Accuracy",
        title: "Ngữ pháp IELTS & Học thuật",
        desc: "Chuyên biệt cho tiêu chí GRA trong Writing Task 1, Task 2 và Speaking: cấu trúc phức, danh từ hóa, mệnh đề phân từ.",
        unitsCount: "40 Units",
        exerciseCount: "800 bài",
        featureIcon: "edit_note",
        featureText: "Chấm chữa lỗi sai tự động",
        inverted: false,
      },
    ].filter((item) => {
      const matchCat = selectedCategory === "all" || item.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="flex flex-col w-full">
      {/* ========================================================================= */}
      {/* 1. MAIN CATALOG VIEW (When no book is selected) */}
      {/* ========================================================================= */}
      {!activeBook && !activeUnitId && (
        <>
          {/* WISE-INSPIRED HERO BLOCK (Electric Lime & Deep Forest) */}
          <section className="w-full bg-primary-container text-accent-forest py-space-xl relative overflow-hidden">
            <div className="max-w-[1280px] mx-auto px-margin">
              {/* Main Headline & Quick Stats Metric (Wise High-Velocity Typography) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
                <div className="lg:col-span-8 space-y-space-sm">
                  <h1 className="font-display-xl text-display-xl font-extrabold tracking-tight text-accent-forest leading-[1.05]">
                    Thư viện Ngữ pháp Chuẩn hóa
                  </h1>
                  <p className="font-body-lg text-body-lg text-accent-forest/80 max-w-2xl">
                    Học ngữ pháp dứt khoát như cách tính toán tỷ giá fintech: không lý thuyết rườm rà, tập trung thực chiến 200+ units bài tập đa tầng, giải thích bản chất tức thì.
                  </p>
                </div>
              </div>

              {/* Quick Fast Search Bar embedded in Hero Bottom */}
              <div className="mt-space-lg pt-space-md">
                <div className="relative w-full max-w-xl">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-[22px]">
                    search
                  </span>
                  <input
                    id="grammar-search-input"
                    className="w-full h-12 pl-12 pr-28 rounded-full bg-surface-card text-accent-forest placeholder:text-text-muted/70 font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-accent-forest shadow-sm"
                    placeholder="Tìm theo chủ điểm ngữ pháp, cấu trúc (Tenses, Conditionals, Inversion...)"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-2 rounded-full bg-accent-forest text-primary-container font-label-md text-label-md font-bold hover:bg-black transition-colors cursor-pointer"
                    type="button"
                  >
                    Tìm kiếm
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* REFERENCE OVERVIEW & STYLISTIC BENCHMARK */}
          <section className="max-w-[1280px] mx-auto px-margin pt-space-lg pb-space-sm w-full" />

          {/* MAIN FILTER CONTROLS & CURRICULUM GRID */}
          <section className="max-w-[1280px] mx-auto px-margin py-space-md w-full">
            {/* Wise Segmented Pill-Toggle Filters */}
            <div className="flex items-center justify-between flex-wrap gap-space-sm pb-space-md">
              <div
                className="flex flex-wrap items-center gap-2 p-1.5 bg-surface-subtle rounded-full max-w-full overflow-x-auto"
                id="filter-container"
              >
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`filter-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg transition-all cursor-pointer ${
                    selectedCategory === "all"
                      ? "active-pill font-bold bg-accent-forest text-surface-card shadow-sm"
                      : "font-medium text-text-muted hover:text-accent-forest bg-transparent"
                  }`}
                  data-category="all"
                  type="button"
                >
                  Tất cả các bộ sách (7)
                </button>
                <button
                  onClick={() => setSelectedCategory("basic")}
                  className={`filter-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg transition-all cursor-pointer ${
                    selectedCategory === "basic"
                      ? "active-pill font-bold bg-accent-forest text-surface-card shadow-sm"
                      : "font-medium text-text-muted hover:text-accent-forest bg-transparent"
                  }`}
                  data-category="basic"
                  type="button"
                >
                  1. Ngữ pháp cơ bản
                </button>
                <button
                  onClick={() => setSelectedCategory("destination")}
                  className={`filter-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg transition-all cursor-pointer ${
                    selectedCategory === "destination"
                      ? "active-pill font-bold bg-accent-forest text-surface-card shadow-sm"
                      : "font-medium text-text-muted hover:text-accent-forest bg-transparent"
                  }`}
                  data-category="destination"
                  type="button"
                >
                  2. Hệ thống Destination B1 - B2 - C1 &amp; C2
                </button>
                <button
                  onClick={() => setSelectedCategory("test-prep")}
                  className={`filter-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg transition-all cursor-pointer ${
                    selectedCategory === "test-prep"
                      ? "active-pill font-bold bg-accent-forest text-surface-card shadow-sm"
                      : "font-medium text-text-muted hover:text-accent-forest bg-transparent"
                  }`}
                  data-category="test-prep"
                  type="button"
                >
                  3. Ngữ pháp luyện thi TOEIC &amp; IELTS
                </button>
              </div>

              {/* Sort / View controls */}
              <div className="flex items-center gap-space-xs text-text-muted font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px] text-primary">verified</span>
                <span>Giáo trình đã kiểm định bản quyền</span>
              </div>
            </div>

            {/* CARDS GRID: 7 Wise-Style High-Impact Curriculums */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md mt-space-sm" id="curriculum-grid">
              {filteredCards.map((card) => {
                if (card.inverted) {
                  return (
                    <div
                      key={card.id}
                      className="curriculum-card group bg-accent-forest text-on-primary rounded-2xl p-space-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                      data-category={card.category}
                    >
                      <div className="space-y-space-sm">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-electric text-accent-forest font-label-sm text-label-sm font-bold">
                            {card.levelBadge}
                          </span>
                          <span className="text-surface-variant font-label-sm text-label-sm uppercase font-semibold tracking-wider">
                            {card.tag}
                          </span>
                        </div>
                        <div>
                          <h2 className="font-headline-md text-headline-md font-bold text-on-primary group-hover:text-accent-electric transition-colors">
                            {card.title}
                          </h2>
                          <p className="font-body-sm text-body-sm text-surface-variant mt-1">
                            {card.desc}
                          </p>
                        </div>
                        {/* Metrics Metric Bar Inverted */}
                        <div className="pt-space-xs grid grid-cols-2 gap-3 py-3 px-4 rounded-xl bg-inverse-surface">
                          <div>
                            <span className="block font-label-sm text-label-sm text-surface-variant">Khối lượng</span>
                            <span className="font-headline-sm text-headline-sm font-bold text-primary-container">
                              {card.unitsCount}
                            </span>
                          </div>
                          <div>
                            <span className="block font-label-sm text-label-sm text-surface-variant">Bài tập thực hành</span>
                            <span className="font-headline-sm text-headline-sm font-bold text-accent-electric">
                              {card.exerciseCount}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="pt-space-md mt-space-md flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-surface-variant font-label-sm text-label-sm">
                          <span className="material-symbols-outlined text-[16px] text-accent-electric">
                            {card.featureIcon}
                          </span>
                          <span>{card.featureText}</span>
                        </div>
                        <button
                          onClick={() => handleSelectBook(card.id)}
                          className="inline-flex items-center gap-1 font-label-lg text-label-lg font-bold text-accent-electric hover:underline transition-all group-hover:translate-x-1 cursor-pointer"
                          type="button"
                        >
                          <span>Xem danh sách Unit</span>
                          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={card.id}
                    className="curriculum-card group bg-surface-card rounded-2xl p-space-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                    data-category={card.category}
                  >
                    <div className="space-y-space-sm">
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-accent-forest font-label-sm text-label-sm font-bold ${card.badgeBg}`}
                        >
                          {card.levelBadge}
                        </span>
                        <span className="text-text-muted font-label-sm text-label-sm uppercase font-semibold tracking-wider">
                          {card.tag}
                        </span>
                      </div>
                      <div>
                        <h2 className="font-headline-md text-headline-md font-bold text-accent-forest group-hover:text-primary transition-colors">
                          {card.title}
                        </h2>
                        <p className="font-body-sm text-body-sm text-text-muted mt-1">
                          {card.desc}
                        </p>
                      </div>
                      {/* Metrics Metric Bar */}
                      <div className="pt-space-xs grid grid-cols-2 gap-3 py-3 px-4 rounded-xl bg-surface-canvas">
                        <div>
                          <span className="block font-label-sm text-label-sm text-text-muted">Khối lượng</span>
                          <span className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                            {card.unitsCount}
                          </span>
                        </div>
                        <div>
                          <span className="block font-label-sm text-label-sm text-text-muted">Bài tập thực hành</span>
                          <span className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                            {card.exerciseCount}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="pt-space-md mt-space-md flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-text-muted font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[16px] text-tertiary">
                          {card.featureIcon}
                        </span>
                        <span>{card.featureText}</span>
                      </div>
                      <button
                        onClick={() => handleSelectBook(card.id)}
                        className="inline-flex items-center gap-1 font-label-lg text-label-lg font-bold text-accent-forest group-hover:text-primary transition-all group-hover:translate-x-1 cursor-pointer"
                        type="button"
                      >
                        <span>Xem danh sách Unit</span>
                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* WISE-STYLE HOW IT WORKS / COMPARISON BANNER */}
          <section className="max-w-[1280px] mx-auto px-margin py-space-xl w-full">
            <div className="bg-surface-card rounded-2xl p-space-xl shadow-sm">
              <div className="text-center max-w-2xl mx-auto mb-space-lg">
                <span className="font-label-sm text-label-sm text-primary font-bold tracking-widest uppercase">
                  Phương pháp tiếp cận tốc độ cao
                </span>
                <h2 className="font-headline-lg text-headline-lg font-bold text-accent-forest mt-1">
                  Học ngữ pháp trực diện, dứt điểm lỗi sai với&nbsp; 3 tips
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
                {/* Step 1 */}
                <div className="p-space-md rounded-xl bg-surface-canvas flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full bg-accent-forest text-primary-container font-headline-sm text-headline-sm font-bold flex items-center justify-center mb-space-sm">
                      1
                    </div>
                    <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest mb-2">
                      Quy nạp ngữ pháp
                    </h3>
                    <p className="font-body-sm text-body-sm text-text-muted">
                      Đọc 2-3 câu ví dụ thực tế và tự suy ra công thức tổng quát trước khi xem giải thích ngữ pháp chính thống.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 flex items-center text-primary font-label-md text-label-md font-bold">
                    <span>Tiết kiệm 65% thời gian ghi nhớ</span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-space-md rounded-xl bg-surface-canvas flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full bg-accent-forest text-primary-container font-headline-sm text-headline-sm font-bold flex items-center justify-center mb-space-sm">
                      2
                    </div>
                    <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest mb-2">
                      Thực hành đa dạng
                    </h3>
                    <p className="font-body-sm text-body-sm text-text-muted">
                      Hệ thống 10,000+ bài tập phân hóa: điền từ, sửa lỗi sai, viết lại câu và chọn đáp án trắc nghiệm với giải thích chi tiết.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 flex items-center text-primary font-label-md text-label-md font-bold">
                    <span>Phản hồi kết quả từng miligiây</span>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-space-md rounded-xl bg-surface-canvas flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-full bg-primary text-on-primary font-headline-sm text-headline-sm font-bold flex items-center justify-center mb-space-sm">
                      3
                    </div>
                    <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest mb-2">
                      Lặp lại ngắt quãng (SRS)
                    </h3>
                    <p className="font-body-sm text-body-sm text-text-muted">
                      Chăm chỉ ôn luyện bài tập ngữ pháp ngắt quãng sẽ đem lại hiệu quả lâu dài.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 flex items-center text-primary font-label-md text-label-md font-bold">
                    <span>Khắc sâu trí nhớ dài hạn</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM CONVERSION CTA BANNER (Wise Big Pill Action) */}
          <section className="max-w-[1280px] mx-auto px-margin pb-space-xl w-full">
            <div className="bg-accent-forest rounded-3xl p-space-xl text-on-primary relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-space-lg">
              <div className="relative z-10 max-w-xl space-y-space-sm">
                <h2 className="font-headline-lg text-headline-lg font-bold text-on-primary">
                  Chưa rõ trình độ ngữ pháp của bản thân?
                </h2>
                <p className="font-body-md text-body-md text-surface-variant">
                  Làm bài kiểm tra đánh giá năng lực 25 câu trong 12 phút để hệ thống gợi ý chính xác bộ giáo trình và unit phù hợp nhất cho bạn.
                </p>
              </div>
              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-space-sm">
                <Link
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest font-label-lg text-label-lg font-bold transition-all shadow-md active:scale-95 text-center"
                  href="/study/games?mode=quiz"
                >
                  Làm bài Test miễn phí
                </Link>
                <Link
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-surface-card/10 hover:bg-surface-card/20 text-on-primary font-label-lg text-label-lg font-semibold transition-colors text-center"
                  href="/decks"
                >
                  Xem bảng CEFR
                </Link>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ========================================================================= */}
      {/* 2. UNIT SELECTION VIEW (When a book is selected) */}
      {/* ========================================================================= */}
      {activeBook && !activeUnitId && (
        <div className="w-full max-w-[1280px] mx-auto px-margin py-8 md:py-12 space-y-8 animate-in fade-in-0 duration-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-hairline-border">
            <div className="space-y-2">
              <button
                onClick={handleBackToCatalog}
                className="inline-flex items-center gap-1.5 text-label-md font-bold text-primary hover:text-accent-forest transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                <span>Quay lại Thư viện giáo trình</span>
              </button>
              <h1 className="font-display-lg text-display-lg font-extrabold text-accent-forest tracking-tight">
                {activeBook.title}
              </h1>
              <p className="font-body-md text-body-md text-text-muted max-w-2xl">
                {activeBook.description}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 rounded-full bg-primary-container text-accent-forest font-label-md font-bold">
                {activeBook.totalUnits} Units
              </span>
              <span className="px-4 py-2 rounded-full bg-surface-subtle text-accent-forest font-label-md font-bold">
                {activeBook.totalExercises} Bài tập
              </span>
            </div>
          </div>

          {/* Unit Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeBook.units.map((unit) => (
              <div
                key={unit.id}
                onClick={() => handleSelectUnit(unit.id)}
                className="p-5 rounded-2xl bg-surface-card hover:bg-surface-subtle/60 border border-hairline-border shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-accent-forest font-label-sm font-bold">
                      Unit {unit.unitNumber}
                    </span>
                    <span className="text-label-sm font-semibold text-text-muted">
                      {unit.cefrLevel}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest group-hover:text-primary transition-colors">
                    {cleanUnitTitle(unit.title)}
                  </h3>
                </div>
                <div className="mt-4 pt-3 border-t border-hairline-border flex items-center justify-between text-label-sm text-text-muted font-medium">
                  <span>{unit.exercisesCount} bài tập</span>
                  <span className="text-primary font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Học ngay <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. UNIT STUDY WORKSPACE (When a unit is selected) */}
      {/* ========================================================================= */}
      {activeUnitId && (
        <div className="w-full max-w-[1280px] mx-auto px-margin py-8 space-y-6 animate-in fade-in-0 duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-hairline-border">
            <div>
              <button
                onClick={handleBackToUnits}
                className="inline-flex items-center gap-1 text-label-sm font-bold text-primary hover:text-accent-forest transition-colors cursor-pointer mb-2"
              >
                <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                <span>Quay lại danh sách Unit</span>
              </button>
              <h1 className="font-headline-lg text-headline-lg font-bold text-accent-forest">
                {currentUnit ? cleanUnitTitle(currentUnit.title) : "Đang tải nội dung Unit..."}
              </h1>
            </div>

            {/* Tab switch */}
            <div className="flex items-center gap-1 p-1 bg-surface-subtle rounded-full self-start sm:self-auto">
              <button
                onClick={() => setActiveTab("theory")}
                className={`px-5 py-2 rounded-full font-label-md text-label-md font-bold transition-all cursor-pointer ${
                  activeTab === "theory"
                    ? "bg-accent-forest text-surface-card shadow-sm"
                    : "text-text-muted hover:text-accent-forest"
                }`}
              >
                Lý thuyết &amp; Quy tắc
              </button>
              <button
                onClick={() => setActiveTab("exercises")}
                className={`px-5 py-2 rounded-full font-label-md text-label-md font-bold transition-all cursor-pointer ${
                  activeTab === "exercises"
                    ? "bg-accent-forest text-surface-card shadow-sm"
                    : "text-text-muted hover:text-accent-forest"
                }`}
              >
                Bài tập thực hành ({currentUnit?.exercises.length || 0})
              </button>
            </div>
          </div>

          {isLoadingUnit ? (
            <div className="py-20 text-center text-text-muted font-label-lg">
              Đang tải dữ liệu lý thuyết và bài tập...
            </div>
          ) : currentUnit ? (
            activeTab === "theory" ? (
              /* THEORY SECTIONS */
              <div className="space-y-6">
                {currentUnit.grammarSections.map((sec) => (
                  <div
                    key={sec.id}
                    className="p-6 sm:p-8 rounded-3xl bg-surface-card border border-hairline-border shadow-xs space-y-6"
                  >
                    <div>
                      <span className="text-label-sm uppercase font-bold text-primary tracking-wider">
                        Phần {sec.order}
                      </span>
                      <h2 className="font-headline-md text-headline-md font-bold text-accent-forest mt-0.5">
                        {cleanSectionTitle(sec.title)}
                      </h2>
                      {sec.subtitle && (
                        <p className="font-body-sm text-text-muted mt-1">{sec.subtitle}</p>
                      )}
                    </div>

                    {/* Formulas */}
                    {sec.formulas.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="font-label-md font-bold text-accent-forest uppercase tracking-wider">
                          Công thức cốt lõi
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {sec.formulas.map((f, i) => (
                            <div
                              key={i}
                              className="p-3.5 rounded-xl bg-surface-canvas border border-hairline-border"
                            >
                              <div className="font-label-sm font-bold text-primary">{f.form}</div>
                              <div className="font-mono text-sm font-bold text-accent-forest mt-1">
                                {f.structure}
                              </div>
                              {f.note && (
                                <div className="text-xs text-text-muted mt-1 italic">{f.note}</div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Usage Rules */}
                    {sec.usageRules.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="font-label-md font-bold text-accent-forest uppercase tracking-wider">
                          Cách dùng &amp; Ví dụ thực chiến
                        </h4>
                        <div className="space-y-2.5">
                          {sec.usageRules.map((r, i) => (
                            <div
                              key={i}
                              className="p-4 rounded-xl bg-surface-subtle/50 border border-hairline-border space-y-1"
                            >
                              <div className="font-label-md font-bold text-accent-forest">
                                {r.ruleTitle}
                              </div>
                              <p className="font-body-sm text-text-muted">{r.description}</p>
                              <div className="mt-2 pl-3 border-l-2 border-primary text-xs font-medium text-accent-forest">
                                <div>"{r.example.en}"</div>
                                <div className="text-text-muted italic">{r.example.vi}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              /* EXERCISES */
              <div className="space-y-4">
                {currentUnit.exercises.map((ex, idx) => {
                  const parsed = parseQuestionPrompt(ex.prompt);
                  const isChecked = checkedAnswers[ex.id];
                  const currentAnswer = userAnswers[ex.id] || "";
                  const isCorrect = isChecked && isAnswerCorrect(currentAnswer, ex.correctAnswer);

                  return (
                    <div
                      key={ex.id}
                      className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-hairline-border shadow-xs space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-label-sm font-bold text-accent-forest px-2.5 py-0.5 rounded-full bg-surface-subtle">
                          Câu {idx + 1}
                        </span>
                        <span className="font-label-sm font-bold text-secondary">
                          +{ex.rewardCoins || 10} Xu
                        </span>
                      </div>

                      <div className="font-body-md text-accent-forest font-semibold">
                        {parsed.instruction && (
                          <div className="text-xs text-text-muted mb-1 font-normal">
                            {parsed.instruction}
                            {parsed.hintWord && (
                              <span className="ml-1 text-primary font-bold">({parsed.hintWord})</span>
                            )}
                          </div>
                        )}
                        {parsed.sentence.includes("___") ? (
                          <>
                            {parsed.sentence.split("___")[0]}
                            <span className="inline-block px-3 py-0.5 mx-1.5 rounded-lg bg-surface-subtle border border-hairline-border font-bold text-primary min-w-[60px] text-center">
                              {currentAnswer || "___"}
                            </span>
                            {parsed.sentence.split("___").slice(1).join("___")}
                          </>
                        ) : (
                          <div>{parsed.sentence || ex.prompt}</div>
                        )}
                      </div>

                      {/* Options or text input */}
                      {ex.options && ex.options.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {ex.options.map((opt, oIdx) => {
                            const isSelected = currentAnswer.toLowerCase() === opt.toLowerCase();
                            return (
                              <button
                                key={oIdx}
                                onClick={() => {
                                  setUserAnswers((prev) => ({ ...prev, [ex.id]: opt }));
                                  setCheckedAnswers((prev) => ({ ...prev, [ex.id]: false }));
                                }}
                                className={`p-3 rounded-xl font-label-md text-left transition-all border cursor-pointer ${
                                  isSelected
                                    ? "bg-primary-container border-accent-forest text-accent-forest font-bold"
                                    : "bg-surface-canvas border-hairline-border text-on-surface hover:bg-surface-subtle"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <input
                          type="text"
                          placeholder="Nhập câu trả lời..."
                          value={currentAnswer}
                          onChange={(e) => {
                            setUserAnswers((prev) => ({ ...prev, [ex.id]: e.target.value }));
                            setCheckedAnswers((prev) => ({ ...prev, [ex.id]: false }));
                          }}
                          className="w-full px-4 py-2.5 rounded-xl bg-surface-canvas border border-hairline-border focus:ring-2 focus:ring-accent-forest outline-none text-body-sm"
                        />
                      )}

                      {/* Check Button & Explanation */}
                      <div className="pt-2 flex items-center justify-between">
                        <button
                          onClick={() => {
                            setCheckedAnswers((prev) => ({ ...prev, [ex.id]: true }));
                            if (isAnswerCorrect(currentAnswer, ex.correctAnswer)) {
                              addCoins(ex.rewardCoins || 10);
                            }
                          }}
                          disabled={!currentAnswer.trim()}
                          className="px-6 py-2 rounded-full bg-accent-forest text-primary-container font-label-md font-bold hover:bg-black transition-colors disabled:opacity-40 cursor-pointer"
                        >
                          Kiểm tra
                        </button>

                        {isChecked && (
                          <span
                            className={`font-label-md font-bold flex items-center gap-1 ${
                              isCorrect ? "text-primary" : "text-error"
                            }`}
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              {isCorrect ? "check_circle" : "cancel"}
                            </span>
                            {isCorrect ? "Chính xác! (+10 Xu)" : `Chưa đúng! Đáp án: ${ex.correctAnswer}`}
                          </span>
                        )}
                      </div>

                      {isChecked && ex.explanation && (
                        <div className="p-3.5 rounded-xl bg-surface-subtle text-xs text-text-muted leading-relaxed border border-hairline-border">
                          <strong className="text-accent-forest block mb-1">Giải thích chi tiết:</strong>
                          {ex.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )
          ) : null}
        </div>
      )}
    </div>
  );
}
