import { createClient } from "@/utils/supabase/client";
import { getTodayString } from "@/lib/srs-engine";

export interface RemoteSrsProgressRecord {
  card_id: string;
  deck_id: string;
  srs_level: number;
  next_review_date: string; // YYYY-MM-DD
  last_reviewed_at: string | null;
  repetitions: number;
  lapses: number;
}

export interface StudyLogItem {
  id?: string;
  activity_date: string; // YYYY-MM-DD
  mode: string;
  words_reviewed: number;
  correct_count: number;
  coins_earned: number;
  metadata?: Record<string, unknown>;
  created_at?: string;
}

export interface UpsertSrsProgressParams {
  cardId: string;
  deckId: string;
  srsLevel: number;
  nextReviewDate: string; // YYYY-MM-DD
  isCorrect?: boolean;
}

/**
 * Tải toàn bộ tiến độ SRS cá nhân của user từ bảng public.user_srs_progress.
 */
export async function fetchUserSrsProgress(
  userId: string
): Promise<RemoteSrsProgressRecord[]> {
  if (!userId) return [];
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("user_srs_progress")
      .select("card_id, deck_id, srs_level, next_review_date, last_reviewed_at, repetitions, lapses")
      .eq("user_id", userId);

    if (error) {
      console.warn("Could not fetch user_srs_progress:", error.message);
      return [];
    }
    return (data || []) as RemoteSrsProgressRecord[];
  } catch (err) {
    console.warn("Failed to fetch user_srs_progress:", err);
    return [];
  }
}

/**
 * Upsert tiến độ SRS của 1 thẻ vào public.user_srs_progress.
 */
export async function upsertCardSrsProgress(
  userId: string,
  params: UpsertSrsProgressParams
): Promise<void> {
  if (!userId || !params.cardId) return;
  try {
    const supabase = createClient();
    const nowIso = new Date().toISOString();

    const { data: existing } = await supabase
      .from("user_srs_progress")
      .select("repetitions, lapses")
      .eq("user_id", userId)
      .eq("card_id", params.cardId)
      .maybeSingle();

    const prevReps = existing?.repetitions ?? 0;
    const prevLapses = existing?.lapses ?? 0;

    const { error } = await supabase.from("user_srs_progress").upsert(
      {
        user_id: userId,
        card_id: params.cardId,
        deck_id: params.deckId || "personal-my-words",
        srs_level: Math.max(0, Math.min(5, params.srsLevel)),
        next_review_date: params.nextReviewDate || getTodayString(),
        last_reviewed_at: nowIso,
        repetitions: prevReps + 1,
        lapses: params.isCorrect === false ? prevLapses + 1 : prevLapses,
        updated_at: nowIso,
      },
      { onConflict: "user_id,card_id" }
    );

    if (error) {
      console.warn("Could not upsert user_srs_progress:", error.message);
    }
  } catch (err) {
    console.warn("Failed to upsert user_srs_progress:", err);
  }
}

/**
 * Reset tiến độ SRS hàng loạt trên Supabase khi user reset thẻ trong /decks.
 */
export async function resetCardsSrsProgress(
  userId: string,
  cardIds: string[]
): Promise<void> {
  if (!userId || cardIds.length === 0) return;
  try {
    const supabase = createClient();
    const today = getTodayString();
    const { error } = await supabase
      .from("user_srs_progress")
      .update({
        srs_level: 0,
        next_review_date: today,
        last_reviewed_at: null,
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", userId)
      .in("card_id", cardIds);

    if (error) {
      console.warn("Could not reset user_srs_progress:", error.message);
    }
  } catch (err) {
    console.warn("Failed to reset user_srs_progress:", err);
  }
}

/**
 * Tải nhật ký học tập trong N ngày gần nhất (mặc định 65 ngày để tính tháng này vs tháng trước).
 */
export async function fetchStudyLogs(
  userId: string,
  days: number = 65
): Promise<StudyLogItem[]> {
  if (!userId) return [];
  try {
    const supabase = createClient();
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffStr = `${cutoff.getFullYear()}-${String(cutoff.getMonth() + 1).padStart(2, "0")}-${String(
      cutoff.getDate()
    ).padStart(2, "0")}`;

    const { data, error } = await supabase
      .from("study_logs")
      .select("id, activity_date, mode, words_reviewed, correct_count, coins_earned, metadata, created_at")
      .eq("user_id", userId)
      .gte("activity_date", cutoffStr)
      .order("activity_date", { ascending: false });

    if (error) {
      console.warn("Could not fetch study_logs:", error.message);
      return [];
    }
    return (data || []) as StudyLogItem[];
  } catch (err) {
    console.warn("Failed to fetch study_logs:", err);
    return [];
  }
}

/**
 * Ghi nhận 1 phiên học thật vào public.study_logs.
 */
export async function insertStudyLog(
  userId: string,
  log: Omit<StudyLogItem, "id" | "created_at">
): Promise<StudyLogItem | null> {
  if (!userId) return null;
  try {
    const supabase = createClient();
    const payload = {
      user_id: userId,
      activity_date: log.activity_date || getTodayString(),
      mode: log.mode,
      words_reviewed: Math.max(0, log.words_reviewed),
      correct_count: Math.max(0, log.correct_count),
      coins_earned: Math.max(0, log.coins_earned),
      metadata: log.metadata ?? {},
    };

    const { data, error } = await supabase
      .from("study_logs")
      .insert(payload)
      .select("id, activity_date, mode, words_reviewed, correct_count, coins_earned, metadata, created_at")
      .single();

    if (error) {
      console.warn("Could not insert study_logs:", error.message);
      return {
        ...log,
        activity_date: payload.activity_date,
        created_at: new Date().toISOString(),
      };
    }

    return data as StudyLogItem;
  } catch (err) {
    console.warn("Failed to insert study_logs:", err);
    return {
      ...log,
      activity_date: log.activity_date || getTodayString(),
      created_at: new Date().toISOString(),
    };
  }
}
