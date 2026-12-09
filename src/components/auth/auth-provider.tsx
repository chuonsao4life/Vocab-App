"use client";

import * as React from "react";
import { User } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";
import { useGameStore } from "@/lib/store/use-game-store";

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
}

const AuthContext = React.createContext<AuthContextType>({
  user: null,
  profile: null,
  isLoading: true,
  signOut: async () => {},
  refreshProfile: async () => {},
  syncGamificationDelta: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  const supabase = React.useMemo(() => createClient(), []);

  const fetchProfile = React.useCallback(
    async (currentUser: User) => {
      try {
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
            "Học viên";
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
            coins: 100,
            streak_count: 1,
            longest_streak: 1,
            last_study_date: new Date().toISOString().split("T")[0],
            streak_freeze_active: false,
          });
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
      }
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase, fetchProfile]);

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
        const nextStreak = streakCount !== undefined ? Math.max(baseStreak, streakCount) : baseStreak;
        const nextLongest = Math.max(baseLongest, longestStreak ?? nextStreak, nextStreak);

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

  const handleSignOut = React.useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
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
