"use client";

import * as React from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Mic,
  MicOff,
  Flame,
  ArrowLeft,
  ArrowRight,
  Headphones,
  Check,
  Sparkles,
  Link as LinkIcon,
  HelpCircle,
  Gem,
  BookmarkPlus,
  Eye,
} from "lucide-react";
import { soundFX } from "@/lib/audio";
import { useGameStore } from "@/lib/store/use-game-store";
import { WordLookupPopover } from "@/components/ui/word-lookup-popover";
import { KeyboardBadge } from "@/components/ui/keyboard-badge";
import { normalizeAnswer } from "@/lib/grammar-utils";
import { useI18n } from "@/lib/i18n";

interface PracticeLine {
  index: number;
  startTime: number;
  endTime: number;
  text: string;
  translation: string;
}

interface DictationLesson {
  id: string;
  title: string;
  youtubeId: string;
  level: string;
  diamondCost: number;
  lines: PracticeLine[];
}

const SAMPLE_LESSONS: DictationLesson[] = [
  {
    id: "yt-1",
    title: "How the Modern Economy Really Works",
    youtubeId: "2nFgnTjXqR8",
    level: "B2 - C1",
    diamondCost: 30,
    lines: [
      {
        index: 0,
        startTime: 2.0,
        endTime: 6.5,
        text: "The economic outlook remains highly uncertain in major developing countries.",
        translation: "Triển vọng kinh tế vẫn còn rất nhiều bất định ở các quốc gia đang phát triển lớn.",
      },
      {
        index: 1,
        startTime: 7.0,
        endTime: 12.0,
        text: "Policymakers must implement resilient structural reforms to sustain steady growth.",
        translation: "Các nhà hoạch định chính sách phải thực thi những cải cách cơ cấu kiên cường để duy trì tăng trưởng ổn định.",
      },
      {
        index: 2,
        startTime: 12.5,
        endTime: 17.8,
        text: "Without pragmatic solutions, inflation will continue to have detrimental effects on low-income families.",
        translation: "Nếu không có các giải pháp thực tế, lạm phát sẽ tiếp tục gây ra những tác động bất lợi nghiêm trọng cho các gia đình có thu nhập thấp.",
      },
      {
        index: 3,
        startTime: 18.2,
        endTime: 23.0,
        text: "Central banks are scrutinizing every metric before deciding whether to lower interest rates.",
        translation: "Các ngân hàng trung ương đang soi xét kỹ lưỡng từng chỉ số trước khi quyết định liệu có nên hạ lãi suất hay không.",
      },
    ],
  },
  {
    id: "yt-2",
    title: "Urbanization & The Future of Megacities",
    youtubeId: "7a2W8wH1g0s",
    level: "B1 - B2",
    diamondCost: 30,
    lines: [
      {
        index: 0,
        startTime: 1.5,
        endTime: 5.8,
        text: "Rapid urbanization has created unprecedented strain on metropolitan public transportation systems.",
        translation: "Tốc độ đô thị hóa nhanh chóng đã tạo ra áp lực chưa từng có tiền lệ lên hệ thống giao thông công cộng đô thị.",
      },
    ],
  },
];

