"use client";

import * as React from "react";
import { Volume2, BookmarkPlus, Check, Sparkles, X } from "lucide-react";
import { soundFX } from "@/lib/audio";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import { useI18n } from "@/lib/i18n";

interface WordLookupPopoverProps {
  word: string;
  contextSentence?: string;
  contextTranslation?: string;
  onClose?: () => void;
  className?: string;
}

// Từ điển ngữ cảnh mẫu
const DICTIONARY_LOOKUP: Record<string, { ipa: string; pos: string; meaning: string }> = {
  resilient: { ipa: "/rɪˈzɪl.jənt/", pos: "adj", meaning: "kiên cường, có khả năng phục hồi nhanh chóng" },
  unprecedented: { ipa: "/ʌnˈpres.ɪ.den.tɪd/", pos: "adj", meaning: "chưa từng có tiền lệ, chưa từng xảy ra" },
  detrimental: { ipa: "/ˌdet.rɪˈmen.təl/", pos: "adj", meaning: "gây tổn hại nghiêm trọng, bất lợi" },
  mitigate: { ipa: "/ˈmɪt.ɪ.ɡeɪt/", pos: "verb", meaning: "giảm nhẹ, xoa dịu hậu quả tiêu cực" },
  ubiquitous: { ipa: "/juːˈbɪk.wə.təs/", pos: "adj", meaning: "phổ biến khắp nơi, nhan nhản" },
  ambiguous: { ipa: "/æmˈbɪɡ.ju.əs/", pos: "adj", meaning: "mơ hồ, nước đôi, khó hiểu" },
  scrutinize: { ipa: "/ˈskruː.tɪ.naɪz/", pos: "verb", meaning: "soi xét kỹ lưỡng, kiểm tra tỉ mỉ" },
  pragmatic: { ipa: "/præɡˈmæt.ɪk/", pos: "adj", meaning: "thực tế, thực dụng, dựa trên tính khả thi" },
  congestion: { ipa: "/kənˈdʒes.tʃən/", pos: "noun", meaning: "sự tắc nghẽn, kẹt xe" },
  biodiversity: { ipa: "/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/", pos: "noun", meaning: "đa dạng sinh học" },
  serendipity: { ipa: "/ˌser.ənˈdɪp.ə.ti/", pos: "noun", meaning: "sự tình cờ may mắn phát hiện điều tốt đẹp" },
  conglomerate: { ipa: "/kənˈɡlɒm.ər.ət/", pos: "noun", meaning: "tập đoàn kinh tế lớn, cụm đô thị lớn" },
  infrastructure: { ipa: "/ˈɪn.frəˌstrʌk.tʃər/", pos: "noun", meaning: "cơ sở hạ tầng (giao thông, điện nước)" },
  escalate: { ipa: "/ˈes.kə.leɪt/", pos: "verb", meaning: "leo thang, gia tăng nhanh chóng" },
  predominant: { ipa: "/prɪˈdɒm.ɪ.nənt/", pos: "adj", meaning: "chiếm ưu thế, nổi bật nhất" },
  demographic: { ipa: "/ˌdem.əˈɡræf.ɪk/", pos: "adj", meaning: "thuộc nhân khẩu học, dân số học" },
  urbanization: { ipa: "/ˌɜː.bən.aɪˈzeɪ.ʃən/", pos: "noun", meaning: "quá trình đô thị hóa" },
  phenomenon: { ipa: "/fəˈnɒm.ɪ.nən/", pos: "noun", meaning: "hiện tượng (xã hội, tự nhiên)" },
  reimburse: { ipa: "/ˌriː.ɪmˈbɜːs/", pos: "verb", meaning: "hoàn tiền, bồi hoàn chi phí công tác" },
  vendor: { ipa: "/ˈven.dər/", pos: "noun", meaning: "nhà cung cấp, bên bán hàng" },
};

export function WordLookupPopover({
  word,
  contextSentence,
  contextTranslation,
  onClose,
  className,
}: WordLookupPopoverProps) {
  const { bi } = useI18n();
  const { saveWordToSrs } = useSrsSaver();
  const [isSaved, setIsSaved] = React.useState(false);

  const cleanWord = word.replace(/[^\w]/g, "").toLowerCase();
  const lookup = DICTIONARY_LOOKUP[cleanWord] || {
    ipa: `/${cleanWord}/`,
    pos: "vocab",
    meaning: bi(`Contextual meaning of "${word}"`, `nghĩa ngữ cảnh của từ "${word}"`),
  };

  const handleSave = () => {
    saveWordToSrs({
      word: cleanWord,
      meaning: lookup.meaning,
      phoneticIpa: lookup.ipa,
      partOfSpeech: lookup.pos,
      exampleEn: contextSentence || `Example sentence for ${cleanWord}.`,
      exampleVi: contextTranslation || `Câu ví dụ minh họa cho từ ${cleanWord}.`,
    });
    setIsSaved(true);
  };

  return (
    <div className={`p-5 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-2xl backdrop-blur-md space-y-3 z-50 text-left min-w-[280px] max-w-sm ${className || ""}`}>
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <span className="text-xl font-black font-display text-slate-900 dark:text-white">{cleanWord}</span>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
            {lookup.pos}
          </span>
          <button
            className="h-7 w-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 text-slate-500 hover:text-emerald-600 transition-colors flex items-center justify-center shadow-2xs"
            onClick={() => soundFX.speak(cleanWord, "en-US")}
            title={bi("Listen to pronunciation", "Nghe phát âm")}
          >
            <Volume2 className="h-3.5 w-3.5" />
          </button>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">{lookup.ipa}</div>
      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-snug">{lookup.meaning}</p>

      {contextSentence && (
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-[11px] text-slate-500 italic border border-slate-100 dark:border-slate-800 line-clamp-2">
          "{contextSentence}"
        </div>
      )}

      <div className="pt-2">
        <button
          onClick={handleSave}
          disabled={isSaved}
          className={`w-full py-2.5 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
            isSaved
              ? "btn-tactile-secondary text-emerald-700 dark:text-emerald-300"
              : "btn-tactile-primary"
          }`}
        >
          {isSaved ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              <span>{bi("Saved to SRS (Level 0)", "Đã lưu vào SRS (Cấp 0)")}</span>
            </>
          ) : (
            <>
              <BookmarkPlus className="h-3.5 w-3.5" />
              <span>{bi("Save to SRS Deck", "Lưu vào bộ từ SRS")}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
