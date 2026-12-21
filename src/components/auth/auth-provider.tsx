"use client";

import * as React from "react";
import { User } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";
import { useGameStore } from "@/lib/store/use-game-store";
import { useSrsSaver } from "@/lib/store/use-srs-saver";
import {
  fetchUserSrsProgress,
  fetchStudyLogs,
  insertStudyLog,
  type StudyLogItem,
} from "@/lib/supabase/progress-sync";
import { fetchUserDecksAndCards } from "@/lib/supabase/decks-sync";
import { computeStreakFromLogs } from "@/lib/analytics/study-stats";

export interface UserProfile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  role: "user" | "admin";
  coins: number;
  streak_count: number;
  longest_streak: number;
  last_study_date: string | null;
  streak_freeze_active: boolean;
}

export interface GamificationSyncPayload {
  coinsDelta?: number;
  streakCount?: number;
  longestStreak?: number;
  lastStudyDate?: string;
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  isLoading: boolean;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  syncGamificationDelta: (payload: GamificationSyncPayload) => Promise<void>;
  logStudySession: (log: Omit<StudyLogItem, "id" | "created_at">) => Promise<void>;
}

const AuthContext = React.createContext<AuthContextType>({
  user: null,
  profile: null,
  isLoading: true,
  signOut: async () => {},
  refreshProfile: async () => {},
  syncGamificationDelta: async () => {},
  logStudySession: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  const supabase = React.useMemo(() => createClient(), []);

  const fetchProfile = React.useCallback(
    async (currentUser: User) => {
      try {
        // Chỉ xóa dữ liệu local nếu phát hiện đổi sang tài khoản khác (chống lẫn deck giữa 2 user)
        const prevOwnerUserId = useSrsSaver.getState().ownerUserId;
        if (prevOwnerUserId && prevOwnerUserId !== currentUser.id) {
          useSrsSaver.getState().resetSrsProgressLocal();
          useGameStore.getState().resetUserProgress();
        }

        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", currentUser.id)
          .single();

        if (data && !error) {
          const loadedProfile = data as UserProfile;
          setProfile(loadedProfile);
          useGameStore
            .getState()
            .syncEconomyFromProfile(
              loadedProfile.coins,
              loadedProfile.streak_count,
              loadedProfile.longest_streak
            );
        } else {
          // Fallback từ metadata nếu trigger chưa kịp ghi
          const metaName =
            currentUser.user_metadata?.full_name ||
            currentUser.user_metadata?.name ||
            currentUser.email?.split("@")[0] ||
            "Learner";
          const metaAvatar =
            currentUser.user_metadata?.avatar_url ||
            currentUser.user_metadata?.picture ||
            null;
          const metaRole =
            currentUser.app_metadata?.role ||
            currentUser.user_metadata?.role ||
            "user";

          setProfile({
            id: currentUser.id,
            display_name: metaName,
            avatar_url: metaAvatar,
            role: metaRole as "user" | "admin",
            coins: 0,
            streak_count: 0,
            longest_streak: 0,
            last_study_date: null,
            streak_freeze_active: false,
          });
          useGameStore.getState().syncEconomyFromProfile(0, 0, 0);
        }

        // Hydrate bộ từ cá nhân, tiến độ SRS thật & nhật ký học thật từ Supabase song song
        const [decksData, srsRows, logs] = await Promise.all([
          fetchUserDecksAndCards(currentUser.id),
          fetchUserSrsProgress(currentUser.id),
          fetchStudyLogs(currentUser.id, 65),
        ]);
        if (decksData.available) {
          useSrsSaver
            .getState()
            .hydrateCustomDecksFromRemote(currentUser.id, decksData.decks, decksData.cards);
        } else {
          useSrsSaver
            .getState()
            .setSyncError(decksData.error || "Không thể tải bộ từ từ máy chủ");
        }
        useSrsSaver.getState().hydrateSrsFromRemote(currentUser.id, srsRows);
        useGameStore.getState().setStudyLogs(logs);

        // Chuẩn hóa streak theo study_logs thật (sửa lỗi tài khoản mới bị trigger cũ gắn streak = 1 khi 0 từ)
        const realStreak = computeStreakFromLogs(logs);
        setProfile((prev) =>
          prev
            ? {
                ...prev,
                streak_count: realStreak.currentStreak,
                longest_streak: realStreak.longestStreak,
                last_study_date: realStreak.lastStudyDate,
              }
            : prev
        );

        if (
          data &&
          !error &&
          (data.streak_count !== realStreak.currentStreak ||
            data.longest_streak !== realStreak.longestStreak)
        ) {
          void supabase
            .from("profiles")
            .update({
              streak_count: realStreak.currentStreak,
              longest_streak: realStreak.longestStreak,
              last_study_date: realStreak.lastStudyDate,
            })
            .eq("id", currentUser.id);
        }
      } catch (err) {
        console.error("Lỗi khi tải profile:", err);
      }
    },
    [supabase]
  );

  const refreshProfile = React.useCallback(async () => {
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser();
    if (currentUser) {
      setUser(currentUser);
      await fetchProfile(currentUser);
    } else {
      setUser(null);
      setProfile(null);
    }
  }, [supabase, fetchProfile]);

  React.useEffect(() => {
    let isMounted = true;

    async function initAuth() {
      try {
        const timeoutPromise = new Promise<{ data: { user: null } }>((resolve) =>
          setTimeout(() => resolve({ data: { user: null } }), 3000)
        );
        const {
          data: { user: initialUser },
        } = await Promise.race([supabase.auth.getUser(), timeoutPromise]);

        if (isMounted) {
          if (initialUser) {
            setUser(initialUser);
            await fetchProfile(initialUser);
          } else {
            setUser(null);
            setProfile(null);
          }
        }
      } catch (err) {
        console.error("Init auth error:", err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    initAuth();

    // Listen to Supabase auth events
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user);
      } else {
        setUser(null);
        setProfile(null);
        // Chỉ xóa sạch local decks khi user chủ động đăng xuất (SIGNED_OUT).
        // Tránh xóa oan deck cá nhân khi INITIAL_SESSION trả null hoặc session/token hết hạn tạm thời.
        if (event === "SIGNED_OUT") {
          useSrsSaver.getState().resetSrsProgressLocal();
          useGameStore.getState().resetUserProgress();
        } else {
          useSrsSaver.getState().detachSyncedSession();
        }
      }
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase, fetchProfile]);

  // Tự động đẩy lại các deck/card chờ đồng bộ khi trình duyệt có mạng trở lại
  React.useEffect(() => {
    if (!user) return;
    const handleOnline = () => {
      void useSrsSaver.getState().flushPendingSync(user.id);
    };
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("online", handleOnline);
    };
  }, [user]);

  const syncGamificationDelta = React.useCallback(
    async ({ coinsDelta = 0, streakCount, longestStreak, lastStudyDate }: GamificationSyncPayload) => {
      if (!user) return;

      const today = lastStudyDate || new Date().toISOString().split("T")[0];
      let nextValues: {
        coins: number;
        streak_count: number;
        longest_streak: number;
        last_study_date: string;
      } | null = null;

      setProfile((prev) => {
        const baseCoins = prev?.coins ?? useGameStore.getState().coins ?? 0;
        const baseStreak = prev?.streak_count ?? useGameStore.getState().currentStreak ?? 1;
        const baseLongest = prev?.longest_streak ?? useGameStore.getState().longestStreak ?? baseStreak;

        const nextCoins = Math.max(0, baseCoins + coinsDelta);
        const nextStreak = streakCount !== undefined ? streakCount : baseStreak;
        const nextLongest = Math.max(
          longestStreak ?? baseLongest,
          nextStreak
        );

        nextValues = {
          coins: nextCoins,
          streak_count: nextStreak,
          longest_streak: nextLongest,
          last_study_date: today,
        };

        if (!prev) return prev;
        return {
          ...prev,
          ...nextValues,
        };
      });

      if (!nextValues) return;

      try {
        const { error } = await supabase
          .from("profiles")
          .update(nextValues)
          .eq("id", user.id);

        if (error) {
          console.warn("Could not persist gamification delta to Supabase profiles:", error.message);
        }
      } catch (err) {
        console.warn("Failed to sync gamification delta:", err);
      }
    },
    [user, supabase]
  );

  const logStudySession = React.useCallback(
    async (log: Omit<StudyLogItem, "id" | "created_at">) => {
      if (!user) return;
      const saved = await insertStudyLog(user.id, log);
      if (saved) {
        useGameStore.getState().appendStudyLog(saved);
      }
    },
    [user]
  );

  const handleSignOut = React.useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    useSrsSaver.getState().resetSrsProgressLocal();
    useGameStore.getState().resetUserProgress();
    window.location.href = "/login";
  }, [supabase]);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isLoading,
        signOut: handleSignOut,
        refreshProfile,
        syncGamificationDelta,
        logStudySession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