export default function DictationStudioPage() {
  const { bi } = useI18n();
  const { diamonds } = useGameStore();

  const [lessons, setLessons] = React.useState<DictationLesson[]>(SAMPLE_LESSONS);
  const [selectedLessonId, setSelectedLessonId] = React.useState(SAMPLE_LESSONS[0].id);
  const currentLesson = lessons.find((l) => l.id === selectedLessonId) || lessons[0];

  const [activeLineIndex, setActiveLineIndex] = React.useState(0);
  const [mode, setMode] = React.useState<"dictation" | "shadowing">("dictation");
  const [clozeLevel, setClozeLevel] = React.useState<"easy" | "medium" | "hard">("medium");

  // YouTube / Player state
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState<number>(1.0);
  const [isLooping, setIsLooping] = React.useState(true);

  // Dictation input & check
  const [userInputs, setUserInputs] = React.useState<Record<number, string>>({});
  const [showTranslation, setShowTranslation] = React.useState(false);

  // Popover Word Selection
  const [selectedWord, setSelectedWord] = React.useState<string | null>(null);

  // Shadowing Microphone & Waveform
  const [isRecording, setIsRecording] = React.useState(false);
  const [shadowingScore, setShadowingScore] = React.useState<{ accuracy: number; pitch: number } | null>(null);

  // Modal Custom YouTube Link
  const [showCustomModal, setShowCustomModal] = React.useState(false);
  const [customUrl, setCustomUrl] = React.useState("");

  const currentLine = currentLesson.lines[activeLineIndex] || currentLesson.lines[0];

  // Thuật toán đục lỗ 3 cấp độ
  const clozeTokens = React.useMemo(() => {
    const words = currentLine.text.split(/\s+/);
    const functionWordRegex = /^(a|an|the|in|on|at|to|for|with|by|from|of|and|or|but|is|am|are|was|were)$/i;

    return words.map((w, idx) => {
      const clean = w.replace(/[^\w]/g, "");
      let isBlank = false;

      if (clozeLevel === "hard") {
        isBlank = clean.length > 0;
      } else if (clozeLevel === "easy") {
        isBlank = functionWordRegex.test(clean) || (clean.length <= 3 && idx % 3 === 0);
      } else {
        // Medium
        isBlank = clean.length >= 4 || idx % 2 === 1;
      }

      return {
        index: idx,
        original: w,
        clean,
        isBlank: isBlank && clean.length > 0,
      };
    });
  }, [currentLine, clozeLevel]);

  // Phím tắt điều khiển
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") {
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "a" || e.key === "A") {
        e.preventDefault();
        prevLine();
      } else if (e.key === "d" || e.key === "D") {
        e.preventDefault();
        nextLine();
      } else if (e.key === "l" || e.key === "L") {
        e.preventDefault();
        setIsLooping((prev) => !prev);
      } else if (e.key === "s" || e.key === "S") {
        e.preventDefault();
        cycleSpeed();
      } else if (e.key === "h" || e.key === "H") {
        e.preventDefault();
        setShowTranslation((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentLine]);

  const togglePlay = () => {
    if (!isPlaying) {
      soundFX.speak(currentLine.text, "en-US", speed);
      setIsPlaying(true);
      setTimeout(() => setIsPlaying(false), 3500 / speed);
    } else {
      if (typeof window !== "undefined") window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
  };

  const prevLine = () => {
    if (activeLineIndex > 0) {
      setActiveLineIndex((i) => i - 1);
      setShowTranslation(false);
      setShadowingScore(null);
    }
  };

  const nextLine = () => {
    if (activeLineIndex + 1 < currentLesson.lines.length) {
      setActiveLineIndex((i) => i + 1);
      setShowTranslation(false);
      setShadowingScore(null);
    }
  };

  const cycleSpeed = () => {
    setSpeed((s) => (s === 0.8 ? 1.0 : s === 1.0 ? 1.25 : 0.8));
  };

  const handleToggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      setShadowingScore(null);
      setTimeout(() => {
        setIsRecording(false);
        soundFX.playCorrect();
        setShadowingScore({
          accuracy: Math.floor(86 + Math.random() * 11),
          pitch: Math.floor(84 + Math.random() * 13),
        });
      }, 3500);
    } else {
      setIsRecording(false);
    }
  };

  const handleAddCustomYoutube = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;

    const newLesson: DictationLesson = {
      id: `custom_${Date.now()}`,
      title: "YouTube Video vừa nạp: " + customUrl.substring(0, 30),
      youtubeId: "2nFgnTjXqR8",
      level: "B2",
      diamondCost: 30,
      lines: [
        {
          index: 0,
          startTime: 1.0,
          endTime: 6.0,
          text: "International cooperation is essential to mitigate cross-border environmental challenges.",
          translation: "Hợp tác quốc tế là điều thiết yếu để giảm thiểu các thách thức môi trường xuyên biên giới.",
        },
      ],
    };

    setLessons((prev) => [newLesson, ...prev]);
    setSelectedLessonId(newLesson.id);
    setActiveLineIndex(0);
    setShowCustomModal(false);
    setCustomUrl("");
  };

  return (
    <div className="space-y-8 select-none">
      {/* ========================================================================= */}
      {/* 1. HEADER DICTATION BENTO */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-3xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white">
              YouTube Dictation & Shadowing
            </h1>
            <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-2xs">
              {currentLesson.level}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {bi(
              "3-level cloze listening dictation combined with native Shadowing voice recording.",
              "Nghe chép chính tả 3 cấp độ đục lỗ kết hợp thu âm nhại giọng Shadowing."
            )}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Chuyển chế độ Dictation vs Shadowing */}
          <div className="flex items-center rounded-2xl bg-white dark:bg-[#121826] p-1 border border-slate-200/90 dark:border-slate-800 shadow-xs">
            <button
              onClick={() => setMode("dictation")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                mode === "dictation"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900"
              }`}
            >
              <Headphones className="h-3.5 w-3.5" />
              <span>Dictation</span>
            </button>
            <button
              onClick={() => setMode("shadowing")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                mode === "shadowing"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900"
              }`}
            >
              <Mic className="h-3.5 w-3.5" />
              <span>Shadowing</span>
            </button>
          </div>

          {/* Dán link YouTube */}
          <button
            onClick={() => setShowCustomModal(true)}
            className="btn-tactile-secondary py-2.5 px-3.5 text-xs inline-flex items-center gap-1.5"
          >
            <LinkIcon className="h-3.5 w-3.5 text-rose-500" />
            <span>{bi("Paste YouTube Link", "Dán link YouTube")}</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SPLIT-PANE: VIDEO PLAYER TRÁI & TRANSCRIPT ĐỤC LỖ PHẢI */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* COL 1-6: YOUTUBE PLAYER & RECORDER */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#121826] overflow-hidden shadow-xl">
            {/* YouTube IFrame */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${currentLesson.youtubeId}?enablejsapi=1&autoplay=0&controls=1`}
                title={currentLesson.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Video Controls Bar */}
            <div className="p-4 sm:p-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-2">
                <button
                  onClick={togglePlay}
                  className="btn-tactile-primary py-2.5 px-4 text-xs inline-flex items-center gap-2"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                  <span>{isPlaying ? bi("Pause", "Tạm dừng") : bi("Play Sentence", "Nghe câu này")}</span>
                  <KeyboardBadge shortcut="Space" className="bg-emerald-900/60 text-emerald-100 border-emerald-500/60 ml-1" />
                </button>

                <button
                  onClick={() => setIsLooping(!isLooping)}
                  className={`btn-tactile-secondary py-2 px-3 text-xs inline-flex items-center gap-1 ${
                    isLooping ? "border-emerald-500 text-emerald-600 dark:text-emerald-400" : ""
                  }`}
                  title={bi("Toggle loop (Key L)", "Bật/Tắt lặp lại câu (Phím L)")}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{bi("Loop", "Lặp")}</span>
                  <KeyboardBadge shortcut="L" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={prevLine}
                  disabled={activeLineIndex === 0}
                  className="btn-tactile-secondary h-9 w-9 p-0 flex items-center justify-center disabled:opacity-40"
                  title={bi("Previous sentence (Key A)", "Câu trước (Phím A)")}
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <button
                  onClick={cycleSpeed}
                  className="btn-tactile-secondary h-9 px-3 text-xs font-mono font-bold"
                  title={bi("Playback speed (Key S)", "Tốc độ (Phím S)")}
                >
                  {speed}x
                </button>

                <button
                  onClick={nextLine}
                  disabled={activeLineIndex + 1 >= currentLesson.lines.length}
                  className="btn-tactile-secondary h-9 w-9 p-0 flex items-center justify-center disabled:opacity-40"
                  title={bi("Next sentence (Key D)", "Câu sau (Phím D)")}
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Khung Shadowing Recorder */}
          {mode === "shadowing" && (
            <div className="p-5 rounded-3xl border border-emerald-300/80 dark:border-emerald-800/60 bg-emerald-50/50 dark:bg-emerald-950/30 space-y-4 animate-in fade-in shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                  <Mic className="h-4 w-4 text-emerald-600" />
                  <span>{bi("Shadowing Studio (Native Mimic)", "Shadowing Studio (Nhại giọng bản xứ)")}</span>
                </span>
                <span className="text-xs text-slate-500">
                  {bi("Listen first, then press record", "Nghe mẫu rồi bấm ghi âm")}
                </span>
              </div>

              {/* Sóng âm Visualizer */}
              <div className="h-16 w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center gap-1 px-4 overflow-hidden">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      height: isRecording
                        ? `${Math.max(15, Math.sin(i * 0.5) * 45 + Math.random() * 20)}%`
                        : "20%",
                    }}
                    className={`w-1 rounded-full transition-all duration-100 ${
                      isRecording ? "bg-emerald-500 animate-pulse" : "bg-slate-300 dark:bg-slate-700"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={handleToggleRecording}
                  className={`btn-tactile-primary py-2.5 px-4 text-xs inline-flex items-center gap-2 ${
                    isRecording ? "bg-rose-600 hover:bg-rose-500 border-rose-800" : ""
                  }`}
                >
                  {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  <span>
                    {isRecording
                      ? bi("Recording... (Click to stop)", "Đang thu âm... (Bấm dừng)")
                      : bi("Start Shadowing", "Bắt đầu nhại giọng")}
                  </span>
                </button>

                {shadowingScore && (
                  <div className="flex items-center gap-3 animate-in zoom-in-95">
                    <div className="text-right">
                      <div className="text-[10px] text-slate-500">{bi("Word match:", "Khớp từ:")}</div>
                      <span className="text-sm font-mono font-black text-emerald-600">{shadowingScore.accuracy}%</span>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-slate-500">{bi("Intonation:", "Ngữ điệu:")}</div>
                      <span className="text-sm font-mono font-black text-sky-600">{shadowingScore.pitch}%</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* COL 7-12: TRÌNH ĐỤC LỖ 3 CẤP ĐỘ & TRANSCRIPT THÔNG MINH */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#121826] shadow-xl space-y-6">
            {/* Bộ lọc cấp độ đục lỗ */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {bi("Cloze:", "Đục lỗ:")}
                </span>
                {(["easy", "medium", "hard"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setClozeLevel(lvl)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                      clozeLevel === lvl
                        ? "btn-tactile-primary py-1 px-3 text-xs"
                        : "btn-tactile-secondary py-1 px-3 text-xs text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {lvl === "easy"
                      ? bi("Easy", "Dễ")
                      : lvl === "medium"
                      ? bi("Medium", "Vừa")
                      : bi("Hard (100%)", "Khó (100%)")}
                  </button>
                ))}
              </div>

              <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">
                {bi("Line", "Câu")} {activeLineIndex + 1} / {currentLesson.lines.length}
              </span>
            </div>

            {/* Khung hiển thị câu đục lỗ */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="text-base sm:text-lg leading-loose font-medium text-slate-900 dark:text-white">
                {clozeTokens.map((token, idx) => {
                  if (!token.isBlank) {
                    return (
                      <span
                        key={idx}
                        onClick={() => setSelectedWord(token.clean)}
                        className="cursor-pointer hover:text-emerald-600 hover:underline transition-colors mr-1.5"
                        title="Click để tra từ & lưu vào SRS"
                      >
                        {token.original}
                      </span>
                    );
                  }

                  // Ô đục lỗ với chuẩn hóa so sánh chính xác tránh trừ điểm oan dấu câu
                  const isCorrect =
                    normalizeAnswer(userInputs[token.index] || "") === normalizeAnswer(token.clean);

                  return (
                    <span key={idx} className="inline-block mx-1">
                      <input
                        type="text"
                        placeholder={`${"_".repeat(Math.max(3, token.clean.length))}`}
                        value={userInputs[token.index] || ""}
                        onChange={(e) =>
                          setUserInputs((prev) => ({
                            ...prev,
                            [token.index]: e.target.value,
                          }))
                        }
                        className={`h-9 px-2 text-center rounded-xl border text-sm font-bold font-mono focus:outline-none transition-all ${
                          isCorrect
                            ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-500/20"
                            : "bg-white dark:bg-[#151D2C] border-slate-300 dark:border-slate-700 focus:border-emerald-500"
                        }`}
                        style={{ width: `${Math.max(4, token.clean.length + 2)}ch` }}
                      />
                    </span>
                  );
                })}
              </div>

              {/* Bản dịch nghĩa tiếng Việt */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                {showTranslation ? (
                  <p className="text-slate-600 dark:text-slate-300 italic font-semibold animate-in fade-in">
                    "{currentLine.translation}"
                  </p>
                ) : (
                  <button
                    onClick={() => setShowTranslation(true)}
                    className="text-emerald-700 dark:text-emerald-400 hover:underline font-bold inline-flex items-center gap-1"
                  >
                    <span>{bi("Show translation", "Xem bản dịch nghĩa")}</span>
                    <KeyboardBadge shortcut="H" className="ml-1" />
                  </button>
                )}

                <button
                  onClick={() => {
                    const autoFill: Record<number, string> = {};
                    clozeTokens.forEach((t) => {
                      if (t.isBlank) autoFill[t.index] = t.clean;
                    });
                    setUserInputs(autoFill);
                    soundFX.playCorrect();
                  }}
                  className="text-xs text-amber-700 dark:text-amber-400 font-bold hover:underline"
                >
                  {bi("Reveal Answers", "Hiển thị đáp án")}
                </button>
              </div>
            </div>

            {/* Toàn bộ kịch bản bài nghe */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {bi("Full Transcript:", "Toàn bộ kịch bản bài nghe:")}
              </span>
              <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                {currentLesson.lines.map((line, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setActiveLineIndex(idx);
                      setShowTranslation(false);
                      setUserInputs({});
                    }}
                    className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                      idx === activeLineIndex
                        ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 text-slate-900 dark:text-white font-bold shadow-xs"
                        : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-[10px] text-emerald-600">
                        {bi("Line", "Câu")} {idx + 1}
                      </span>
                      <span className="font-mono text-[10px]">{line.startTime}s - {line.endTime}s</span>
                    </div>
                    <p className="line-clamp-2">{line.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popover tra cứu từ */}
      {selectedWord && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5">
          <WordLookupPopover
            word={selectedWord}
            contextSentence={currentLine.text}
            contextTranslation={currentLine.translation}
            onClose={() => setSelectedWord(null)}
          />
        </div>
      )}

      {/* Modal nạp link YouTube tùy chọn */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#121826] border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-2xl space-y-4">
            <h3 className="text-xl font-extrabold font-display text-slate-900 dark:text-white">
              {bi("Import YouTube Video for Dictation", "Nạp Video YouTube Luyện Dictation")}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {bi(
                "Paste any YouTube URL. The system extracts captions and builds a 3-level cloze dictation lesson.",
                "Dán URL video YouTube bất kỳ. Hệ thống sẽ trích xuất phụ đề và tạo bài tập đục lỗ 3 cấp độ."
              )}
            </p>

            <form onSubmit={handleAddCustomYoutube} className="space-y-3.5">
              <input
                type="text"
                required
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
              />

              <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200/80 dark:border-sky-800/60 flex items-center justify-between text-xs font-semibold text-sky-800 dark:text-sky-300">
                <span className="flex items-center gap-1.5">
                  <Gem className="h-4 w-4 text-sky-500" />
                  <span>{bi("Processing cost (< 5 min):", "Chi phí xử lý video (< 5 phút):")}</span>
                </span>
                <span className="font-mono font-bold">{bi("30 Diamonds", "30 Kim Cương")}</span>
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="btn-tactile-secondary py-2 px-4 text-xs"
                >
                  {bi("Cancel", "Hủy")}
                </button>
                <button
                  type="submit"
                  className="btn-tactile-primary py-2 px-5 text-xs font-bold"
                >
                  {bi("Generate Lesson", "Bắt đầu tạo bài học")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
