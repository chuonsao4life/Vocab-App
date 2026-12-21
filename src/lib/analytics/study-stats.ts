import type { StudyLogItem } from "@/lib/supabase/progress-sync";

export interface WeeklyDayStat {
  dateStr: string;
  dayIndex: number; // 0 = Mon ... 6 = Sun
  words: number;
  done: boolean;
  isToday: boolean;
  isFuture: boolean;
}

export interface MonthCalendarDay {
  dayOfMonth: number;
  dateStr: string;
  words: number;
  isToday: boolean;
  isFuture: boolean;
  intensity: 0 | 1 | 2 | 3;
}

export interface DashboardStudyStats {
  todayStr: string;
  todayWords: number;
  todayWeekdayIndex: number; // 0 = Mon ... 6 = Sun
  currentStreak: number;
  longestStreak: number;
  lastStudyDate: string | null;
  weeklyDays: WeeklyDayStat[];
  weeklyWords: number;
  weeklyGoal: number;
  weeklyGoalPercent: number;
  leadingOffset: number; // Empty slots before day 1 in Mon..Sun grid
  trailingEmptySlots: number;
  monthCalendar: MonthCalendarDay[];
  monthlyWords: number;
  prevMonthWords: number;
  monthGrowthPercent: number | null;
  retentionRate: number | null;
  avgReflexSeconds: number | null;
}

function toLocalYMD(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getIsoWeekdayIndex(d: Date): number {
  // JS getDay(): 0 = Sun, 1 = Mon ... 6 = Sat -> convert to 0 = Mon ... 6 = Sun
  return (d.getDay() + 6) % 7;
}

function getIntensity(words: number): 0 | 1 | 2 | 3 {
  if (words <= 0) return 0;
  if (words <= 15) return 1;
  if (words <= 30) return 2;
  return 3;
}

function addDaysYMD(dateStr: string, delta: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d + delta);
  return toLocalYMD(dt);
}

/**
 * Trích xuất danh sách cardId duy nhất từ metadata của 1 study_log (nếu có).
 * Hỗ trợ cả metadata.cardIds (mảng) và metadata.cardId (format đơn lẻ của Fast Card Review).
 */
function extractLogCardIds(log: StudyLogItem): string[] {
  const meta = log.metadata;
  if (!meta || typeof meta !== "object") return [];

  const ids: string[] = [];
  if (Array.isArray(meta.cardIds)) {
    for (const id of meta.cardIds) {
      if (typeof id === "string" && id.trim().length > 0) {
        ids.push(id.trim());
      }
    }
  }
  if (typeof meta.cardId === "string" && meta.cardId.trim().length > 0) {
    ids.push(meta.cardId.trim());
  }
  return ids;
}

/**
 * Tổng hợp số từ đã ôn theo từng ngày (YYYY-MM-DD), khử trùng các từ ôn lặp lại nhiều lần trong cùng 1 ngày:
 * - Các log có metadata.cardIds / metadata.cardId được gom vào Set theo từng ngày (mỗi cardId chỉ tính 1 lần/ngày).
 * - Các log cũ chưa có cardId hoặc hoạt động không gắn thẻ từ (vd: grammar) vẫn cộng words_reviewed như cũ.
 */
export function aggregateWordsByDate(logs: StudyLogItem[]): Map<string, number> {
  const uniqueCardsByDate = new Map<string, Set<string>>();
  const fallbackWordsByDate = new Map<string, number>();

  for (const log of logs) {
    if (!log.activity_date) continue;
    const cardIds = extractLogCardIds(log);
    if (cardIds.length > 0) {
      let set = uniqueCardsByDate.get(log.activity_date);
      if (!set) {
        set = new Set<string>();
        uniqueCardsByDate.set(log.activity_date, set);
      }
      for (const id of cardIds) {
        set.add(id);
      }
    } else {
      const prev = fallbackWordsByDate.get(log.activity_date) || 0;
      fallbackWordsByDate.set(log.activity_date, prev + Math.max(0, log.words_reviewed || 0));
    }
  }

  const allDates = new Set<string>([
    ...uniqueCardsByDate.keys(),
    ...fallbackWordsByDate.keys(),
  ]);

  const result = new Map<string, number>();
  for (const dateStr of allDates) {
    const uniqueCount = uniqueCardsByDate.get(dateStr)?.size || 0;
    const fallbackCount = fallbackWordsByDate.get(dateStr) || 0;
    result.set(dateStr, uniqueCount + fallbackCount);
  }
  return result;
}

/**
 * Tính chuỗi ngày học thật (currentStreak & longestStreak) trực tiếp từ study_logs.
 * - Chỉ tính những ngày có tổng words_reviewed > 0.
 * - Nếu chưa có ngày nào học => currentStreak = 0, longestStreak = 0.
 */
