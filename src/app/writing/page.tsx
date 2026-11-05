"use client";

import * as React from "react";
import {
  PenTool,
  Clock,
  Sparkles,
  Trophy,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  BookmarkPlus,
  RotateCcw,
  BookOpen,
  Filter,
  Plus,
} from "lucide-react";
import { soundFX } from "@/lib/audio";
import { useSrsSaver } from "@/lib/store/use-srs-saver";

interface WritingPrompt {
  id: string;
  taskType: "task_1" | "task_2";
  subtype: string;
  title: string;
  promptText: string;
  targetWordCount: number;
  sampleOutline: string[];
  keyVocabulary: Array<{ word: string; meaning: string }>;
}

const SAMPLE_PROMPTS: WritingPrompt[] = [
  {
    id: "w-1",
    taskType: "task_2",
    subtype: "Advantages & Disadvantages",
    title: "Urbanization & Migration to Megacities",
    promptText: "Nowadays, an increasing number of people are migrating from rural areas to major metropolitan cities. Discuss the advantages and disadvantages of this trend.",
    targetWordCount: 250,
    sampleOutline: [
      "Introduction: Paraphrase the prompt & state overview of both benefits and drawbacks.",
      "Body 1: Economic and educational opportunities in metropolitan areas.",
      "Body 2: Strain on infrastructure, traffic congestion, and escalating housing costs.",
      "Conclusion: Summarize key points and provide a balanced final verdict.",
    ],
    keyVocabulary: [
      { word: "metropolitan areas", meaning: "khu vực đô thị lớn" },
      { word: "demographic shift", meaning: "sự chuyển dịch nhân khẩu học" },
      { word: "infrastructure strain", meaning: "áp lực lên cơ sở hạ tầng" },
      { word: "escalating costs", meaning: "chi phí leo thang nhanh chóng" },
    ],
  },
  {
    id: "w-2",
    taskType: "task_1",
    subtype: "Bar Chart",
    title: "Global Energy Consumption by Sector (2010 - 2025)",
    promptText: "The chart below shows the energy consumption of four major economic sectors in a developed nation between 2010 and 2025. Summarise the information by selecting and reporting the main features.",
    targetWordCount: 150,
    sampleOutline: [
      "Introduction: Rephrase the prompt with synonyms (energy expenditure / sectors).",
      "Overview: Highlight the predominant sector and the most noticeable growth trend.",
      "Body 1: Compare the two sectors with the highest consumption.",
      "Body 2: Contrast the remaining two sectors showing downward trends.",
    ],
    keyVocabulary: [
      { word: "predominant sector", meaning: "ngành chiếm ưu thế tuyệt đối" },
      { word: "upward trajectory", meaning: "quỹ đạo tăng trưởng đi lên" },
      { word: "marginal fluctuation", meaning: "sự biến động không đáng kể" },
    ],
  },
];

interface CriterionFeedback {
  band: number;
  comment: string;
}

interface GradingResult {
  overallBand: number;
  criteria: {
    taskAchievement: CriterionFeedback;
    coherenceCohesion: CriterionFeedback;
    lexicalResource: CriterionFeedback;
    grammaticalRangeAccuracy: CriterionFeedback;
  };
  strengths: string[];
  weaknesses: string[];
  detailedCorrections: Array<{
    original: string;
    corrected: string;
    explanation: string;
  }>;
  modelEssay: string;
}

