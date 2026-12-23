"use client";

import * as React from "react";
import { soundFX } from "@/lib/audio";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { useGameStore } from "@/lib/store/use-game-store";
import { useAuth } from "@/components/auth/auth-provider";
import { getTodayString } from "@/lib/srs-engine";
import { useI18n } from "@/lib/i18n";

interface VocabKey {
  word: string;
  ipa: string;
  pos: string;
  meaning: string;
}

interface BilingualParagraph {
  index: number;
  label: string;
  labelEn: string;
  en: string;
  vi: string;
  vocabKeys: VocabKey[];
}

interface ReadingArticle {
  id: string;
  code: string;
  category: string;
  title: string;
  titleVi: string;
  cefrLevel: string;
  ieltsBand: string;
  source: string;
  date: string;
  dateEn: string;
  lexicalStats: {
    totalWords: number;
    academicPercentage: number;
    readingTimeMinutes: number;
  };
  paragraphs: BilingualParagraph[];
  coreVocab: VocabKey[];
  questions: Array<{
    id: string;
    typeLabel: string;
    typeLabelEn: string;
    locationLabel: string;
    locationLabelEn: string;
    questionText: string;
    questionTextEn: string;
    options: Array<{
      value: string;
      label: string;
      desc?: string;
      descEn?: string;
      matchNote?: string;
      matchNoteEn?: string;
    }>;
    correctValue: string;
    explanation: string;
    explanationEn: string;
  }>;
}

const SAMPLE_ARTICLES: ReadingArticle[] = [
  {
    id: "art-1",
    code: "#IELTS-C1-8842",
    category: "SCIENTIFIC AMERICAN • URBAN ECOLOGY",
    title: "The Silent Rise of Megacities and Urban Biodiversity",
    titleVi: "Sự trỗi dậy thầm lặng của các siêu đô thị và đa dạng sinh học trong lòng thành phố",
    cefrLevel: "C1",
    ieltsBand: "7.5 - 8.5",
    source: "Scientific American Academic Press",
    date: "Xuất bản hôm nay",
    dateEn: "Published today",
    lexicalStats: {
      totalWords: 340,
      academicPercentage: 24,
      readingTimeMinutes: 3,
    },
    paragraphs: [
      {
        index: 1,
        label: "Đoạn 1 • Bối cảnh đô thị hóa",
        labelEn: "Paragraph 1 • Urbanization Context",
        en: "In contemporary demographic studies, urbanization has escalated into an unprecedented global phenomenon. As rural populations migrate toward metropolitan conglomerates, local ecosystems face profound disruptions.",
        vi: "Trong các nghiên cứu nhân khẩu học đương đại, đô thị hóa đã leo thang thành một hiện tượng toàn cầu chưa từng có tiền lệ. Khi các quần thể dân cư nông thôn di cư về các tập đoàn đô thị lớn, các hệ sinh thái địa phương phải đối mặt với những xáo trộn sâu sắc.",
        vocabKeys: [
          { word: "demographic", ipa: "/ˌdem.əˈɡræf.ɪk/", pos: "adj", meaning: "Thuộc về nhân khẩu học" },
          { word: "urbanization", ipa: "/ˌɜː.bən.aɪˈzeɪ.ʃən/", pos: "n", meaning: "Sự đô thị hóa" },
          { word: "escalated", ipa: "/ˈes.kə.leɪt.ɪd/", pos: "v", meaning: "Leo thang, gia tăng đột biến" },
          { word: "unprecedented", ipa: "/ʌnˈpres.ɪ.den.tɪd/", pos: "adj", meaning: "Chưa từng có tiền lệ" },
          { word: "conglomerates", ipa: "/kənˈɡlɒm.ər.əts/", pos: "n", meaning: "Các khối đô thị / tập đoàn hỗn hợp" },
          { word: "profound disruptions", ipa: "/prəˈfaʊnd dɪsˈrʌp.ʃənz/", pos: "phrase", meaning: "Những xáo trộn và biến động sâu sắc" },
        ],
      },
      {
        index: 2,
        label: "Đoạn 2 • Góc nhìn của nhà bảo tồn",
        labelEn: "Paragraph 2 • Conservationists' View",
        en: "However, conservationists argue that cities are not necessarily ecological wastelands. Many metropolitan areas have witnessed resilient wildlife species adapting to engineered infrastructure.",
        vi: "Tuy nhiên, các nhà bảo tồn lập luận rằng các thành phố không nhất thiết phải là những vùng đất hoang tàn sinh thái. Nhiều khu vực đô thị đã chứng kiến các loài động vật hoang dã kiên cường thích nghi với cơ sở hạ tầng nhân tạo.",
        vocabKeys: [
          { word: "conservationists", ipa: "/ˌkɒn.səˈveɪ.ʃən.ɪsts/", pos: "n", meaning: "Các nhà bảo tồn thiên nhiên" },
          { word: "ecological wastelands", ipa: "/ˌiː.kəˈlɒdʒ.ɪ.kəl ˈweɪst.lændz/", pos: "phrase", meaning: "Những vùng đất hoang tàn sinh thái" },
          { word: "resilient", ipa: "/rɪˈzɪl.jənt/", pos: "adj", meaning: "Kiên cường, có khả năng phục hồi nhanh trước khó khăn." },
          { word: "engineered infrastructure", ipa: "/ˌen.dʒɪˈnɪəd ˈɪn.frəˌstrʌk.tʃər/", pos: "phrase", meaning: "Cơ sở hạ tầng nhân tạo kỹ thuật" },
        ],
      },
      {
        index: 3,
        label: "Đoạn 3 • Giải pháp quy hoạch tương lai",
        labelEn: "Paragraph 3 • Future Urban Planning",
        en: "To mitigate detrimental climate impacts, city planners must adopt pragmatic approaches that integrate green corridors into urban architecture.",
        vi: "Để giảm thiểu những tác động khí hậu bất lợi, các nhà quy hoạch thành phố phải áp dụng các cách tiếp cận thực tế, tích hợp các hành lang xanh vào kiến trúc đô thị.",
        vocabKeys: [
          { word: "mitigate detrimental", ipa: "/ˈmɪt.ɪ.ɡeɪt ˌdet.rɪˈmen.təl/", pos: "phrase", meaning: "Giảm nhẹ tác hại tiêu cực" },
          { word: "pragmatic approaches", ipa: "/præɡˈmæt.ɪk əˈprəʊ.tʃɪz/", pos: "phrase", meaning: "Các phương pháp tiếp cận thực tế" },
          { word: "green corridors", ipa: "/ɡriːn ˈkɒr.ɪ.dɔːz/", pos: "n", meaning: "Hành lang xanh sinh thái" },
          { word: "urban architecture", ipa: "/ˈɜː.bən ˈɑː.kɪ.tek.tʃər/", pos: "n", meaning: "Kiến trúc cảnh quan đô thị" },
        ],
      },
    ],
    coreVocab: [
      { word: "resilient", pos: "adj", ipa: "/rɪˈzɪl.jənt/", meaning: "kiên cường, thích nghi" },
      { word: "mitigate", pos: "verb", ipa: "/ˈmɪt.ɪ.ɡeɪt/", meaning: "làm dịu bớt, giảm thiểu" },
      { word: "pragmatic", pos: "adj", ipa: "/præɡˈmæt.ɪk/", meaning: "thực tế, thực dụng" },
      { word: "unprecedented", pos: "adj", ipa: "/ʌnˈpres.ɪ.den.tɪd/", meaning: "chưa từng có tiền lệ" },
      { word: "conglomerate", pos: "noun", ipa: "/kənˈɡlɒm.ər.ət/", meaning: "tập đoàn, khối liên kết" },
    ],
    questions: [
      {
        id: "ielts_q1",
        typeLabel: "DẠNG 1: TFNG",
        typeLabelEn: "TYPE 1: TFNG",
        locationLabel: "Đoạn 2",
        locationLabelEn: "Paragraph 2",
        questionText: "Câu 1: According to paragraph 2, are all metropolitan areas considered ecological wastelands?",
        questionTextEn: "Q1: According to paragraph 2, are all metropolitan areas considered ecological wastelands?",
        options: [
          { value: "TRUE", label: "TRUE", desc: "Thông tin đúng bài đọc", descEn: "Agrees with the passage" },
          { value: "FALSE", label: "FALSE", desc: "Mâu thuẫn với bài đọc", descEn: "Contradicts the passage" },
          { value: "NOT_GIVEN", label: "NOT GIVEN", desc: "Không có thông tin", descEn: "No information provided" },
        ],
        correctValue: "FALSE",
        explanation:
          'Đoạn 2 ghi: "cities are NOT necessarily ecological wastelands" → mâu thuẫn với nhận định "all metropolitan areas are considered wastelands".',
        explanationEn:
          'Paragraph 2 states: "cities are NOT necessarily ecological wastelands", which contradicts the claim that all metropolitan areas are wastelands.',
      },
      {
        id: "ielts_q2",
        typeLabel: "DẠNG 2: MULTIPLE CHOICE",
        typeLabelEn: "TYPE 2: MULTIPLE CHOICE",
        locationLabel: "Đoạn 3",
        locationLabelEn: "Paragraph 3",
        questionText: "Câu 2: What approach should city planners take to lessen environmental damage?",
        questionTextEn: "Q2: What approach should city planners take to lessen environmental damage?",
        options: [
          { value: "A", label: "Abandon existing metropolitan areas completely." },
          {
            value: "B",
            label: "Adopt pragmatic approaches integrating green corridors.",
            matchNote: 'Khớp với "adopt pragmatic approaches that integrate green corridors" (Đoạn 3)',
            matchNoteEn: 'Matches "adopt pragmatic approaches that integrate green corridors" (Paragraph 3)',
          },
          { value: "C", label: "Prohibit all human migration from rural sectors." },
          { value: "D", label: "Increase concrete infrastructure density." },
        ],
        correctValue: "B",
        explanation:
          'Cụm từ "adopt pragmatic approaches that integrate green corridors" tương đồng hoàn toàn với phương án B.',
        explanationEn:
          'The phrase "adopt pragmatic approaches that integrate green corridors" directly matches option B.',
      },
    ],
  },
];

