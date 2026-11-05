"use client";

import * as React from "react";
import {
  BookOpen,
  Languages,
  Eye,
  EyeOff,
  CheckCircle2,
  BookmarkPlus,
  HelpCircle,
  Sparkles,
  BarChart2,
  Clock,
  ArrowRight,
} from "lucide-react";
import { soundFX } from "@/lib/audio";
import { WordLookupPopover } from "@/components/ui/word-lookup-popover";

interface BilingualParagraph {
  index: number;
  en: string;
  vi: string;
}

interface ReadingArticle {
  id: string;
  title: string;
  source: string;
  cefrLevel: string;
  lexicalStats: {
    totalWords: number;
    academicPercentage: number;
    readingTimeMinutes: number;
  };
  paragraphs: BilingualParagraph[];
  questions: Array<{
    id: string;
    type: "multiple_choice" | "true_false_not_given";
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
}

const SAMPLE_ARTICLE: ReadingArticle = {
  id: "art-1",
  title: "The Silent Rise of Megacities and Urban Biodiversity",
  source: "Global Environmental Review (Academic)",
  cefrLevel: "C1",
  lexicalStats: {
    totalWords: 340,
    academicPercentage: 24,
    readingTimeMinutes: 3,
  },
  paragraphs: [
    {
      index: 0,
      en: "In contemporary demographic studies, urbanization has escalated into an unprecedented global phenomenon. As rural populations migrate toward metropolitan conglomerates, local ecosystems face profound disruptions.",
      vi: "Trong các nghiên cứu nhân khẩu học đương đại, đô thị hóa đã leo thang thành một hiện tượng toàn cầu chưa từng có tiền lệ. Khi các quần thể dân cư nông thôn di cư về các tập đoàn đô thị lớn, các hệ sinh thái địa phương phải đối mặt với những xáo trộn sâu sắc.",
    },
    {
      index: 1,
      en: "However, conservationists argue that cities are not necessarily ecological wastelands. Many metropolitan areas have witnessed resilient wildlife species adapting to engineered infrastructure.",
      vi: "Tuy nhiên, các nhà bảo tồn lập luận rằng các thành phố không nhất thiết phải là những vùng đất hoang tàn sinh thái. Nhiều khu vực đô thị đã chứng kiến các loài động vật hoang dã kiên cường thích nghi với cơ sở hạ tầng nhân tạo.",
    },
    {
      index: 2,
      en: "To mitigate detrimental climate impacts, city planners must adopt pragmatic approaches that integrate green corridors into urban architecture.",
      vi: "Để giảm thiểu những tác động khí hậu bất lợi, các nhà quy hoạch thành phố phải áp dụng các cách tiếp cận thực tế, tích hợp các hành lang xanh vào kiến trúc đô thị.",
    },
  ],
  questions: [
    {
      id: "q1",
      type: "true_false_not_given",
      question: "According to paragraph 2, are all metropolitan areas considered ecological wastelands?",
      options: ["TRUE", "FALSE", "NOT GIVEN"],
      correctIndex: 1,
      explanation: "Đoạn 2 nêu rõ: 'conservationists argue that cities are not necessarily ecological wastelands' (các thành phố không nhất thiết là vùng hoang tàn).",
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "What approach should city planners take to lessen environmental damage?",
      options: [
        "Abandon existing metropolitan areas completely.",
        "Adopt pragmatic approaches integrating green corridors.",
        "Prohibit all human migration from rural sectors.",
        "Increase concrete infrastructure density.",
      ],
      correctIndex: 1,
      explanation: "Đoạn 3 kết luận: 'city planners must adopt pragmatic approaches that integrate green corridors'.",
    },
  ],
};

export default function ReadingStudioPage() {
  const [article, setArticle] = React.useState<ReadingArticle>(SAMPLE_ARTICLE);
  const [showTranslation, setShowTranslation] = React.useState(true);
  const [activeParagraphIndex, setActiveParagraphIndex] = React.useState(0);

  // Popover State khi click vào từ bất kỳ
  const [selectedWord, setSelectedWord] = React.useState<{
    word: string;
    sentenceEn: string;
    sentenceVi: string;
  } | null>(null);

  // Trắc nghiệm State
  const [userAnswers, setUserAnswers] = React.useState<Record<string, number>>({});
  const [showResults, setShowResults] = React.useState(false);

  const handleWordClick = (word: string, pEn: string, pVi: string) => {
    const clean = word.replace(/[^\w]/g, "");
    if (!clean) return;
    setSelectedWord({
      word: clean,
      sentenceEn: pEn,
      sentenceVi: pVi,
    });
  };

  const handleSelectAnswer = (qId: string, optIdx: number) => {
    setUserAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    article.questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctIndex) score++;
    });
    return score;
  };

  return (
    <div className="space-y-8 select-none">
      {/* ========================================================================= */}
      {/* 1. HEADER BÀI BÁO BENTO */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-3xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white">
              Đọc báo song ngữ & Luyện đọc IELTS
            </h1>
            <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-2xs">
              {article.cefrLevel}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Bản tin học thuật đối chiếu song song Anh - Việt. Nhấn vào bất kỳ từ nào để tra và lưu thẳng vào kho SRS.
          </p>
        </div>

        {/* Nút bật / tắt bản dịch */}
        <button
          onClick={() => setShowTranslation(!showTranslation)}
          className="btn-tactile-secondary py-2.5 px-4 text-xs inline-flex items-center gap-2"
        >
          {showTranslation ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          <span>{showTranslation ? "Ẩn cột dịch nghĩa" : "Hiện cột dịch nghĩa"}</span>
        </button>
      </div>

      {/* THƯỚC ĐO TỪ VỰNG CEFR & ĐỘ KHÓ */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 p-4 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 text-xs shadow-xs">
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-4 w-4 text-emerald-600" />
          <span>Tổng số từ: <strong className="font-mono font-bold text-slate-900 dark:text-white">{article.lexicalStats.totalWords}</strong></span>
        </div>
        <div className="flex items-center gap-2.5">
          <BarChart2 className="h-4 w-4 text-emerald-600" />
          <span>Từ học thuật: <strong className="font-mono font-bold text-slate-900 dark:text-white">{article.lexicalStats.academicPercentage}%</strong></span>
        </div>
        <div className="flex items-center gap-2.5">
          <Clock className="h-4 w-4 text-amber-500" />
          <span>Thời gian đọc: <strong className="font-mono font-bold text-slate-900 dark:text-white">{article.lexicalStats.readingTimeMinutes} phút</strong></span>
        </div>
      </div>

      {/* BỐ CỤC ĐỌC ĐỐI CHIẾU SONG NGỮ PARAGRAPH-BY-PARAGRAPH */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* CỘT NỘI DUNG BÀI ĐỌC (COL 1-8) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-xl space-y-6">
            <h2 className="text-xl sm:text-2xl font-black font-display text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3.5">
              {article.title}
            </h2>

            <div className="space-y-5">
              {article.paragraphs.map((p) => {
                const isSelected = activeParagraphIndex === p.index;

                return (
                  <div
                    key={p.index}
                    onClick={() => setActiveParagraphIndex(p.index)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 shadow-xs"
                        : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/80 dark:border-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    {/* Câu tiếng Anh */}
                    <div className="text-sm sm:text-base leading-relaxed text-slate-900 dark:text-white font-medium">
                      {p.en.split(/\s+/).map((word, wIdx) => (
                        <span
                          key={wIdx}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleWordClick(word, p.en, p.vi);
                          }}
                          className="cursor-pointer hover:bg-emerald-200/60 dark:hover:bg-emerald-900/60 hover:text-emerald-900 dark:hover:text-emerald-100 rounded px-0.5 transition-colors mr-1 inline-block"
                          title="Click để tra cứu & lưu vào SRS"
                        >
                          {word}
                        </span>
                      ))}
                    </div>

                    {/* Bản dịch tiếng Việt */}
                    {showTranslation && (
                      <div className="mt-3.5 pt-3.5 border-t border-slate-200/80 dark:border-slate-800 text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-normal animate-in fade-in">
                        {p.vi}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CỘT BÀI TẬP ĐỌC HIỂU IELTS (COL 9-12) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-base font-display text-slate-900 dark:text-white flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-emerald-600" />
                <span>Câu hỏi đọc hiểu IELTS</span>
              </h3>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600">
                {article.questions.length} câu
              </span>
            </div>

            <div className="space-y-6">
              {article.questions.map((q, idx) => (
                <div key={q.id} className="space-y-2.5 text-xs">
                  <div className="font-bold text-slate-900 dark:text-white">
                    Câu {idx + 1}: {q.question}
                  </div>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = userAnswers[q.id] === optIdx;
                      const isCorrect = q.correctIndex === optIdx;

                      let btnStyle = "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100";
                      if (showResults) {
                        if (isCorrect) btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200 font-bold";
                        else if (isChosen && !isCorrect) btnStyle = "border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200";
                      } else if (isChosen) {
                        btnStyle = "border-emerald-600 bg-emerald-600 text-white font-bold shadow-xs";
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={showResults}
                          onClick={() => handleSelectAnswer(q.id, optIdx)}
                          className={`w-full p-3 rounded-xl border text-left transition-all text-xs flex items-center justify-between shadow-2xs ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {showResults && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {showResults && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-[11px] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 animate-in fade-in">
                      💡 {q.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              {!showResults ? (
                <button
                  onClick={() => {
                    setShowResults(true);
                    soundFX.playCorrect();
                  }}
                  disabled={Object.keys(userAnswers).length < article.questions.length}
                  className="btn-tactile-primary w-full py-3 text-xs disabled:opacity-50"
                >
                  Kiểm tra đáp án
                </button>
              ) : (
                <div className="text-center space-y-2.5">
                  <div className="text-sm font-bold text-emerald-600 font-mono">
                    Kết quả: {calculateScore()} / {article.questions.length} câu đúng!
                  </div>
                  <button
                    onClick={() => setShowResults(false)}
                    className="btn-tactile-secondary w-full py-2.5 text-xs"
                  >
                    Làm lại bài này
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Popover tra cứu từ */}
      {selectedWord && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5">
          <WordLookupPopover
            word={selectedWord.word}
            contextSentence={selectedWord.sentenceEn}
            contextTranslation={selectedWord.sentenceVi}
            onClose={() => setSelectedWord(null)}
          />
        </div>
      )}
    </div>
  );
}