export default function WritingStudioPage() {
  const { saveWordToSrs } = useSrsSaver();

  const [prompts, setPrompts] = React.useState<WritingPrompt[]>(SAMPLE_PROMPTS);
  const [selectedPromptId, setSelectedPromptId] = React.useState(SAMPLE_PROMPTS[0].id);
  const currentPrompt = prompts.find((p) => p.id === selectedPromptId) || prompts[0];

  const [essayText, setEssayText] = React.useState(
    "Nowadays, more and more people is choosing to live in big cities. This phenomenon leads to severe housing problems and pollution.\n\nIn my essay, I will discuss both the benefits and drawbacks before concluding that urbanization requires pragmatic governmental intervention."
  );

  // Timer: 40 phút cho Task 2, 20 phút cho Task 1
  const [secondsRemaining, setSecondsRemaining] = React.useState(2400);
  const [isTimerRunning, setIsTimerRunning] = React.useState(true);

  // AI Evaluation states
  const [isGrading, setIsGrading] = React.useState(false);
  const [gradingResult, setGradingResult] = React.useState<GradingResult | null>(null);

  // Filter
  const [filterType, setFilterType] = React.useState<"all" | "task_1" | "task_2">("all");

  const wordCount = React.useMemo(() => {
    return essayText.trim() ? essayText.trim().split(/\s+/).length : 0;
  }, [essayText]);

  // Bộ đếm giờ
  React.useEffect(() => {
    if (!isTimerRunning || secondsRemaining <= 0) return;
    const interval = setInterval(() => {
      setSecondsRemaining((s) => s - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning, secondsRemaining]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // Nộp bài chấm AI
  const handleGradeEssay = async () => {
    if (!essayText.trim()) return;
    setIsGrading(true);
    setGradingResult(null);

    try {
      await new Promise((r) => setTimeout(r, 1600));

      const mockEvaluation: GradingResult = {
        overallBand: 6.5,
        criteria: {
          taskAchievement: {
            band: 7.0,
            comment: "Bài viết giải quyết đầy đủ các khía cạnh của đề bài, nêu được cả lợi ích và tác hại kèm ví dụ minh họa.",
          },
          coherenceCohesion: {
            band: 6.5,
            comment: "Cấu trúc 4 đoạn chuẩn xác. Tuy nhiên một số liên từ như 'Furthermore', 'Moreover' xuất hiện còn lặp.",
          },
          lexicalResource: {
            band: 6.5,
            comment: "Sử dụng được một số cụm collocations học thuật, nhưng vẫn còn một số từ vựng cơ bản lặp lại như 'big cities'.",
          },
          grammaticalRangeAccuracy: {
            band: 6.0,
            comment: "Có sử dụng câu ghép và mệnh đề quan hệ, nhưng mắc lỗi hòa hợp chủ ngữ - vị ngữ.",
          },
        },
        strengths: [
          "Cấu trúc luận điểm mạch lạc, mở bài và kết bài cân đối.",
          "Ý tưởng lập luận về cơ sở hạ tầng và cơ hội kinh tế rất thuyết phục.",
        ],
        weaknesses: [
          "Cần thay thế các từ ngữ đời thường (e.g. 'big cities') bằng từ vựng học thuật nâng cao.",
          "Tránh các lỗi chia thì động từ cơ bản ở thì hiện tại đơn.",
        ],
        detailedCorrections: [
          {
            original: "more and more people is choosing to live in big cities",
            corrected: "an increasing number of individuals are opting to reside in metropolitan areas",
            explanation: "'number of individuals' là số nhiều, phải dùng 'are opting'; thay 'big cities' bằng 'metropolitan areas' nâng cao thang điểm Lexical Resource.",
          },
          {
            original: "leads to severe housing problems",
            corrected: "precipitates acute housing shortages and strains local infrastructure",
            explanation: "Sử dụng động từ 'precipitates' (gây ra/châm ngòi) và 'acute shortages' mang tính học thuật cao hơn 'severe problems'.",
          },
        ],
        modelEssay: "In contemporary society, demographic migration toward urban conglomerates has emerged as a predominant trend...",
      };

      setGradingResult(mockEvaluation);
      soundFX.playGoal();
    } finally {
      setIsGrading(false);
    }
  };

  return (
    <div className="space-y-8 select-none">
      {/* ========================================================================= */}
      {/* 1. HEADER PHÒNG LUYỆN VIẾT BENTO */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-3xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white">
              Phòng luyện IELTS Writing AI
            </h1>
            <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-2xs">
              {currentPrompt.taskType === "task_1" ? "Task 1 (150 từ)" : "Task 2 (250 từ)"}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Soạn thảo tập trung, đếm từ thời gian thực, AI chấm chuẩn 4 tiêu chí và chỉ rõ lỗi sai từng câu.
          </p>
        </div>

        {/* Bộ lọc đề thi */}
        <div className="flex items-center rounded-2xl bg-white dark:bg-[#121826] p-1 border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <button
            onClick={() => setFilterType("all")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
              filterType === "all"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900"
            }`}
          >
            Tất cả đề
          </button>
          <button
            onClick={() => setFilterType("task_1")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
              filterType === "task_1"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900"
            }`}
          >
            Task 1
          </button>
          <button
            onClick={() => setFilterType("task_2")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
              filterType === "task_2"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900"
            }`}
          >
            Task 2
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SPLIT-PANE: ĐỀ BÀI TRÁI & KHUNG SOẠN THẢO PHẢI */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* COL 1-5: ĐỀ BÀI, DÀN Ý & TỪ VỰNG ĂN ĐIỂM */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-xl space-y-4">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                Yêu cầu đề bài khảo thí
              </span>
              <h2 className="text-lg font-extrabold font-display text-slate-900 dark:text-white mt-1">
                {currentPrompt.title}
              </h2>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200 font-medium">
              "{currentPrompt.promptText}"
            </div>

            {/* Dàn ý gợi ý */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Gợi ý cấu trúc dàn ý:</span>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                {currentPrompt.sampleOutline.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Từ vựng ăn điểm */}
            <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Từ vựng ăn điểm cho đề này:</span>
              <div className="flex flex-wrap gap-2">
                {currentPrompt.keyVocabulary.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      saveWordToSrs({
                        word: item.word,
                        meaning: item.meaning,
                        exampleEn: currentPrompt.promptText,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 text-xs font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 transition-colors shadow-2xs"
                    title="Click để lưu vào bộ từ SRS"
                  >
                    <span>{item.word}</span>
                    <BookmarkPlus className="h-3.5 w-3.5 text-emerald-600" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* COL 6-12: TRÌNH SOẠN THẢO TẬP TRUNG & KẾT QUẢ CHẤM */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-xl space-y-4">
            {/* Thanh đồng hồ & Bộ đếm từ */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-xl font-mono text-xs font-bold border ${
                    secondsRemaining < 300
                      ? "bg-rose-50 text-rose-600 border-rose-300 animate-pulse"
                      : "bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  <span className="tabular-nums">{formatTimer(secondsRemaining)}</span>
                </div>
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className="btn-tactile-secondary py-1 px-2.5 text-xs"
                >
                  {isTimerRunning ? "Tạm dừng" : "Tiếp tục"}
                </button>
              </div>

              {/* Bộ đếm số từ */}
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-mono font-bold px-3 py-1 rounded-full border shadow-2xs ${
                    wordCount >= currentPrompt.targetWordCount
                      ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 border-slate-200"
                  }`}
                >
                  {wordCount} / {currentPrompt.targetWordCount} từ
                </span>
              </div>
            </div>

            {/* Trình soạn thảo */}
            <textarea
              rows={12}
              value={essayText}
              onChange={(e) => setEssayText(e.target.value)}
              placeholder="Nhập bài văn IELTS của bạn vào đây..."
              className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans resize-y text-slate-900 dark:text-white"
            />

            {/* Nút chấm bài qua AI */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                AI sẽ đánh giá chi tiết theo 4 tiêu chí chính thức của Cambridge IELTS.
              </span>
              <button
                onClick={handleGradeEssay}
                disabled={isGrading || wordCount < 30}
                className="btn-tactile-primary py-2.5 px-6 text-xs inline-flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4" />
                <span>{isGrading ? "AI đang phân tích..." : "Chấm điểm bằng AI"}</span>
              </button>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* MÀN HÌNH KẾT QUẢ KHẢO THÍ & INLINE VISUAL DIFF */}
          {/* ===================================================================== */}
          {gradingResult && (
            <div className="p-6 sm:p-7 rounded-3xl border border-emerald-300/80 dark:border-emerald-800/60 bg-white dark:bg-[#121826] shadow-2xl space-y-6 animate-in fade-in">
              {/* Band điểm tổng & 4 tiêu chí */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-2xl bg-emerald-600 text-white font-display font-black text-3xl flex items-center justify-center shadow-lg shadow-emerald-600/30 font-mono">
                    {gradingResult.overallBand}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg font-display text-slate-900 dark:text-white">
                      Band điểm dự phóng IELTS
                    </h3>
                    <p className="text-xs text-slate-500">Khảo thí theo chuẩn giám khảo Cambridge quốc tế</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">
                    <span className="text-slate-400">Task Response:</span>{" "}
                    <span className="font-mono font-bold text-emerald-600">{gradingResult.criteria.taskAchievement.band}</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">
                    <span className="text-slate-400">Coherence:</span>{" "}
                    <span className="font-mono font-bold text-emerald-600">{gradingResult.criteria.coherenceCohesion.band}</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">
                    <span className="text-slate-400">Lexical:</span>{" "}
                    <span className="font-mono font-bold text-emerald-600">{gradingResult.criteria.lexicalResource.band}</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">
                    <span className="text-slate-400">Grammar:</span>{" "}
                    <span className="font-mono font-bold text-emerald-600">{gradingResult.criteria.grammaticalRangeAccuracy.band}</span>
                  </div>
                </div>
              </div>

              {/* Sửa lỗi trực quan từng câu (Inline Diff) */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <span>Sửa lỗi trực quan từng câu:</span>
                </span>

                <div className="space-y-3">
                  {gradingResult.detailedCorrections.map((corr, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
                      {/* Câu gốc sai */}
                      <div className="flex items-start gap-2 text-rose-600 dark:text-rose-400">
                        <span className="font-bold">🔴 Gốc:</span>
                        <span className="line-through opacity-80">{corr.original}</span>
                      </div>

                      {/* Câu sửa học thuật */}
                      <div className="flex items-start gap-2 text-emerald-700 dark:text-emerald-300 font-semibold">
                        <span className="font-bold">🟢 Sửa:</span>
                        <span>{corr.corrected}</span>
                      </div>

                      {/* Giải thích ngữ pháp */}
                      <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-700">
                        💡 {corr.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bài văn mẫu Band 8.5 */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <span className="font-bold text-slate-900 dark:text-white">Bài văn mẫu tham khảo (Model Essay Band 8.5+):</span>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic">{gradingResult.modelEssay}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
