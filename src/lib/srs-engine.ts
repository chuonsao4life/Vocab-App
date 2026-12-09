// ============================================================================
// DATE-BASED SPACED REPETITION ENGINE (SRS LEITNER STANDARDIZED)
// Quản lý hàng đợi ôn tập theo ngày thực tế (Due Today + Overdue + New)
// ============================================================================

import type { Locale } from "@/lib/i18n";

export type SrsRating = "again" | "hard" | "good" | "easy";

export interface SrsScheduleResult {
  newLevel: number;
  level: number;
  intervalDays: number;
  nextReviewDate: string; // YYYY-MM-DD
  intervalLabel: string;
}

// Format ngày hiển thị dạng DD/MM/YYYY
export function formatDateDisplay(dateStr?: string, locale: Locale = "en"): string {
  if (!dateStr) return locale === "vi" ? "Hôm nay" : "Today";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const [y, m, d] = parts;
  return locale === "vi" ? `${d}/${m}/${y}` : `${m}/${d}/${y}`;
}

// Lấy chuỗi ngày hôm nay YYYY-MM-DD
export function getTodayString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Cộng thêm n ngày vào một chuỗi ngày YYYY-MM-DD
export function addDays(dateStr: string, days: number): string {
  if (!dateStr) dateStr = getTodayString();
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Kiểm tra thẻ có đến hạn hôm nay hoặc quá hạn hay không
export function isCardDue(
  card: { nextReviewDate?: string; srsLevel: number },
  todayStr = getTodayString()
): boolean {
  // Thẻ mới (Level 0) chưa học luôn nằm trong hàng đợi cần ôn
  if (card.srsLevel === 0) return true;
  if (!card.nextReviewDate) return true;
  return card.nextReviewDate <= todayStr;
}

// Kiểm tra thẻ có bị quá hạn (ngày ôn < hôm nay) hay không
export function isCardOverdue(
  card: { nextReviewDate?: string; srsLevel: number },
  todayStr = getTodayString()
): boolean {
  if (card.srsLevel === 0) return false;
  if (!card.nextReviewDate) return false;
  return card.nextReviewDate < todayStr;
}

// Kiểm tra thẻ đến hạn vào đúng ngày hôm nay
export function isCardDueToday(
  card: { nextReviewDate?: string; srsLevel: number },
  todayStr = getTodayString()
): boolean {
  if (card.srsLevel === 0) return false;
  if (!card.nextReviewDate) return true;
  return card.nextReviewDate === todayStr;
}

// Kiểm tra thẻ mới
export function isCardNew(card: { srsLevel: number }): boolean {
  return card.srsLevel === 0;
}

// Tính số ngày chênh lệch giữa ngày ôn và hôm nay
export function getDaysDifference(targetDateStr: string, todayStr = getTodayString()): number {
  if (!targetDateStr) return 0;
  const [y1, m1, d1] = todayStr.split("-").map(Number);
  const [y2, m2, d2] = targetDateStr.split("-").map(Number);
  const t1 = new Date(y1, m1 - 1, d1).getTime();
  const t2 = new Date(y2, m2 - 1, d2).getTime();
  return Math.round((t2 - t1) / (1000 * 60 * 60 * 24));
}

// Trả về nhãn trạng thái trực quan và class màu cho từng thẻ từ vựng
export function getCardReviewStatus(
  card: { nextReviewDate?: string; srsLevel: number },
  todayStr = getTodayString(),
  locale: Locale = "en"
): {
  status: "new" | "overdue" | "due_today" | "learning" | "mastered";
  label: string;
  badgeClass: string;
  badgeStyle: string;
} {
  const isVi = locale === "vi";

  if (card.srsLevel === 0) {
    const badgeClass =
      "bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300 border border-sky-200 dark:border-sky-800";
    return {
      status: "new",
      label: isVi ? "Mới (Chưa học)" : "New (Unlearned)",
      badgeClass,
      badgeStyle: badgeClass,
    };
  }

  const diffDays = getDaysDifference(card.nextReviewDate || todayStr, todayStr);

  if (diffDays < 0) {
    const overdueDays = Math.abs(diffDays);
    const badgeClass =
      "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-bold";
    return {
      status: "overdue",
      label: isVi
        ? `Quá hạn ${overdueDays} ngày`
        : `Overdue ${overdueDays} ${overdueDays === 1 ? "day" : "days"}`,
      badgeClass,
      badgeStyle: badgeClass,
    };
  }

  if (diffDays === 0) {
    const badgeClass =
      "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-300/80 dark:border-amber-700 font-bold";
    return {
      status: "due_today",
      label: isVi ? "Cần ôn hôm nay" : "Due today",
      badgeClass,
      badgeStyle: badgeClass,
    };
  }

  if (card.srsLevel === 5) {
    const badgeClass =
      "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-300/80 dark:border-emerald-700 font-medium";
    return {
      status: "mastered",
      label: isVi
        ? `Đã thuộc (Ôn sau ${diffDays} ngày)`
        : `Mastered (in ${diffDays}d)`,
      badgeClass,
      badgeStyle: badgeClass,
    };
  }

  const badgeClass =
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700";
  return {
    status: "learning",
    label: isVi
      ? `Ôn sau ${diffDays} ngày`
      : `Review in ${diffDays} ${diffDays === 1 ? "day" : "days"}`,
    badgeClass,
    badgeStyle: badgeClass,
  };
}

// Bảng tính khoảng thời gian dự kiến (Preview Interval) cho 4 nút đánh giá
export function getButtonIntervalPreview(
  currentLevel: number,
  locale: Locale = "en"
): {
  again: string;
  hard: string;
  good: string;
  easy: string;
} {
  const isVi = locale === "vi";
  const goodDays = [1, 1, 3, 7, 14, 30];
  const nextGoodLevel = Math.min(5, currentLevel + 1);
  const nextGoodDays = goodDays[nextGoodLevel] || 1;

  const easyDays = [2, 2, 5, 10, 21, 45];
  const nextEasyLevel = Math.min(5, currentLevel + 1);
  const nextEasyDays = easyDays[nextEasyLevel] || 2;

  return {
    again: isVi ? "< 10 phút" : "< 10m",
    hard: isVi ? "1 ngày" : "1 day",
    good: isVi ? `${nextGoodDays} ngày` : `${nextGoodDays} ${nextGoodDays === 1 ? "day" : "days"}`,
    easy: isVi ? `${nextEasyDays} ngày` : `${nextEasyDays} ${nextEasyDays === 1 ? "day" : "days"}`,
  };
}

// Tính toán cập nhật Level và Ngày ôn tiếp theo khi người học đánh giá
export function calculateSrsRating(
  currentLevel: number,
  rating: SrsRating,
  todayStr = getTodayString(),
  locale: Locale = "en"
): SrsScheduleResult {
  const isVi = locale === "vi";
  switch (rating) {
    case "again": {
      const newLevel = Math.max(0, currentLevel > 2 ? 1 : 0);
      return {
        newLevel,
        level: newLevel,
        intervalDays: 0,
        nextReviewDate: todayStr,
        intervalLabel: isVi ? "< 10 phút" : "< 10m",
      };
    }

    case "hard": {
      const newLevel = Math.max(1, currentLevel);
      return {
        newLevel,
        level: newLevel,
        intervalDays: 1,
        nextReviewDate: addDays(todayStr, 1),
        intervalLabel: isVi ? "1 ngày" : "1 day",
      };
    }

    case "good": {
      const newLevel = Math.min(5, currentLevel + 1);
      const intervals = [1, 1, 3, 7, 14, 30];
      const intervalDays = intervals[newLevel] || 1;
      return {
        newLevel,
        level: newLevel,
        intervalDays,
        nextReviewDate: addDays(todayStr, intervalDays),
        intervalLabel: isVi
          ? `${intervalDays} ngày`
          : `${intervalDays} ${intervalDays === 1 ? "day" : "days"}`,
      };
    }

    case "easy": {
      const newLevel = Math.min(5, currentLevel + 1);
      const intervals = [2, 2, 5, 10, 21, 45];
      const intervalDays = intervals[newLevel] || 2;
      return {
        newLevel,
        level: newLevel,
        intervalDays,
        nextReviewDate: addDays(todayStr, intervalDays),
        intervalLabel: isVi
          ? `${intervalDays} ngày`
          : `${intervalDays} ${intervalDays === 1 ? "day" : "days"}`,
      };
    }
  }
}
