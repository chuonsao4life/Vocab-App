"use client";

import * as React from "react";
import { soundFX } from "@/lib/audio";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { useI18n } from "@/lib/i18n";

interface WritingPrompt {
  id: string;
  taskType: "task_1" | "task_2";
  subtype: string;
  title: string;
  source: string;
  promptText: string;
  targetWordCount: number;
  sampleOutline: Array<{ step: number; title: string; content: string }>;
  keyVocabulary: Array<{ word: string; meaning: string }>;
  sampleEssay85: string;
}

const SAMPLE_PROMPTS: WritingPrompt[] = [
  {
    id: "w-1",
    taskType: "task_2",
    subtype: "Opinion / Discussion",
    title: "Urbanization & Migration to Megacities",
    source: "Cambridge IELTS Academic Vol. 18 - Test 3",
    promptText:
      "Nowadays, an increasing number of people are migrating from rural areas to major metropolitan cities. Discuss the advantages and disadvantages of this trend.",
    targetWordCount: 250,
    sampleOutline: [
      {
        step: 1,
        title: "Introduction",
        content:
          "Paraphrase the prompt & state clear overview of both distinct benefits and structural drawbacks.",
      },
      {
        step: 2,
        title: "Body 1 (Advantages)",
        content:
          "Economic dynamism, career mobility, and top-tier educational opportunities in major hubs.",
      },
      {
        step: 3,
        title: "Body 2 (Disadvantages)",
        content:
          "Overwhelming strain on infrastructure, acute gridlocks, and escalating cost of living.",
      },
      {
        step: 4,
        title: "Conclusion",
        content:
          "Reiterate core dichotomy and advocate for targeted governmental urban decentralization.",
      },
    ],
    keyVocabulary: [
      { word: "metropolitan areas", meaning: "các khu vực đô thị lớn" },
      { word: "demographic shift", meaning: "sự chuyển dịch nhân khẩu học" },
      { word: "infrastructure strain", meaning: "áp lực quá tải hạ tầng" },
      { word: "escalating costs", meaning: "chi phí sinh hoạt leo thang" },
      { word: "socio-economic disparity", meaning: "chênh lệch kinh tế xã hội" },
      { word: "pragmatic intervention", meaning: "can thiệp mang tính thực tiễn" },
    ],
    sampleEssay85:
      "In contemporary society, demographic migration toward urban conglomerates has emerged as a predominant trend. On the one hand, this shift fuels economic dynamism and provides citizens with unmatched career mobility and cutting-edge healthcare. On the other hand, rapid population influx precipitates acute infrastructure strain and escalating costs of living. Consequently, while urbanization offers substantial individual prosperity, pragmatic governmental decentralization is indispensable to maintain socio-economic equilibrium.",
  },
  {
    id: "w-2",
    taskType: "task_2",
    subtype: "Problem & Solution",
    title: "Artificial Intelligence & Human Workforce",
    source: "Cambridge IELTS Academic Vol. 19 - Test 1",
    promptText:
      "The rapid progression of Artificial Intelligence is reshaping industries and automating human employment. What issues does this present, and what measures can be taken to mitigate them?",
    targetWordCount: 250,
    sampleOutline: [
      {
        step: 1,
        title: "Introduction",
        content:
          "Paraphrase the AI integration trend and summarize impending job displacement alongside economic adjustment needs.",
      },
      {
        step: 2,
        title: "Body 1 (Problems)",
        content:
          "Technological unemployment, obsolescence of routine skills, and widening wealth disparity between tech creators and labor forces.",
      },
      {
        step: 3,
        title: "Body 2 (Solutions)",
        content:
          "National reskilling initiatives, incentivizing human-AI collaboration, and establishing progressive technological safety nets.",
      },
      {
        step: 4,
        title: "Conclusion",
        content:
          "Summarize proactive regulatory measures and lifelong education as the ultimate shields against labor disruption.",
      },
    ],
    keyVocabulary: [
      { word: "algorithmic automation", meaning: "tự động hóa bằng thuật toán" },
      { word: "labor displacement", meaning: "dịch chuyển / mất việc làm người lao động" },
      { word: "vocational reskilling", meaning: "đào tạo lại kỹ năng nghề nghiệp" },
      { word: "unprecedented efficiency", meaning: "hiệu suất chưa từng có" },
      { word: "regulatory frameworks", meaning: "khung pháp lý quản lý" },
      { word: "cognitive adaptability", meaning: "khả năng thích ứng nhận thức" },
    ],
    sampleEssay85:
      "The exponential integration of artificial intelligence across various sectors is fundamentally transforming the international labor landscape. While algorithmic automation yields unprecedented efficiency, it simultaneously precipitates widespread labor displacement among routine-task workers. To circumvent economic marginalization, public institutions must enact comprehensive vocational reskilling frameworks and foster cognitive adaptability across modern educational curricula.",
  },
  {
    id: "w-3",
    taskType: "task_1",
    subtype: "Bar Chart",
    title: "Global Energy Expenditure by Sector",
    source: "Cambridge IELTS Academic Vol. 18 - Test 2",
    promptText:
      "The chart below illustrates energy expenditure across four economic sectors in a developed nation between 2010 and 2025. Summarise the key trends and make comparisons where relevant.",
    targetWordCount: 150,
    sampleOutline: [
      {
        step: 1,
        title: "Introduction",
        content: "Paraphrase the chart title using appropriate synonyms and metrics.",
      },
      {
        step: 2,
        title: "Overview",
        content: "Highlight the overall upward trajectory in industry and renewables versus steady domestic use.",
      },
      {
        step: 3,
        title: "Body 1",
        content: "Report specific data points and percentage increases for industrial manufacturing.",
      },
      {
        step: 4,
        title: "Body 2",
        content: "Compare transportation and residential sectors across the 15-year timeframe.",
      },
    ],
    keyVocabulary: [
      { word: "predominant sector", meaning: "lĩnh vực chiếm tỷ trọng chủ đạo" },
      { word: "upward trajectory", meaning: "quỹ đạo tăng trưởng đều đặn" },
      { word: "marginal fluctuation", meaning: "sự dao động không đáng kể" },
      { word: "exponential surge", meaning: "sự tăng vọt đột biến" },
    ],
    sampleEssay85:
      "The bar chart delineates the proportion of energy expenditure across four economic sectors from 2010 to 2025. Overall, industrial consumption demonstrated an unwavering upward trajectory, remaining the predominant sector throughout the period, whereas household utility demand exhibited marginal fluctuations.",
  },
];