export function computeStreakFromLogs(
  logs: StudyLogItem[],
  now: Date = new Date()
): { currentStreak: number; longestStreak: number; lastStudyDate: string | null } {
  const wordsByDate = aggregateWordsByDate(logs);

  const activeDates = Array.from(wordsByDate.entries())
    .filter(([, count]) => count > 0)
    .map(([dateStr]) => dateStr)
    .sort(); // YYYY-MM-DD lexicographical sort = chronological sort

  if (activeDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0, lastStudyDate: null };
  }

  const activeSet = new Set(activeDates);
  const lastStudyDate = activeDates[activeDates.length - 1];

  // Tính longestStreak trên toàn bộ ngày có học
  let longestStreak = 1;
  let running = 1;
  for (let i = 1; i < activeDates.length; i++) {
    const expectedNext = addDaysYMD(activeDates[i - 1], 1);
    if (activeDates[i] === expectedNext) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 1;
    }
  }

  // Tính currentStreak: tính lùi từ hôm nay (hoặc hôm qua nếu hôm nay chưa học)
  const todayStr = toLocalYMD(now);
  const yesterdayStr = addDaysYMD(todayStr, -1);

  let cursor: string | null = null;
  if (activeSet.has(todayStr)) {
    cursor = todayStr;
  } else if (activeSet.has(yesterdayStr)) {
    cursor = yesterdayStr;
  }

  let currentStreak = 0;
  while (cursor && activeSet.has(cursor)) {
    currentStreak += 1;
    cursor = addDaysYMD(cursor, -1);
  }

  return { currentStreak, longestStreak, lastStudyDate };
}

export function computeDashboardStats(
  logs: StudyLogItem[],
  weeklyGoal: number = 100,
  now: Date = new Date()
): DashboardStudyStats {
  const safeGoal = Math.max(1, weeklyGoal);
  const todayStr = toLocalYMD(now);
  const todayWeekdayIndex = getIsoWeekdayIndex(now);

  // Aggregate unique words reviewed per YYYY-MM-DD
  const wordsByDate = aggregateWordsByDate(logs);

  const todayWords = wordsByDate.get(todayStr) || 0;

  // 1. Current ISO Week (Mon -> Sun)
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - todayWeekdayIndex);
  const weeklyDays: WeeklyDayStat[] = [];
  let weeklyWords = 0;

  for (let i = 0; i < 7; i++) {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    const dateStr = toLocalYMD(d);
    const words = wordsByDate.get(dateStr) || 0;
    weeklyWords += words;
    weeklyDays.push({
      dateStr,
      dayIndex: i,
      words,
      done: words > 0,
      isToday: dateStr === todayStr,
      isFuture: dateStr > todayStr,
    });
  }

  const weeklyGoalPercent = Math.min(100, Math.round((weeklyWords / safeGoal) * 100));

  // 2. Current Calendar Month Heatmap
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-indexed
  const firstOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingOffset = getIsoWeekdayIndex(firstOfMonth);

  const monthCalendar: MonthCalendarDay[] = [];
  let monthlyWords = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(year, month, day);
    const dateStr = toLocalYMD(d);
    const words = wordsByDate.get(dateStr) || 0;
    monthlyWords += words;
    monthCalendar.push({
      dayOfMonth: day,
      dateStr,
      words,
      isToday: dateStr === todayStr,
      isFuture: dateStr > todayStr,
      intensity: getIntensity(words),
    });
  }

  const totalCells = leadingOffset + daysInMonth;
  const trailingEmptySlots = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);

  // 3. Previous Calendar Month total & MoM growth
  const prevMonthDate = new Date(year, month - 1, 1);
  const prevPrefix = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth() + 1).padStart(2, "0")}-`;
  let prevMonthWords = 0;
  for (const [dateStr, words] of wordsByDate.entries()) {
    if (dateStr.startsWith(prevPrefix)) {
      prevMonthWords += words;
    }
  }

  const monthGrowthPercent =
    prevMonthWords > 0
      ? Math.round(((monthlyWords - prevMonthWords) / prevMonthWords) * 1000) / 10
      : null;

  // 4. Last 30 days retention rate & average reflex speed
  const cutoff30 = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 29);
  const cutoff30Str = toLocalYMD(cutoff30);

  let totalReviewed30 = 0;
  let totalCorrect30 = 0;
  let reflexSum = 0;
  let reflexCount = 0;

  for (const log of logs) {
    if (!log.activity_date || log.activity_date < cutoff30Str) continue;
    totalReviewed30 += Math.max(0, log.words_reviewed || 0);
    totalCorrect30 += Math.max(0, log.correct_count || 0);

    const avgSec =
      log.metadata && typeof log.metadata.avgResponseSec === "number"
        ? log.metadata.avgResponseSec
        : null;
    if (avgSec !== null && avgSec > 0) {
      reflexSum += avgSec;
      reflexCount += 1;
    }
  }

  const retentionRate =
    totalReviewed30 > 0
      ? Math.min(100, Math.round((totalCorrect30 / totalReviewed30) * 1000) / 10)
      : null;

  const avgReflexSeconds =
    reflexCount > 0 ? Math.round((reflexSum / reflexCount) * 10) / 10 : null;

  const streakInfo = computeStreakFromLogs(logs, now);

  return {
    todayStr,
    todayWords,
    todayWeekdayIndex,
    currentStreak: streakInfo.currentStreak,
    longestStreak: streakInfo.longestStreak,
    lastStudyDate: streakInfo.lastStudyDate,
    weeklyDays,
    weeklyWords,
    weeklyGoal: safeGoal,
    weeklyGoalPercent,
    leadingOffset,
    trailingEmptySlots,
    monthCalendar,
    monthlyWords,
    prevMonthWords,
    monthGrowthPercent,
    retentionRate,
    avgReflexSeconds,
  };
}
