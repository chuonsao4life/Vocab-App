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

export function computeDashboardStats(
  logs: StudyLogItem[],
  weeklyGoal: number = 100,
  now: Date = new Date()
): DashboardStudyStats {
  const safeGoal = Math.max(1, weeklyGoal);
  const todayStr = toLocalYMD(now);
  const todayWeekdayIndex = getIsoWeekdayIndex(now);

  // Aggregate words_reviewed per YYYY-MM-DD
  const wordsByDate = new Map<string, number>();
  for (const log of logs) {
    if (!log.activity_date) continue;
    const prev = wordsByDate.get(log.activity_date) || 0;
    wordsByDate.set(log.activity_date, prev + Math.max(0, log.words_reviewed || 0));
  }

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

  return {
    todayStr,
    todayWords,
    todayWeekdayIndex,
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