const CONNECTORS_LIST = [
  "Furthermore, ",
  "Consequently, ",
  "In contrast, ",
  "Nevertheless, ",
  "On the one hand, ",
  "On the other hand, ",
  "As a result, ",
  "More specifically, ",
  "It is widely acknowledged that ",
];

export default function WritingStudioPage() {
  const { bi, locale } = useI18n();
  const { saveWordToSrs } = useSrsSaver();

  // Selected prompt state
  const [prompts] = React.useState<WritingPrompt[]>(SAMPLE_PROMPTS);
  const [selectedPromptId, setSelectedPromptId] = React.useState(SAMPLE_PROMPTS[0].id);
  const [taskFilter, setTaskFilter] = React.useState<"all" | "task_1" | "task_2">("task_2");

  const currentPrompt = prompts.find((p) => p.id === selectedPromptId) || prompts[0];

  // Editor states
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const [essayText, setEssayText] = React.useState(
    "Nowadays, more and more people is choosing to live in big cities. This phenomenon leads to severe housing problems and pollution.\n\nIn my essay, I will discuss both the benefits and drawbacks before concluding that urbanization requires pragmatic governmental intervention."
  );

  // Accordion & Modals
  const [outlineAccordionOpen, setOutlineAccordionOpen] = React.useState(true);
  const [showSampleModal, setShowSampleModal] = React.useState(false);
  const [showConnectorDropdown, setShowConnectorDropdown] = React.useState(false);
  const [isFocusMode, setIsFocusMode] = React.useState(false);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  // Timer states (39:53 = 2393s from template)
  const [totalSeconds, setTotalSeconds] = React.useState(39 * 60 + 53);
  const [isTimerPaused, setIsTimerPaused] = React.useState(false);

  // Auto-save status
  const [saveStatus, setSaveStatus] = React.useState<"saving" | "saved" | "manual">("saving");
  const [savedTimeStr, setSavedTimeStr] = React.useState("");

  // Grammar alert state
  const [isGrammarFixed, setIsGrammarFixed] = React.useState(false);

  // AI Evaluation states
  const [isGrading, setIsGrading] = React.useState(false);
  const [showEvaluationResult, setShowEvaluationResult] = React.useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Live word counter
  const wordCount = React.useMemo(() => {
    const text = essayText.trim();
    return text ? text.split(/\s+/).filter(Boolean).length : 0;
  }, [essayText]);

  const targetWords = currentPrompt.targetWordCount;
  const wordProgressPercent = Math.min(100, Math.round((wordCount / targetWords) * 100));
  const isWordTargetReached = wordCount >= targetWords;

  // Timer countdown
  React.useEffect(() => {
    if (isTimerPaused || totalSeconds <= 0) return;
    const interval = setInterval(() => {
      setTotalSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerPaused, totalSeconds]);

  const formatTimer = (sec: number) => {
    const mins = String(Math.floor(sec / 60)).padStart(2, "0");
    const secs = String(sec % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  // Auto-save debounce effect
  React.useEffect(() => {
    setSaveStatus("saving");
    const timeout = setTimeout(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString(locale === "vi" ? "vi-VN" : "en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
      setSavedTimeStr(timeStr);
      setSaveStatus("saved");
    }, 1000);
    return () => clearTimeout(timeout);
  }, [essayText, locale]);

  const saveStatusText =
    saveStatus === "saving"
      ? bi("Auto-saving...", "Đang tự động lưu...")
      : saveStatus === "manual"
      ? bi(`Draft saved at ${savedTimeStr}`, `Đã lưu bản nháp thủ công lúc ${savedTimeStr}`)
      : bi(`Saved at ${savedTimeStr}`, `Đã lưu lúc ${savedTimeStr}`);

  // Insert vocabulary chip at cursor
  const handleInsertVocab = (word: string) => {
    soundFX.playClick();
    if (!textareaRef.current) return;
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const current = essayText;
    const updated = current.substring(0, start) + word + " " + current.substring(end);
    setEssayText(updated);

    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + word.length + 1;
      textarea.focus();
    }, 0);
  };

  // Save vocabulary to SRS directly
  const handleSaveToSrs = (word: string, meaning: string) => {
    soundFX.playCorrect();
    saveWordToSrs({
      word,
      meaning,
      partOfSpeech: "phrase",
      exampleEn: `Many researchers highlight the significance of ${word} in modern societal studies.`,
      exampleVi: `Nhiều nhà nghiên cứu nhấn mạnh tầm quan trọng của ${word} trong các nghiên cứu xã hội hiện đại.`,
    });
    showToast(
      bi(
        `Saved "${word}" to SRS notebook (+5 Coins)!`,
        `Đã lưu "${word}" vào sổ tay ôn tập SRS (+5 Xu)!`
      )
    );
  };

  // Text formatting: Bold / Italic
  const handleFormatText = (wrapper: string) => {
    soundFX.playClick();
    if (!textareaRef.current) return;
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = essayText.substring(start, end);
    if (!selected) {
      showToast(bi("Please highlight text to format!", "Vui lòng bôi đen đoạn văn bản cần định dạng!"));
      return;
    }
    const formatted = `${wrapper}${selected}${wrapper}`;
    const updated = essayText.substring(0, start) + formatted + essayText.substring(end);
    setEssayText(updated);
  };

  // Insert academic connector
  const handleInsertConnector = (connector: string) => {
    soundFX.playClick();
    setShowConnectorDropdown(false);
    if (!textareaRef.current) return;
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const current = essayText;
    const updated = current.substring(0, start) + connector + current.substring(end);
    setEssayText(updated);

    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + connector.length;
      textarea.focus();
    }, 0);
  };

  // Quick grammar fix simulation
  const handleFixGrammar = () => {
    soundFX.playCorrect();
    setEssayText((prev) =>
      prev.replace("people is choosing", "people are choosing")
    );
    setIsGrammarFixed(true);
    showToast(
      bi(
        'Fixed: "people is choosing" → "people are choosing"',
        'Đã sửa: "people is choosing" → "people are choosing"'
      )
    );
  };

  // Change prompt cycling
  const handleChangePrompt = () => {
    soundFX.playClick();
    const filteredPrompts = prompts.filter((p) => {
      if (taskFilter === "all") return true;
      return p.taskType === taskFilter;
    });
    const currentIndex = filteredPrompts.findIndex((p) => p.id === selectedPromptId);
    const nextIndex = (currentIndex + 1) % filteredPrompts.length;
    setSelectedPromptId(filteredPrompts[nextIndex].id);
    showToast(
      bi(
        `Switched prompt: ${filteredPrompts[nextIndex].title}`,
        `Đã chuyển sang đề: ${filteredPrompts[nextIndex].title}`
      )
    );
  };

  // Trigger AI Evaluation
  const handleEvaluateAI = () => {
    if (!essayText.trim()) {
      showToast(bi("Please write your essay before evaluating!", "Vui lòng soạn thảo bài viết trước khi chấm điểm!"));
      return;
    }
    soundFX.playClick();
    setIsGrading(true);

    setTimeout(() => {
      setIsGrading(false);
      setShowEvaluationResult(true);
      soundFX.playGoal();

      const resultElement = document.getElementById("evaluation-result-panel");
      if (resultElement) {
        resultElement.scrollIntoView({ behavior: "smooth" });
      }
    }, 1300);
  };

  // Keyboard shortcut listener (Ctrl + Enter)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleEvaluateAI();
      }
      if (e.altKey && (e.key === "h" || e.key === "H")) {
        e.preventDefault();
        setShowConnectorDropdown((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [essayText]);

  // Filter pills list
  const filteredPrompts = prompts.filter((p) => {
    if (taskFilter === "all") return true;
    return p.taskType === taskFilter;
  });

  return (
    <div className="flex flex-col w-full selection:bg-primary-container selection:text-accent-forest">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 px-4 py-2.5 rounded-2xl bg-accent-forest text-primary-container font-label-md text-label-md shadow-xl flex items-center gap-2 border border-primary-container/20 animate-in fade-in slide-in-from-top-2">
          <span className="material-symbols-outlined text-[18px]">verified</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Focus Mode Backdrop wrapper */}
      <div
        className={`max-w-[1280px] w-full mx-auto px-margin-mobile md:px-margin py-space-md md:py-space-lg flex flex-col gap-space-lg transition-all ${
          isFocusMode ? "fixed inset-0 z-50 max-w-none bg-surface-canvas overflow-y-auto p-6 md:p-12" : ""
        }`}
      >
        {/* ========================================================================= */}
        {/* 1. Header Context & Quick Mode Bar */}
        {/* ========================================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container text-accent-forest font-label-sm text-label-sm uppercase tracking-wider">
                <span className="material-symbols-outlined text-[14px]">auto_awesome</span> IELTS Writing Lab
              </span>
              <span className="hidden sm:inline text-text-muted text-[13px] font-label-md">•</span>
              <span className="px-2 py-0.5 rounded-full bg-accent-forest text-primary-container font-label-sm text-label-sm">
                {currentPrompt.taskType === "task_1"
                  ? bi("Task 1 (Min 150 words)", "Task 1 (Tối thiểu 150 từ)")
                  : bi("Task 2 (Min 250 words)", "Task 2 (Tối thiểu 250 từ)")}
              </span>
              <span className="hidden sm:inline text-text-muted text-[13px] font-label-md">•</span>
              <span className="flex items-center gap-1 text-primary font-label-sm text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></span>{" "}
                {bi("AI Grader v4.2 Ready", "Sẵn sàng chấm AI v4.2")}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-accent-forest tracking-tight">
              {bi("IELTS Writing AI Studio", "Phòng luyện IELTS Writing AI")}
            </h1>
            <p className="font-body-md text-body-md text-text-muted max-w-3xl">
              {bi(
                "Focused drafting, real-time word counter, 4-criteria AI scoring, and sentence-level feedback calibrated to the Cambridge band descriptors.",
                "Soạn thảo tập trung, đếm từ thời gian thực, AI chấm chuẩn 4 tiêu chí và phân tích gợi ý tối ưu từng câu theo thang điểm Cambridge."
              )}
            </p>
          </div>

          {/* Action Toggles & Topic Switcher */}
          <div className="flex flex-wrap items-center gap-space-xs sm:gap-space-sm self-start lg:self-center">
            {/* Task Filter Pills */}
            <div className="inline-flex p-1 rounded-full bg-surface-subtle shadow-sm">
              <button
                type="button"
                onClick={() => setTaskFilter("all")}
                className={`whitespace-nowrap px-2.5 sm:px-3 py-1.5 rounded-full font-label-md text-xs sm:text-label-md transition-colors cursor-pointer ${
                  taskFilter === "all"
                    ? "bg-accent-forest text-primary-container shadow-sm font-bold"
                    : "text-text-muted hover:text-accent-forest"
                }`}
              >
                {bi("All Prompts", "Tất cả đề")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTaskFilter("task_1");
                  const p1 = prompts.find((p) => p.taskType === "task_1");
                  if (p1) setSelectedPromptId(p1.id);
                }}
                className={`whitespace-nowrap px-2.5 sm:px-3 py-1.5 rounded-full font-label-md text-xs sm:text-label-md transition-colors cursor-pointer ${
                  taskFilter === "task_1"
                    ? "bg-accent-forest text-primary-container shadow-sm font-bold"
                    : "text-text-muted hover:text-accent-forest"
                }`}
              >
                Task 1
              </button>
              <button
                type="button"
                onClick={() => {
                  setTaskFilter("task_2");
                  const p2 = prompts.find((p) => p.taskType === "task_2");
                  if (p2) setSelectedPromptId(p2.id);
                }}
                className={`whitespace-nowrap px-2.5 sm:px-3 py-1.5 rounded-full font-label-md text-xs sm:text-label-md transition-colors cursor-pointer ${
                  taskFilter === "task_2"
                    ? "bg-accent-forest text-primary-container shadow-sm font-bold"
                    : "text-text-muted hover:text-accent-forest"
                }`}
              >
                Task 2<span className="hidden sm:inline">{bi(" (250 words)", " (250 từ)")}</span>
              </button>
            </div>

            <button
              id="btn-change-prompt"
              type="button"
              onClick={handleChangePrompt}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-md text-label-md shadow-sm transition-transform active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">cached</span>
              <span>{bi("Switch Prompt", "Đổi đề bài khác")}</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. Main Working Grid: 2 Columns (col-span-5 vs col-span-7) */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          {/* ===================================================================== */}
          {/* LEFT COLUMN: Topic Prompt, Scaffold Outline & Lexicon Bank (col-span-5) */}
          {/* ===================================================================== */}
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            {/* Topic Details Card */}
            <div className="bg-surface-card rounded-2xl shadow-sm p-space-md md:p-space-lg flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm tracking-wider uppercase text-text-muted font-bold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-primary">assignment</span>{" "}
                  {bi("Exam Prompt Brief", "Yêu cầu đề bài khảo thí")}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-label-sm font-semibold">
                  {currentPrompt.subtype}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <h2 className="font-headline-sm text-headline-sm text-accent-forest font-bold">
                  {currentPrompt.title}
                </h2>
                <div className="flex items-center gap-2 text-text-muted font-body-sm text-body-sm">
                  <span className="material-symbols-outlined text-[16px]">school</span>
                  <span>{currentPrompt.source}</span>
                </div>
              </div>

              {/* Prompt Quote Highlight */}
              <div className="relative bg-surface-container-low/70 rounded-xl p-space-md flex flex-col gap-2">
                <div className="absolute -top-2.5 left-4 px-2 py-0.5 bg-secondary-container text-on-secondary-container rounded font-label-sm text-[10px] uppercase font-bold tracking-wider">
                  {bi("Official Prompt", "Đề bài chính thức")}
                </div>
                <p className="font-body-md text-body-md text-accent-forest italic pt-1 leading-relaxed">
                  “{currentPrompt.promptText}”
                </p>
              </div>

              {/* Structured Outline Guidance */}
              <div className="flex flex-col gap-space-xs pt-1">
                <div
                  id="outline-toggle"
                  onClick={() => setOutlineAccordionOpen((prev) => !prev)}
                  className="flex items-center justify-between cursor-pointer py-1 select-none"
                >
                  <span className="font-label-md text-label-md text-accent-forest font-bold flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-tertiary">schema</span>{" "}
                    {bi("Band 7.5+ Outline Guide", "Gợi ý cấu trúc dàn ý Band 7.5+")}
                  </span>
                  <span className="material-symbols-outlined text-[18px] text-text-muted transition-transform">
                    {outlineAccordionOpen ? "expand_less" : "expand_more"}
                  </span>
                </div>

                {outlineAccordionOpen && (
                  <div className="flex flex-col gap-2.5 pl-2 font-body-sm text-body-sm text-on-surface-variant animate-in fade-in">
                    {currentPrompt.sampleOutline.map((item) => (
                      <div key={item.step} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-surface-subtle text-accent-forest font-label-sm text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {item.step}
                        </span>
                        <div>
                          <strong className="text-accent-forest">{item.title}:</strong> {item.content}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* High-Value Vocabulary Bank */}
              <div className="flex flex-col gap-space-xs pt-space-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-accent-forest font-bold flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px] text-tertiary">menu_book</span>{" "}
                    {bi("High-Scoring Vocabulary", "Từ vựng ăn điểm cho đề này")}
                  </span>
                  <span className="font-label-sm text-label-sm text-text-muted">Band 8.0+ Lexical</span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {currentPrompt.keyVocabulary.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      data-word={item.word}
                      onClick={() => handleInsertVocab(item.word)}
                      className="vocab-insert-btn group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-canvas hover:bg-primary-container text-accent-forest font-label-md text-label-md transition-all active:scale-95 shadow-sm cursor-pointer"
                    >
                      <span>{item.word}</span>
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSaveToSrs(item.word, item.meaning);
                        }}
                        title={bi(`Save to SRS (+5 Coins) • ${item.meaning}`, `Lưu vào SRS (+5 Xu) • ${item.meaning}`)}
                        className="material-symbols-outlined text-[15px] text-text-muted group-hover:text-accent-forest hover:text-primary transition-colors"
                      >
                        bookmark_add
                      </span>
                    </button>
                  ))}
                </div>

                <p className="font-body-sm text-[12px] text-text-muted flex items-center gap-1 pt-1">
                  <span className="material-symbols-outlined text-[14px]">touch_app</span>
                  {bi(
                    "Click a phrase to insert it at your cursor, or bookmark it to your SRS notebook.",
                    "Nhấn vào từ vựng để chèn trực tiếp vào vị trí con trỏ hoặc thêm vào sổ tay."
                  )}
                </p>
              </div>
            </div>

            {/* Metric Reference Card (Fintech Precision Mini-Module) */}
            <div className="bg-surface-subtle/80 rounded-2xl p-space-md flex items-center justify-between gap-space-sm shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent-forest text-primary-container flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[20px]">analytics</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-accent-forest font-bold leading-tight">
                    {bi("Today's Goal: 2 Task 2 Essays", "Mục tiêu hôm nay: 2 bài Task 2")}
                  </span>
                  <span className="font-body-sm text-body-sm text-text-muted leading-tight">
                    {bi("Completed 1/2 • +50 Experience Tokens", "Đã hoàn thành 1/2 • +50 Token kinh nghiệm")}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  showToast(
                    bi("Writing history metrics updated!", "Đã cập nhật chỉ số lịch sử luyện viết!")
                  )
                }
                className="px-3 py-1.5 rounded-full bg-surface-card hover:bg-surface-container font-label-sm text-label-sm text-accent-forest font-bold transition-colors shrink-0 cursor-pointer"
              >
                {bi("View History", "Xem lịch sử")}
              </button>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* RIGHT COLUMN: Writing Editor & Real-Time Intelligence (col-span-7) */}
          {/* ===================================================================== */}
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <div className="bg-surface-card rounded-2xl shadow-sm p-space-md md:p-space-lg flex flex-col gap-space-md">
              {/* Top Editor Toolbar & Real-time Metrics */}
              <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-sm">
                {/* Timer & Pause Pill */}
                <div className="flex items-center gap-space-xs">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-subtle font-label-md text-label-md text-accent-forest font-bold">
                    <span
                      className={`material-symbols-outlined text-[16px] text-tertiary ${
                        !isTimerPaused ? "animate-spin" : ""
                      }`}
                      style={{ animationDuration: "12s" }}
                    >
                      timer
                    </span>
                    <span id="exam-timer" className="tabular-nums">
                      {formatTimer(totalSeconds)}
                    </span>
                  </div>
                  <button
                    id="btn-pause-timer"
                    type="button"
                    onClick={() => {
                      setIsTimerPaused((prev) => !prev);
                      soundFX.playClick();
                    }}
                    className={`px-3 py-1 rounded-full font-label-md text-label-md transition-colors cursor-pointer ${
                      isTimerPaused
                        ? "bg-primary-container text-accent-forest font-bold"
                        : "bg-surface-canvas hover:bg-surface-subtle text-text-muted hover:text-accent-forest"
                    }`}
                  >
                    {isTimerPaused ? bi("Resume", "Tiếp tục") : bi("Pause", "Tạm dừng")}
                  </button>
                </div>

                {/* Auto-save Pill & Word Target Counter */}
                <div className="flex items-center gap-space-sm">
                  <div className="hidden sm:flex items-center gap-1.5 font-label-sm text-label-sm text-text-muted">
                    <span className="w-2 h-2 rounded-full bg-tertiary"></span>
                    <span id="save-status">{saveStatusText}</span>
                  </div>

                  {/* Word Count Meter Badge */}
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1.5 font-label-md text-label-md">
                      <span id="current-word-count" className="font-bold text-accent-forest text-[15px]">
                        {wordCount}
                      </span>
                      <span className="text-text-muted font-normal">
                        / {targetWords} {bi("words", "từ")}
                      </span>
                      <span
                        className={`material-symbols-outlined text-[16px] ${
                          isWordTargetReached ? "text-tertiary font-bold" : "text-outline-variant"
                        }`}
                      >
                        check_circle
                      </span>
                    </div>
                    <div className="w-24 h-1.5 bg-surface-subtle rounded-full overflow-hidden mt-1">
                      <div
                        id="word-progress-fill"
                        style={{ width: `${wordProgressPercent}%` }}
                        className={`h-full rounded-full transition-all duration-300 ${
                          isWordTargetReached ? "bg-tertiary" : "bg-primary-container"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Text Formatter & Auxiliary Toolbar */}
              <div className="relative flex flex-wrap items-center justify-between gap-2 py-2 px-3 bg-surface-canvas rounded-xl">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    title={bi("Bold", "In đậm")}
                    onClick={() => handleFormatText("**")}
                    className="w-8 h-8 rounded-lg hover:bg-surface-card flex items-center justify-center text-on-surface-variant font-bold text-sm cursor-pointer transition-colors"
                  >
                    B
                  </button>
                  <button
                    type="button"
                    title={bi("Italic", "In nghiêng")}
                    onClick={() => handleFormatText("*")}
                    className="w-8 h-8 rounded-lg hover:bg-surface-card flex items-center justify-center text-on-surface-variant italic font-serif text-sm cursor-pointer transition-colors"
                  >
                    I
                  </button>
                  <span className="w-[1px] h-4 bg-outline-variant mx-1"></span>

                  {/* Connector Dropdown Trigger */}
                  <div className="relative">
                    <button
                      id="btn-insert-connector"
                      type="button"
                      onClick={() => setShowConnectorDropdown((prev) => !prev)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md hover:bg-surface-card text-accent-forest font-label-sm text-label-sm cursor-pointer transition-colors"
                    >
                      <span className="material-symbols-outlined text-[15px]">join_inner</span>{" "}
                      {bi("Insert Connector", "Chèn liên từ")}
                    </button>

                    {showConnectorDropdown && (
                      <div className="absolute left-0 top-full mt-1.5 w-60 p-2 bg-surface-card rounded-xl shadow-xl border border-hairline-border z-30 flex flex-col gap-1 animate-in fade-in">
                        <span className="font-label-sm text-[11px] text-text-muted px-2 py-1 font-bold uppercase tracking-wider">
                          {bi("Band 7.5+ Academic Connectors", "Liên từ học thuật Band 7.5+")}
                        </span>
                        {CONNECTORS_LIST.map((connector, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleInsertConnector(connector)}
                            className="text-left px-2 py-1.5 rounded-lg text-body-sm text-accent-forest hover:bg-surface-subtle font-medium transition-colors cursor-pointer"
                          >
                            {connector}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    id="btn-paraphrase"
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      showToast(
                        bi(
                          "Tip: Replace 'big cities' with 'metropolitan conglomerates'!",
                          "Gợi ý: Thay 'big cities' bằng 'metropolitan conglomerates'!"
                        )
                      );
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md hover:bg-surface-card text-accent-forest font-label-sm text-label-sm cursor-pointer transition-colors"
                  >
                    <span className="material-symbols-outlined text-[15px]">spellcheck</span>{" "}
                    {bi("Paraphrase", "Đổi câu tương đương")}
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    id="btn-focus-mode"
                    type="button"
                    title={bi("Focus Mode", "Chế độ tập trung")}
                    onClick={() => {
                      setIsFocusMode((prev) => !prev);
                      soundFX.playClick();
                    }}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md font-label-sm text-label-sm cursor-pointer transition-colors ${
                      isFocusMode
                        ? "bg-accent-forest text-primary-container font-bold"
                        : "text-text-muted hover:text-accent-forest hover:bg-surface-card"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">
                      {isFocusMode ? "close_fullscreen" : "fullscreen"}
                    </span>
                    <span>{isFocusMode ? bi("Exit", "Thoát") : "Focus"}</span>
                  </button>
                </div>
              </div>

              {/* Writing Area with Inline AI Grammar Detection Preview */}
              <div className="relative flex flex-col">
                <textarea
                  id="essay-editor"
                  ref={textareaRef}
                  rows={isFocusMode ? 18 : 12}
                  value={essayText}
                  onChange={(e) => setEssayText(e.target.value)}
                  placeholder={bi(
                    "Start writing your essay here... Use clear paragraph structure and varied vocabulary.",
                    "Bắt đầu viết bài luận của bạn tại đây... Sử dụng cấu trúc đoạn văn rõ ràng và vốn từ đa dạng."
                  )}
                  className="w-full bg-surface-canvas focus:bg-surface-card text-on-surface font-body-lg text-body-lg p-space-md rounded-xl resize-y focus:outline-none transition-all shadow-inner leading-relaxed placeholder:text-text-muted/60"
                />

                {/* Inline Micro AI Correction Alert Flag */}
                {!isGrammarFixed && essayText.includes("people is choosing") && (
                  <div
                    id="inline-ai-pill"
                    className="mt-2 p-2.5 bg-amber-50 rounded-xl flex items-center justify-between gap-2 shadow-sm animate-in fade-in"
                  >
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-amber-700 text-[18px]">error_outline</span>
                      <span className="font-body-sm text-body-sm text-amber-900">
                        {bi("Grammar issue detected:", "Phát hiện lỗi ngữ pháp:")}{" "}
                        <span className="line-through decoration-amber-700 text-amber-800">"people is choosing"</span>{" "}
                        → <strong className="text-accent-forest">"people are choosing"</strong>{" "}
                        <span className="text-text-muted text-[12px]">
                          {bi("(Plural subject)", "(Chủ ngữ số nhiều)")}
                        </span>
                      </span>
                    </div>
                    <button
                      id="btn-fix-grammar"
                      type="button"
                      onClick={handleFixGrammar}
                      className="px-2.5 py-1 rounded-full bg-accent-forest text-primary-container font-label-sm text-label-sm font-bold hover:bg-tertiary transition-colors shrink-0 cursor-pointer"
                    >
                      {bi("Fix Now", "Sửa ngay")}
                    </button>
                  </div>
                )}
              </div>

              {/* Bottom Cambridge Criteria & Assessment CTA Block */}
              <div className="flex flex-col gap-space-md pt-space-xs">
                {/* Cambridge 4 Criteria Micro Badges */}
                <div className="p-space-sm bg-surface-container-low rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs text-text-muted">
                  <div className="flex items-center gap-2 font-label-sm text-label-sm text-accent-forest font-semibold">
                    <span className="material-symbols-outlined text-[18px] text-tertiary">verified</span>
                    <span>{bi("Cambridge 4-Criteria Rubric:", "Chuẩn 4 tiêu chí chấm Cambridge:")}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 font-label-sm text-[11px]">
                    <span className="px-2 py-0.5 rounded-full bg-surface-card text-on-surface font-medium">TR (Task Response)</span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-card text-on-surface font-medium">CC (Coherence)</span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-card text-on-surface font-medium">LR (Lexical)</span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-card text-on-surface font-medium">GRA (Grammar)</span>
                  </div>
                </div>

                {/* Main CTA Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-space-sm">
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      id="btn-save-draft"
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setSavedTimeStr(
                          new Date().toLocaleTimeString(locale === "vi" ? "vi-VN" : "en-US", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        );
                        setSaveStatus("manual");
                        showToast(bi("Draft saved successfully!", "Đã lưu bản nháp thành công!"));
                      }}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-surface-subtle hover:bg-surface-container text-accent-forest font-label-md text-label-md font-bold transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">save</span>
                      <span>{bi("Save Draft", "Lưu bản nháp")}</span>
                    </button>
                    <button
                      id="btn-view-sample"
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setShowSampleModal(true);
                      }}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-surface-card hover:bg-surface-subtle text-accent-forest font-label-md text-label-md font-semibold transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">menu_book</span>
                      <span>{bi("Band 8.5 Sample", "Bài mẫu 8.5")}</span>
                    </button>
                  </div>

                  {/* High-Voltage Primary AI Evaluation CTA */}
                  <button
                    id="btn-evaluate-ai"
                    type="button"
                    disabled={isGrading}
                    onClick={handleEvaluateAI}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-accent-forest hover:bg-tertiary text-primary-container font-label-lg text-label-lg font-bold shadow-md hover:shadow-lg transition-all active:scale-95 group cursor-pointer disabled:opacity-60"
                  >
                    {isGrading ? (
                      <>
                        <span className="material-symbols-outlined text-[20px] animate-spin">refresh</span>
                        <span>{bi("Analyzing 4 criteria...", "Đang phân tích 4 tiêu chí...")}</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-[20px] text-primary-container group-hover:scale-110 transition-transform">
                          auto_awesome
                        </span>
                        <span>{bi("Evaluate with AI", "Chấm điểm bằng AI")}</span>
                        <span className="px-2 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-[11px] font-extrabold ml-1">
                          +25 🪙
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Real-time Scoring Simulator Modal Preview */}
            {showEvaluationResult && (
              <div
                id="evaluation-result-panel"
                className="bg-surface-card rounded-2xl shadow-sm p-space-md md:p-space-lg flex flex-col gap-space-md animate-in fade-in"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-accent-forest flex items-center justify-center font-bold">
                      <span className="material-symbols-outlined text-[18px]">bolt</span>
                    </span>
                    <span className="font-headline-sm text-headline-sm text-accent-forest font-bold">
                      {bi("Estimated AI Score", "Kết quả ước tính AI")}
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary-container text-accent-forest font-bold text-label-md">
                    Overall: Band 6.5
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div className="p-3 bg-surface-canvas rounded-xl flex flex-col">
                    <span className="font-label-sm text-label-sm text-text-muted">Task Response</span>
                    <span className="font-headline-sm text-headline-sm font-bold text-accent-forest">6.5</span>
                    <span className="text-[11px] text-tertiary">{bi("All points covered", "Đủ luận điểm")}</span>
                  </div>
                  <div className="p-3 bg-surface-canvas rounded-xl flex flex-col">
                    <span className="font-label-sm text-label-sm text-text-muted">Coherence</span>
                    <span className="font-headline-sm text-headline-sm font-bold text-accent-forest">7.0</span>
                    <span className="text-[11px] text-tertiary">{bi("Strong flow", "Mạch lạc tốt")}</span>
                  </div>
                  <div className="p-3 bg-surface-canvas rounded-xl flex flex-col">
                    <span className="font-label-sm text-label-sm text-text-muted">Lexical Resource</span>
                    <span className="font-headline-sm text-headline-sm font-bold text-accent-forest">6.5</span>
                    <span className="text-[11px] text-text-muted">{bi("Add more collocations", "Cần thêm collocations")}</span>
                  </div>
                  <div className="p-3 bg-surface-canvas rounded-xl flex flex-col">
                    <span className="font-label-sm text-label-sm text-text-muted">Grammar Accuracy</span>
                    <span className="font-headline-sm text-headline-sm font-bold text-accent-forest">6.0</span>
                    <span className="text-[11px] text-error">{bi("2 S-V agreement issues", "2 lỗi hòa hợp S-V")}</span>
                  </div>
                </div>

                {/* Detailed Analysis Breakdown Accordion / Cards */}
                <div className="p-4 rounded-xl bg-surface-canvas space-y-3 border border-hairline-border">
                  <div className="flex items-center gap-2 font-label-md text-label-md font-bold text-accent-forest">
                    <span className="material-symbols-outlined text-[18px] text-primary">troubleshoot</span>
                    <span>{bi("Detailed Paragraph Breakdown", "Phân tích chi tiết từng đoạn văn")}</span>
                  </div>
                  <div className="space-y-2 text-body-sm text-text-muted leading-relaxed">
                    <div className="p-3 rounded-lg bg-surface-card border border-hairline-border">
                      <strong className="text-accent-forest">{bi("Introduction:", "Mở bài (Introduction):")}</strong>{" "}
                      {bi(
                        'You clearly stated the migration topic, but paraphrase "big cities" as "urban conglomerates" to reach Band 7.5+.',
                        'Bạn đã nêu rõ chủ đề chuyển dịch dân cư nhưng cần paraphrase cụm "big cities" sang "urban conglomerates" để đạt chuẩn Band 7.5+.'
                      )}
                    </div>
                    <div className="p-3 rounded-lg bg-surface-card border border-hairline-border">
                      <strong className="text-accent-forest">{bi("Grammar:", "Ngữ pháp (Grammar):")}</strong>{" "}
                      {bi("Watch plural verb agreement: ", "Cần chú ý lỗi chia động từ số nhiều: ")}
                      <span className="line-through text-error">people is choosing</span> →{" "}
                      <span className="text-primary font-bold">people are choosing</span>.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. Quick Utilities & Keyboard Shortcuts Strip */}
        {/* ========================================================================= */}
        <div className="rounded-xl bg-surface-card p-3 px-space-md flex flex-wrap items-center justify-between gap-space-xs text-text-muted font-body-sm text-[13px] shadow-sm">
          <div className="flex items-center gap-space-md">
            <span className="flex items-center gap-1 font-label-md text-label-md text-accent-forest font-bold">
              <span className="material-symbols-outlined text-[16px]">keyboard</span>{" "}
              {bi("Shortcuts:", "Phím tắt hữu ích:")}
            </span>
            <div className="hidden md:flex items-center gap-3">
              <span>
                <kbd className="px-1.5 py-0.5 rounded bg-surface-subtle text-accent-forest font-mono text-[11px]">
                  Ctrl + Enter
                </kbd>{" "}
                {bi("Quick Evaluate", "Chấm bài nhanh")}
              </span>
              <span>•</span>
              <span>
                <kbd className="px-1.5 py-0.5 rounded bg-surface-subtle text-accent-forest font-mono text-[11px]">
                  Tab
                </kbd>{" "}
                {bi("Indent", "Thụt đầu dòng")}
              </span>
              <span>•</span>
              <span>
                <kbd className="px-1.5 py-0.5 rounded bg-surface-subtle text-accent-forest font-mono text-[11px]">
                  Alt + H
                </kbd>{" "}
                {bi("Connectors", "Gợi ý liên từ")}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-tertiary font-medium">
              <span className="material-symbols-outlined text-[15px]">lock</span>{" "}
              {bi("Protected with TLS 1.3 encryption", "Dữ liệu được bảo mật chuẩn TLS 1.3")}
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. Modal: Bài mẫu 8.5 */}
      {/* ========================================================================= */}
      {showSampleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-accent-forest/40 backdrop-blur-xs animate-in fade-in">
          <div className="w-full max-w-2xl bg-surface-card rounded-2xl shadow-2xl border border-hairline-border p-6 sm:p-8 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-hairline-border pb-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary-container text-accent-forest flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-[18px]">menu_book</span>
                </span>
                <div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-accent-forest">
                    {bi("Band 8.5 Reference Sample", "Bài mẫu Band 8.5 tham khảo")}
                  </h3>
                  <span className="font-label-sm text-label-sm text-text-muted">
                    {currentPrompt.title}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSampleModal(false)}
                className="w-8 h-8 rounded-full bg-surface-subtle hover:bg-surface-container flex items-center justify-center text-text-muted hover:text-accent-forest transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-surface-canvas border border-hairline-border font-body-md text-body-md text-accent-forest leading-relaxed italic">
              "{currentPrompt.sampleEssay85}"
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowSampleModal(false)}
                className="px-5 py-2 rounded-full bg-accent-forest text-primary-container font-label-md text-label-md font-bold hover:bg-tertiary transition-colors cursor-pointer"
              >
                {bi("Got it", "Đã hiểu")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