export default function ReadingLabPage() {
  const { bi } = useI18n();
  const { saveWordToSrs } = useSrsSaver();
  const { addCoins, recordDailyActivity } = useGameStore();
  const { syncGamificationDelta, logStudySession } = useAuth();

  // Active article
  const [currentArticleIndex, setCurrentArticleIndex] = React.useState(0);
  const article = SAMPLE_ARTICLES[currentArticleIndex];

  // Translation visibility toggle
  const [showTranslation, setShowTranslation] = React.useState(true);

  // Audio simulation & speech
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [playbackSpeed, setPlaybackSpeed] = React.useState<number>(1.0);
  const [voiceAccent, setVoiceAccent] = React.useState<"UK" | "US">("UK");
  const [waveformHeights, setWaveformHeights] = React.useState<number[]>([12, 20, 8, 24, 16, 20, 12]);

  // Focus reading mode
  const [isFocusMode, setIsFocusMode] = React.useState(false);

  // Toast message
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  // Floating Lexical Tooltip state
  const [activeTooltip, setActiveTooltip] = React.useState<{
    word: string;
    ipa: string;
    pos: string;
    meaning: string;
    top: number;
    left: number;
  } | null>(null);

  // Quiz state
  const [userAnswers, setUserAnswers] = React.useState<Record<string, string>>({
    ielts_q1: "FALSE",
    ielts_q2: "B",
  });
  const [isQuizSubmitted, setIsQuizSubmitted] = React.useState(false);
  const [showExplanation, setShowExplanation] = React.useState(true);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2400);
  };

  // Toggle translation function
  const toggleTranslations = () => {
    soundFX.playClick();
    setShowTranslation((prev) => !prev);
  };

  // Audio Play/Pause simulation
  const togglePlayAudio = () => {
    soundFX.playClick();
    if (isPlaying) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      const textToRead = article.paragraphs.map((p) => p.en).join(" ");
      soundFX.speak(textToRead, voiceAccent === "UK" ? "en-GB" : "en-US", playbackSpeed);
    }
  };

  // Animate waveform bars while playing
  React.useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setWaveformHeights([
        Math.floor(Math.random() * 18) + 6,
        Math.floor(Math.random() * 20) + 8,
        Math.floor(Math.random() * 16) + 6,
        Math.floor(Math.random() * 24) + 10,
        Math.floor(Math.random() * 20) + 8,
        Math.floor(Math.random() * 18) + 6,
        Math.floor(Math.random() * 14) + 6,
      ]);
    }, 180);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Keyboard shortcut listeners: Alt + T (Toggle translation), Space (Play/Pause)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.altKey && (e.key === "t" || e.key === "T")) {
        e.preventDefault();
        toggleTranslations();
      }
      if (e.code === "Space" && e.target === document.body) {
        e.preventDefault();
        togglePlayAudio();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, playbackSpeed, voiceAccent]);

  // Word token click handler
  const handleTokenClick = (
    e: React.MouseEvent,
    vocab: { word: string; ipa: string; pos: string; meaning: string }
  ) => {
    e.stopPropagation();
    soundFX.playClick();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const tooltipWidth = 320;
    const left = Math.min(Math.max(16, rect.left), window.innerWidth - tooltipWidth - 20);
    const top = rect.bottom + 8;

    setActiveTooltip({
      ...vocab,
      top,
      left,
    });
  };

  // Save word to SRS
  const handleSaveToSrs = (word: string, meaning: string, ipa: string) => {
    soundFX.playCorrect();
    saveWordToSrs({
      word,
      meaning,
      phoneticIpa: ipa,
      partOfSpeech: "academic",
      exampleEn: `In contemporary environmental studies, ${word} plays an essential role in understanding modern developments.`,
      exampleVi: `Trong các nghiên cứu môi trường đương đại, ${word} đóng vai trò thiết yếu để thấu hiểu các diễn biến hiện đại.`,
    });
    showToast(bi(`Saved "${word}" to SRS deck (+5 Coins)!`, `Đã lưu "${word}" vào kho SRS (+5 Xu)!`));
    setActiveTooltip(null);
  };

  // Quiz submission
  const handleCheckQuiz = () => {
    soundFX.playGoal();
    const wasSubmitted = isQuizSubmitted;
    setIsQuizSubmitted(true);
    setShowExplanation(true);

    if (!wasSubmitted) {
      const correctCount = article.questions.filter(
        (q) => userAnswers[q.id] === q.correctValue
      ).length;
      const earned = correctCount > 0 ? 15 : 5;
      addCoins(earned);
      recordDailyActivity();
      const store = useGameStore.getState();
      void syncGamificationDelta({
        coinsDelta: earned,
        streakCount: store.currentStreak,
        longestStreak: store.longestStreak,
        lastStudyDate: getTodayString(),
      });
      void logStudySession({
        activity_date: getTodayString(),
        mode: "reading",
        words_reviewed: article.questions.length,
        correct_count: correctCount,
        coins_earned: earned,
        metadata: { articleId: article.id, articleCode: article.code },
      });
    }

    showToast(bi("Reading comprehension quiz submitted (+15 Coins)!", "Đã nộp bài kiểm tra đọc hiểu (+15 Xu)!"));
    const box = document.getElementById("explanation-box");
    if (box) {
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  // Close floating tooltip on outside click
  React.useEffect(() => {
    const handleOutsideClick = () => setActiveTooltip(null);
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  return (
    <div className="flex flex-col w-full selection:bg-primary-container selection:text-accent-forest">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 px-4 py-2.5 rounded-2xl bg-accent-forest text-primary-container font-label-md text-label-md shadow-xl flex items-center gap-2 border border-primary-container/20 animate-in fade-in slide-in-from-top-2">
          <span className="material-symbols-outlined text-[18px]">verified</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div
        className={`max-w-7xl mx-auto px-gutter py-space-lg w-full space-y-space-lg transition-all ${
          isFocusMode ? "fixed inset-0 z-50 max-w-none bg-surface-canvas overflow-y-auto p-6 md:p-12" : ""
        }`}
      >
        {/* ========================================================================= */}
        {/* Top Navigation / Back Breadcrumbs & Controls */}
        {/* ========================================================================= */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-sm flex-wrap">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-forest text-primary-container font-label-sm text-label-sm tracking-widest uppercase font-bold shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-electric animate-pulse"></span>
              READING LAB • C1 ADVANCED
            </div>
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-semibold">
              <span className="material-symbols-outlined text-[15px] text-tertiary">translate</span>
              {bi("EN–VI Parallel Bilingual", "Song ngữ Anh - Việt đối chiếu")}
            </div>
            <span className="px-2.5 py-0.5 rounded-md bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-extrabold tracking-wide">
              IELTS 8.0 ACADEMIC
            </span>
          </div>

          {/* Action Buttons Top Bar */}
          <div className="flex items-center gap-space-xs flex-wrap">
            <button
              id="btn-toggle-translation"
              type="button"
              onClick={toggleTranslations}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-lg text-label-lg font-bold shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" id="eye-icon">
                {showTranslation ? "visibility" : "visibility_off"}
              </span>
              <span id="toggle-label">
                {showTranslation
                  ? bi("Hide Translation", "Ẩn cột dịch nghĩa")
                  : bi("Show Translation", "Hiện cột dịch nghĩa")}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                showToast(bi("Switched to the next academic article!", "Đã chuyển sang bài đọc học thuật tiếp theo!"));
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-card hover:bg-surface-subtle text-on-surface-variant hover:text-accent-forest font-label-lg text-label-lg font-semibold shadow-sm transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">shuffle</span>
              <span className="sm:hidden">{bi("Switch", "Đổi bài")}</span>
              <span className="hidden sm:inline">{bi("Switch Article", "Đổi bài báo khác")}</span>
            </button>

            <button
              type="button"
              title={bi("Share article", "Chia sẻ bài đọc")}
              onClick={() => {
                if (typeof navigator !== "undefined" && navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href);
                }
                showToast(bi("Article link copied to clipboard!", "Đã sao chép liên kết bài đọc vào khay nhớ tạm!"));
              }}
              className="w-10 h-10 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest flex items-center justify-center shadow-sm transition-transform active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">share</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* Header Description Card & Live Metrics */}
        {/* ========================================================================= */}
        <div className="bg-surface-card rounded-2xl p-space-md md:p-space-lg shadow-sm space-y-space-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="font-headline-lg text-headline-lg text-accent-forest tracking-tight">
                  {bi("Bilingual Reading & IELTS Practice", "Đọc báo song ngữ & Luyện đọc IELTS")}
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm font-bold">
                  {article.cefrLevel}
                </span>
              </div>
              <p className="font-body-md text-body-md text-text-muted">
                {bi(
                  "Parallel English–Vietnamese academic articles. Click any highlighted word to look it up and save directly to SRS.",
                  "Bản tin học thuật đối chiếu song song Anh - Việt. Nhấn vào bất kỳ từ nào để tra nghĩa và lưu thẳng vào kho SRS."
                )}
              </p>
            </div>

            {/* Quick Status Pills */}
            <div className="flex items-center gap-2 self-start lg:self-auto">
              <div className="px-3 py-1.5 rounded-full bg-surface-canvas text-accent-forest font-label-sm text-label-sm font-bold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-tertiary">psychology</span>
                SRS Active Spaced Review
              </div>
            </div>
          </div>

          {/* Article Metric Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm pt-space-xs">
            <div className="bg-surface-canvas rounded-xl p-3 flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-surface-card flex items-center justify-center text-primary shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[20px]">menu_book</span>
              </div>
              <div className="min-w-0">
                <div className="font-label-sm text-label-sm text-text-muted">{bi("Total Words", "Tổng số từ")}</div>
                <div className="font-headline-sm text-headline-sm text-accent-forest font-bold">
                  {article.lexicalStats.totalWords}{" "}
                  <span className="font-body-sm text-body-sm text-text-muted font-normal">
                    {bi("words", "từ")}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-surface-canvas rounded-xl p-3 flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-primary-container text-accent-forest flex items-center justify-center shadow-sm shrink-0 font-bold">
                <span className="material-symbols-outlined text-[20px]">analytics</span>
              </div>
              <div className="min-w-0">
                <div className="font-label-sm text-label-sm text-text-muted">{bi("Academic Vocab", "Từ học thuật")}</div>
                <div className="flex flex-wrap items-center gap-1">
                  <span className="font-headline-sm text-headline-sm text-accent-forest font-bold">
                    {article.lexicalStats.academicPercentage}%
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-primary-container font-label-sm text-[10px] text-accent-forest font-bold whitespace-nowrap">
                    C1/C2
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-surface-canvas rounded-xl p-3 flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-surface-card flex items-center justify-center text-secondary shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[20px]">schedule</span>
              </div>
              <div className="min-w-0">
                <div className="font-label-sm text-label-sm text-text-muted">{bi("Reading Time", "Thời gian đọc")}</div>
                <div className="font-headline-sm text-headline-sm text-accent-forest font-bold">
                  {article.lexicalStats.readingTimeMinutes}{" "}
                  <span className="font-body-sm text-body-sm text-text-muted font-normal">
                    {bi("min", "phút")}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-surface-canvas rounded-xl p-3 flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-surface-card flex items-center justify-center text-tertiary shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[20px]">school</span>
              </div>
              <div className="min-w-0">
                <div className="font-label-sm text-label-sm text-text-muted">{bi("IELTS Level", "Cấp độ IELTS")}</div>
                <div className="font-headline-sm text-headline-sm text-accent-forest font-bold">
                  {article.ieltsBand}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* Main Workspace: Asymmetric Two-Column Split (7 Cols / 5 Cols) */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          {/* ===================================================================== */}
          {/* LEFT COLUMN: Bilingual Reader (lg:col-span-7) */}
          {/* ===================================================================== */}
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            {/* Article Card Container */}
            <div className="bg-surface-card rounded-2xl p-space-md sm:p-space-lg shadow-sm space-y-space-md relative overflow-hidden">
              {/* Article Title Header */}
              <div className="space-y-space-xs pb-space-sm border-b border-surface-subtle">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-semibold">
                    {article.category}
                  </span>
                  <span className="text-text-muted text-body-sm">•</span>
                  <span className="font-label-sm text-label-sm text-text-muted">
                    {bi(article.dateEn, article.date)}
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-accent-forest font-bold tracking-tight leading-snug">
                  {article.title}
                </h2>
                {showTranslation && (
                  <div className="font-body-sm text-body-sm text-text-muted italic">
                    {article.titleVi}
                  </div>
                )}
              </div>

              {/* Smart Audio Player Bar */}
              <div className="bg-surface-canvas rounded-2xl p-space-sm flex flex-col sm:flex-row items-center justify-between gap-space-sm shadow-sm">
                <div className="flex items-center gap-space-sm w-full sm:w-auto">
                  <button
                    id="btn-play-audio"
                    type="button"
                    onClick={togglePlayAudio}
                    title={bi("Play audio (Press Space)", "Phát audio (Nhấn Space)")}
                    className="w-11 h-11 rounded-full bg-primary-container hover:bg-accent-electric text-accent-forest flex items-center justify-center shrink-0 shadow-sm transition-transform active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[24px]" id="play-icon">
                      {isPlaying ? "pause" : "play_arrow"}
                    </span>
                  </button>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="font-label-sm text-label-sm font-bold text-accent-forest" id="time-current">
                        {isPlaying ? "01:15" : "00:00"}
                      </span>
                      <span className="text-text-muted text-label-sm">/</span>
                      <span className="font-label-sm text-label-sm text-text-muted">03:20</span>
                    </div>
                    <span className="font-label-sm text-[11px] text-text-muted">
                      {bi(`Oxford Native Voice (${voiceAccent})`, `Giọng đọc bản ngữ Oxford (${voiceAccent})`)}
                    </span>
                  </div>
                </div>

                {/* Mini Visualizer Waves */}
                <div className="hidden sm:flex items-center gap-1 h-6 px-2">
                  {waveformHeights.map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${isPlaying ? h : 6}px` }}
                      className={`audio-waveform-bar w-1 rounded-full transition-all duration-200 ${
                        i % 2 === 0 ? "bg-primary" : i === 4 ? "bg-accent-electric" : "bg-accent-forest"
                      }`}
                    />
                  ))}
                </div>

                {/* Controls: Speed & Accent */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <div className="flex items-center bg-surface-card rounded-full p-0.5 shadow-sm text-accent-forest font-label-sm text-label-sm">
                    {[0.8, 1.0, 1.2].map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => {
                          setPlaybackSpeed(spd);
                          soundFX.playClick();
                        }}
                        className={`px-2.5 py-1 rounded-full font-bold cursor-pointer transition-all ${
                          playbackSpeed === spd
                            ? "bg-primary-container font-bold shadow-sm"
                            : "hover:bg-surface-subtle"
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center bg-surface-card rounded-full p-0.5 shadow-sm text-accent-forest font-label-sm text-label-sm">
                    {(["UK", "US"] as const).map((accent) => (
                      <button
                        key={accent}
                        type="button"
                        onClick={() => {
                          setVoiceAccent(accent);
                          soundFX.playClick();
                        }}
                        className={`px-2.5 py-1 rounded-full font-bold cursor-pointer transition-all ${
                          voiceAccent === accent
                            ? "bg-accent-forest text-primary-container font-bold shadow-sm"
                            : "hover:bg-surface-subtle"
                        }`}
                      >
                        {accent}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Paragraph 1 Container */}
              <div className="p-space-md rounded-2xl bg-surface-canvas/60 hover:bg-surface-canvas transition-colors space-y-space-sm group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-accent-forest text-primary-container font-label-sm text-[11px] font-bold flex items-center justify-center">
                      1
                    </span>
                    <span className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider font-semibold">
                      {bi(article.paragraphs[0].labelEn, article.paragraphs[0].label)}
                    </span>
                  </div>
                  <button
                    type="button"
                    title={bi("Listen to this paragraph", "Nghe riêng đoạn này")}
                    onClick={() => soundFX.speak(article.paragraphs[0].en, voiceAccent === "UK" ? "en-GB" : "en-US", playbackSpeed)}
                    className="text-text-muted hover:text-accent-forest p-1 rounded-full cursor-pointer transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">volume_up</span>
                  </button>
                </div>
                {/* English Content */}
                <p className="font-body-lg text-body-lg text-accent-forest leading-relaxed">
                  In contemporary{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[0].vocabKeys[0])}
                    className="word-token vocab-key"
                    data-ipa="/ˌdem.əˈɡræf.ɪk/"
                    data-mean="Thuộc về nhân khẩu học"
                    data-pos="adj"
                    data-word="demographic"
                  >
                    demographic
                  </span>{" "}
                  studies,{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[0].vocabKeys[1])}
                    className="word-token vocab-key"
                    data-ipa="/ˌɜː.bən.aɪˈzeɪ.ʃən/"
                    data-mean="Sự đô thị hóa"
                    data-pos="n"
                    data-word="urbanization"
                  >
                    urbanization
                  </span>{" "}
                  has{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[0].vocabKeys[2])}
                    className="word-token vocab-key"
                    data-ipa="/ˈes.kə.leɪt.ɪd/"
                    data-mean="Leo thang, gia tăng đột biến"
                    data-pos="v"
                    data-word="escalated"
                  >
                    escalated
                  </span>{" "}
                  into an{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[0].vocabKeys[3])}
                    className="word-token vocab-key"
                    data-ipa="/ʌnˈpres.ɪ.den.tɪd/"
                    data-mean="Chưa từng có tiền lệ"
                    data-pos="adj"
                    data-word="unprecedented"
                  >
                    unprecedented
                  </span>{" "}
                  global phenomenon. As rural populations migrate toward metropolitan{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[0].vocabKeys[4])}
                    className="word-token vocab-key"
                    data-ipa="/kənˈɡlɒm.ər.əts/"
                    data-mean="Các khối đô thị / tập đoàn hỗn hợp"
                    data-pos="n"
                    data-word="conglomerates"
                  >
                    conglomerates
                  </span>
                  , local ecosystems face{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[0].vocabKeys[5])}
                    className="word-token vocab-key"
                    data-ipa="/prəˈfaʊnd dɪsˈrʌp.ʃənz/"
                    data-mean="Những xáo trộn và biến động sâu sắc"
                    data-pos="phrase"
                    data-word="profound disruptions"
                  >
                    profound disruptions
                  </span>
                  .
                </p>
                {/* Vietnamese Translation Row */}
                {showTranslation && (
                  <div className="translation-block pt-space-xs text-text-muted font-body-md text-body-md leading-relaxed border-t border-hairline-border/50 animate-in fade-in">
                    <span className="font-label-sm text-label-sm text-tertiary font-bold mr-1">
                      {bi("TRANSLATION:", "BẢN DỊCH:")}
                    </span>
                    {article.paragraphs[0].vi}
                  </div>
                )}
              </div>

              {/* Paragraph 2 Container (With Floating Lexical Tooltip Active Example) */}
              <div className="p-space-md rounded-2xl bg-surface-canvas/60 hover:bg-surface-canvas transition-colors space-y-space-sm group relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-accent-forest text-primary-container font-label-sm text-[11px] font-bold flex items-center justify-center">
                      2
                    </span>
                    <span className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider font-semibold">
                      {bi(article.paragraphs[1].labelEn, article.paragraphs[1].label)}
                    </span>
                  </div>
                  <button
                    type="button"
                    title={bi("Listen to this paragraph", "Nghe riêng đoạn này")}
                    onClick={() => soundFX.speak(article.paragraphs[1].en, voiceAccent === "UK" ? "en-GB" : "en-US", playbackSpeed)}
                    className="text-text-muted hover:text-accent-forest p-1 rounded-full cursor-pointer transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">volume_up</span>
                  </button>
                </div>
                {/* English Content */}
                <p className="font-body-lg text-body-lg text-accent-forest leading-relaxed">
                  However,{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[1].vocabKeys[0])}
                    className="word-token vocab-key"
                    data-ipa="/ˌkɒn.səˈveɪ.ʃən.ɪsts/"
                    data-mean="Các nhà bảo tồn thiên nhiên"
                    data-pos="n"
                    data-word="conservationists"
                  >
                    conservationists
                  </span>{" "}
                  argue that cities are not necessarily{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[1].vocabKeys[1])}
                    className="word-token vocab-key"
                    data-ipa="/ˌiː.kəˈlɒdʒ.ɪ.kəl ˈweɪst.lændz/"
                    data-mean="Những vùng đất hoang tàn sinh thái"
                    data-pos="phrase"
                    data-word="ecological wastelands"
                  >
                    ecological wastelands
                  </span>
                  . Many metropolitan areas have witnessed{" "}
                  <span
                    id="active-demo-word"
                    onClick={(e) => handleTokenClick(e, article.paragraphs[1].vocabKeys[2])}
                    className="word-token vocab-key bg-accent-electric font-bold text-accent-forest px-1.5 py-0.5 rounded shadow-sm cursor-pointer"
                    data-ipa="/rɪˈzɪl.jənt/"
                    data-mean="Kiên cường, mau hồi phục"
                    data-pos="adj"
                    data-word="resilient"
                  >
                    resilient
                  </span>{" "}
                  wildlife species adapting to{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[1].vocabKeys[3])}
                    className="word-token vocab-key"
                    data-ipa="/ˌen.dʒɪˈnɪəd ˈɪn.frəˌstrʌk.tʃər/"
                    data-mean="Cơ sở hạ tầng nhân tạo kỹ thuật"
                    data-pos="phrase"
                    data-word="engineered infrastructure"
                  >
                    engineered infrastructure
                  </span>
                  .
                </p>

                {/* Vietnamese Translation Row */}
                {showTranslation && (
                  <div className="translation-block pt-space-xs text-text-muted font-body-md text-body-md leading-relaxed border-t border-hairline-border/50 animate-in fade-in">
                    <span className="font-label-sm text-label-sm text-tertiary font-bold mr-1">
                      {bi("TRANSLATION:", "BẢN DỊCH:")}
                    </span>
                    {article.paragraphs[1].vi}
                  </div>
                )}
              </div>

              {/* Paragraph 3 Container */}
              <div className="p-space-md rounded-2xl bg-surface-canvas/60 hover:bg-surface-canvas transition-colors space-y-space-sm group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-accent-forest text-primary-container font-label-sm text-[11px] font-bold flex items-center justify-center">
                      3
                    </span>
                    <span className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider font-semibold">
                      {bi(article.paragraphs[2].labelEn, article.paragraphs[2].label)}
                    </span>
                  </div>
                  <button
                    type="button"
                    title={bi("Listen to this paragraph", "Nghe riêng đoạn này")}
                    onClick={() => soundFX.speak(article.paragraphs[2].en, voiceAccent === "UK" ? "en-GB" : "en-US", playbackSpeed)}
                    className="text-text-muted hover:text-accent-forest p-1 rounded-full cursor-pointer transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">volume_up</span>
                  </button>
                </div>
                {/* English Content */}
                <p className="font-body-lg text-body-lg text-accent-forest leading-relaxed">
                  To{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[2].vocabKeys[0])}
                    className="word-token vocab-key"
                    data-ipa="/ˈmɪt.ɪ.ɡeɪt ˌdet.rɪˈmen.təl/"
                    data-mean="Giảm nhẹ tác hại tiêu cực"
                    data-pos="phrase"
                    data-word="mitigate detrimental"
                  >
                    mitigate detrimental
                  </span>{" "}
                  climate impacts, city planners must adopt{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[2].vocabKeys[1])}
                    className="word-token vocab-key"
                    data-ipa="/præɡˈmæt.ɪk əˈprəʊ.tʃɪz/"
                    data-mean="Các phương pháp tiếp cận thực tế"
                    data-pos="phrase"
                    data-word="pragmatic approaches"
                  >
                    pragmatic approaches
                  </span>{" "}
                  that integrate{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[2].vocabKeys[2])}
                    className="word-token vocab-key"
                    data-ipa="/ɡriːn ˈkɒr.ɪ.dɔːz/"
                    data-mean="Hành lang xanh sinh thái"
                    data-pos="n"
                    data-word="green corridors"
                  >
                    green corridors
                  </span>{" "}
                  into{" "}
                  <span
                    onClick={(e) => handleTokenClick(e, article.paragraphs[2].vocabKeys[3])}
                    className="word-token vocab-key"
                    data-ipa="/ˈɜː.bən ˈɑː.kɪ.tek.tʃər/"
                    data-mean="Kiến trúc cảnh quan đô thị"
                    data-pos="n"
                    data-word="urban architecture"
                  >
                    urban architecture
                  </span>
                  .
                </p>
                {/* Vietnamese Translation Row */}
                {showTranslation && (
                  <div className="translation-block pt-space-xs text-text-muted font-body-md text-body-md leading-relaxed border-t border-hairline-border/50 animate-in fade-in">
                    <span className="font-label-sm text-label-sm text-tertiary font-bold mr-1">
                      {bi("TRANSLATION:", "BẢN DỊCH:")}
                    </span>
                    {article.paragraphs[2].vi}
                  </div>
                )}
              </div>

              {/* Bottom Action within Article */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-text-muted font-body-sm text-body-sm bg-surface-canvas/40 p-3 rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-tertiary">touch_app</span>
                  <span>
                    {bi(
                      "Tap or highlight any vocabulary term to open the instant lookup card",
                      "Chạm hoặc bôi đen bất kỳ từ vựng nào để mở sổ tay tra cứu nâng cao"
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsFocusMode((prev) => !prev);
                    soundFX.playClick();
                  }}
                  className="text-accent-forest font-label-sm text-label-sm font-bold flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <span>
                    {isFocusMode
                      ? bi("Exit Focus Reading", "Thoát chế độ tập trung")
                      : bi("Enable Focus Reading", "Bật chế độ đọc tập trung")}
                  </span>
                  <span className="material-symbols-outlined text-[16px]">
                    {isFocusMode ? "close_fullscreen" : "fullscreen"}
                  </span>
                </button>
              </div>
            </div>

            {/* Quick Lexical Core Highlights (From reading) */}
            <div className="bg-surface-card rounded-2xl p-space-md shadow-sm space-y-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[22px]">bookmarks</span>
                  <h3 className="font-headline-sm text-headline-sm text-accent-forest font-bold">
                    {bi("Key Reading Vocabulary", "Từ vựng trọng tâm bài đọc")}
                  </h3>
                </div>
                <span className="font-label-sm text-label-sm text-text-muted">
                  {bi("Tap icon to quick-save", "Nhấn icon để lưu nhanh")}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {article.coreVocab.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-canvas hover:bg-surface-subtle transition-all cursor-pointer group"
                    onClick={() => soundFX.speak(item.word, voiceAccent === "UK" ? "en-GB" : "en-US")}
                  >
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1">
                        <span className="font-label-lg text-label-lg font-bold text-accent-forest">
                          {item.word}
                        </span>
                        <span className="font-label-sm text-[10px] text-text-muted">{item.pos}</span>
                      </div>
                      <span className="font-label-sm text-[11px] text-text-muted">{item.meaning}</span>
                    </div>
                    <button
                      type="button"
                      title={bi("Save to SRS (+5 Coins)", "Lưu vào SRS (+5 Xu)")}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSaveToSrs(item.word, item.meaning, item.ipa);
                      }}
                      className="w-7 h-7 rounded-full bg-surface-card flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-accent-forest transition-colors shadow-sm cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">bookmark_add</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* RIGHT COLUMN: IELTS Reading Comprehension Quiz (~38% width -> lg:col-span-5) */}
          {/* ===================================================================== */}
          <div className="lg:col-span-5 flex flex-col gap-space-md lg:sticky lg:top-24">
            {/* IELTS Reading Comprehension Quiz Card */}
            <div className="bg-surface-card rounded-2xl p-space-md sm:p-space-lg shadow-sm space-y-space-md">
              {/* Quiz Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-space-sm border-b border-surface-subtle">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 shrink-0 rounded-xl bg-accent-forest flex items-center justify-center text-primary-container shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">help</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-headline-sm text-headline-sm text-accent-forest font-bold leading-tight">
                      {bi("IELTS Comprehension Quiz", "Câu hỏi đọc hiểu IELTS")}
                    </h3>
                    <span className="font-label-sm text-[11px] text-text-muted">
                      {bi("Academic Reading exam format", "Format đề thi Academic Reading")}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <span className="px-2.5 py-1 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm font-extrabold whitespace-nowrap">
                    {bi("2 questions", "2 câu")}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold flex items-center gap-1 whitespace-nowrap">
                    <span className="material-symbols-outlined text-secondary text-[16px]">monetization_on</span>
                    {bi("+15 Coins", "+15 Xu")}
                  </span>
                </div>
              </div>

              {/* IELTS QUESTION 1: TRUE / FALSE / NOT GIVEN */}
              <div className="space-y-space-sm" id="question-1-block">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold">
                      {bi(article.questions[0].typeLabelEn, article.questions[0].typeLabel)}
                    </span>
                    <span className="font-label-sm text-label-sm text-text-muted">
                      {bi(article.questions[0].locationLabelEn, article.questions[0].locationLabel)}
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-accent-forest font-semibold leading-snug">
                    {bi(article.questions[0].questionTextEn, article.questions[0].questionText)}
                  </p>
                </div>
                {/* Radio Options Stack */}
                <div className="space-y-2">
                  {article.questions[0].options.map((opt) => {
                    const isSelected = userAnswers.ielts_q1 === opt.value;
                    return (
                      <label
                        key={opt.value}
                        onClick={() => {
                          setUserAnswers((prev) => ({ ...prev, ielts_q1: opt.value }));
                          soundFX.playClick();
                        }}
                        className={`flex items-center justify-between p-3.5 rounded-xl cursor-pointer transition-all ${
                          isSelected
                            ? "bg-primary-container/30 hover:bg-primary-container/40 ring-2 ring-primary"
                            : "bg-surface-canvas hover:bg-surface-subtle"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="ielts_q1"
                            value={opt.value}
                            checked={isSelected}
                            onChange={() => {}}
                            className="w-4 h-4 text-accent-forest accent-accent-forest cursor-pointer"
                          />
                          <span
                            className={`font-label-lg text-label-lg ${
                              isSelected
                                ? "font-extrabold text-accent-forest"
                                : "font-bold text-accent-forest"
                            }`}
                          >
                            {opt.label}
                          </span>
                        </div>
                        {isSelected ? (
                          <span className="flex items-center gap-1 font-label-sm text-label-sm font-bold text-on-primary-container">
                            <span className="material-symbols-outlined text-[18px]">check_circle</span>
                            {bi("Your choice", "Lựa chọn của bạn")}
                          </span>
                        ) : (
                          <span className="font-body-sm text-body-sm text-text-muted text-right hidden sm:inline">
                            {opt.desc ? bi(opt.descEn || opt.desc, opt.desc) : ""}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-hairline-border my-2"></div>

              {/* IELTS QUESTION 2: MULTIPLE CHOICE */}
              <div className="space-y-space-sm" id="question-2-block">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-bold">
                      {bi(article.questions[1].typeLabelEn, article.questions[1].typeLabel)}
                    </span>
                    <span className="font-label-sm text-label-sm text-text-muted">
                      {bi(article.questions[1].locationLabelEn, article.questions[1].locationLabel)}
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-accent-forest font-semibold leading-snug">
                    {bi(article.questions[1].questionTextEn, article.questions[1].questionText)}
                  </p>
                </div>
                {/* Radio Options Stack */}
                <div className="space-y-2">
                  {article.questions[1].options.map((opt) => {
                    const isSelected = userAnswers.ielts_q2 === opt.value;
                    return (
                      <label
                        key={opt.value}
                        onClick={() => {
                          setUserAnswers((prev) => ({ ...prev, ielts_q2: opt.value }));
                          soundFX.playClick();
                        }}
                        className={`flex items-start gap-3 p-3.5 rounded-xl cursor-pointer transition-all ${
                          isSelected
                            ? "bg-primary-container/30 hover:bg-primary-container/40 ring-2 ring-primary"
                            : "bg-surface-canvas hover:bg-surface-subtle"
                        }`}
                      >
                        <input
                          type="radio"
                          name="ielts_q2"
                          value={opt.value}
                          checked={isSelected}
                          onChange={() => {}}
                          className="mt-1 w-4 h-4 text-accent-forest accent-accent-forest cursor-pointer shrink-0"
                        />
                        <div className="flex flex-col">
                          <span
                            className={`font-body-sm text-body-sm text-accent-forest ${
                              isSelected ? "font-bold" : "font-medium"
                            }`}
                          >
                            {opt.label}
                          </span>
                          {opt.matchNote && isSelected && (
                            <span className="font-label-sm text-[11px] text-tertiary font-semibold mt-0.5">
                              {bi(opt.matchNoteEn || opt.matchNote, opt.matchNote)}
                            </span>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Quiz Submit Actions */}
              <div className="pt-space-xs space-y-space-sm">
                <button
                  id="btn-check-answer"
                  type="button"
                  onClick={handleCheckQuiz}
                  className={`w-full py-3.5 px-6 rounded-full font-headline-sm text-[16px] font-extrabold flex items-center justify-center gap-2 shadow-sm transition-all transform active:scale-98 cursor-pointer ${
                    isQuizSubmitted
                      ? "bg-accent-electric text-accent-forest"
                      : "bg-primary-container hover:bg-accent-electric text-accent-forest"
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {isQuizSubmitted ? "check" : "fact_check"}
                  </span>
                  <span>
                    {isQuizSubmitted
                      ? bi("Submitted (+15 Coins)", "Đã nộp thành công (+15 Xu)")
                      : bi("Check Answers", "Kiểm tra đáp án")}
                  </span>
                  {!isQuizSubmitted && (
                    <span className="px-2 py-0.5 rounded-full bg-accent-forest text-primary-container font-label-sm text-label-sm font-bold ml-1">
                      {bi("+15 Coins", "+15 Xu")}
                    </span>
                  )}
                </button>

                {/* Secondary Explanation Link */}
                <button
                  id="btn-show-explanation"
                  type="button"
                  onClick={() => {
                    setShowExplanation((prev) => !prev);
                    soundFX.playClick();
                  }}
                  className="w-full py-2.5 text-center text-accent-forest hover:text-primary font-label-lg text-label-lg font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">lightbulb</span>
                  <span>
                    {bi("View Detailed Explanations & Keywords", "Xem giải thích chi tiết & từ khóa đối chiếu")}
                  </span>
                </button>
              </div>

              {/* Explanation Drawer / Result Box */}
              {showExplanation && (
                <div
                  id="explanation-box"
                  className="p-space-sm rounded-xl bg-surface-canvas text-accent-forest space-y-2 border-l-4 border-primary animate-in fade-in"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm font-bold text-primary">
                      {bi("QUICK ANSWER BREAKDOWN", "PHÂN TÍCH ĐÁP ÁN NHANH")}
                    </span>
                    <span className="font-label-sm text-[11px] text-text-muted">
                      {bi("2/2 Correct (100%)", "2/2 Chính xác (100%)")}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                    <strong>{bi("Q1 (FALSE):", "Câu 1 (FALSE):")}</strong>{" "}
                    {bi(article.questions[0].explanationEn, article.questions[0].explanation)}
                  </p>
                  <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                    <strong>{bi("Q2 (B):", "Câu 2 (B):")}</strong>{" "}
                    {bi(article.questions[1].explanationEn, article.questions[1].explanation)}
                  </p>
                </div>
              )}
            </div>

            {/* Spaced Repetition Mastery Widget */}
            <div className="bg-accent-forest text-surface-card rounded-2xl p-space-md shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-accent-electric text-accent-forest flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined text-[18px]">neurology</span>
                  </div>
                  <span className="font-label-lg text-label-lg font-bold text-surface-card">
                    {bi("SRS Memory Progress", "Tiến trình não bộ SRS")}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-accent-electric font-label-sm text-label-sm font-mono">
                  Level 4/5
                </span>
              </div>

              {/* Segmented Repetition Bar Component */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-label-sm text-label-sm text-surface-container">
                  <span>{bi("Lesson Retention Depth", "Độ sâu ghi nhớ bài học")}</span>
                  <span className="text-accent-electric font-bold">{bi("85% Optimal", "85% Tối ưu")}</span>
                </div>
                {/* Segmented horizontal pill bar */}
                <div className="grid grid-cols-5 gap-1.5 h-2 w-full">
                  <div className="bg-primary-container rounded-full"></div>
                  <div className="bg-primary-container rounded-full"></div>
                  <div className="bg-primary-container rounded-full"></div>
                  <div className="bg-primary-container rounded-full"></div>
                  <div className="bg-white/20 rounded-full"></div>
                </div>
              </div>
              <p className="font-body-sm text-[13px] text-surface-container leading-relaxed">
                {bi(
                  "AI will automatically schedule these 5 vocabulary items for interactive review in ",
                  "Hệ thống AI sẽ tự động nhắc lại 5 từ vựng này vào bài tập tương tác sau "
                )}
                <strong>{bi("8 hours", "8 tiếng")}</strong>
                {bi(".", " nữa.")}
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* Bottom Footer Auxiliary Info Strip */}
        {/* ========================================================================= */}
        <div className="pt-space-md border-t border-hairline-border flex flex-col md:flex-row items-center justify-between gap-space-sm text-text-muted font-body-sm text-body-sm">
          <div className="flex items-center gap-space-md flex-wrap justify-center md:justify-start">
            <span className="flex items-center gap-1.5">
              <kbd className="px-2 py-0.5 rounded bg-surface-card font-mono text-[11px] text-accent-forest font-bold shadow-sm">
                Space
              </kbd>
              <span>{bi("Play / Pause audio", "Phát / Tạm dừng audio")}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="px-2 py-0.5 rounded bg-surface-card font-mono text-[11px] text-accent-forest font-bold shadow-sm">
                Alt + T
              </kbd>
              <span>{bi("Toggle bilingual translation", "Ẩn / Hiện dịch song ngữ")}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="px-2 py-0.5 rounded bg-surface-card font-mono text-[11px] text-accent-forest font-bold shadow-sm">
                {bi("Click word", "Click từ")}
              </kbd>
              <span>{bi("Instant dictionary & SRS save", "Tra từ điển & Lưu SRS tức thì")}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="font-label-sm text-label-sm text-text-muted flex items-center gap-1 whitespace-nowrap">
              <span className="material-symbols-outlined text-[15px] text-tertiary">lock</span>
              {bi("Content Copyright & IELTS Lab", "Bản quyền nội dung & IELTS Lab")}
            </span>
            <span className="hidden sm:inline text-surface-subtle">•</span>
            <span className="font-label-sm text-label-sm font-semibold text-accent-forest whitespace-nowrap">
              {bi("Article ID:", "Mã bài:")} {article.code}
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* Floating Tooltip Card (Fintech Precision Styled) */}
      {/* ========================================================================= */}
      {activeTooltip && (
        <div
          style={{ top: `${activeTooltip.top}px`, left: `${activeTooltip.left}px` }}
          onClick={(e) => e.stopPropagation()}
          className="fixed z-50 flex flex-col bg-accent-forest text-surface-card rounded-xl p-3 shadow-2xl max-w-sm border border-accent-electric/30 animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <span className="font-headline-sm text-[16px] font-bold text-accent-electric leading-tight">
                {activeTooltip.word}
              </span>
              <span className="font-label-sm text-[11px] text-surface-subtle bg-white/10 px-1.5 py-0.5 rounded">
                {activeTooltip.pos}
              </span>
            </div>
            <button
              type="button"
              onClick={() => soundFX.speak(activeTooltip.word, voiceAccent === "UK" ? "en-GB" : "en-US")}
              className="text-accent-electric hover:scale-110 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">volume_up</span>
            </button>
          </div>
          <div className="text-[12px] text-surface-container font-mono">{activeTooltip.ipa}</div>
          <p className="font-body-sm text-[13px] text-surface-card mt-1 font-medium">
            {activeTooltip.meaning}
          </p>
          <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between">
            <span className="font-label-sm text-[11px] text-accent-electric font-bold">
              {bi("+5 SRS Coins", "+5 Xu SRS")}
            </span>
            <button
              type="button"
              onClick={() => handleSaveToSrs(activeTooltip.word, activeTooltip.meaning, activeTooltip.ipa)}
              className="px-2.5 py-1 rounded-full bg-accent-electric text-accent-forest font-label-sm text-[11px] font-extrabold hover:bg-primary-container transition-colors cursor-pointer"
            >
              {bi("Save to SRS", "Lưu vào SRS")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
