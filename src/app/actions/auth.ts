"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

export interface AuthActionResult {
  error?: string;
  success?: boolean;
  message?: string;
}

export async function login(formData: FormData): Promise<AuthActionResult> {
  const email = (formData.get("email") as string)?.trim();
  const password = formData.get("password") as string;
  const next = (formData.get("next") as string) || "/";

  if (!email || !password) {
    return { error: "Please enter both your email and password." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    let friendlyError = error.message;
    if (error.message.includes("Invalid login credentials")) {
      friendlyError = "Incorrect email or password. Please try again.";
    } else if (error.message.includes("Email not confirmed")) {
      friendlyError = "Your email has not been confirmed yet. Please check your inbox.";
    }
    return { error: friendlyError };
  }

  revalidatePath("/", "layout");
  redirect(next);
}

export async function signup(formData: FormData): Promise<AuthActionResult> {
  const email = (formData.get("email") as string)?.trim();
  const password = formData.get("password") as string;
  const displayName = (formData.get("displayName") as string)?.trim();
  const next = (formData.get("next") as string) || "/";

  if (!email || !password) {
    return { error: "Please enter both your email and password." };
  }

  if (password.length < 6) {
    return { error: "Password must be at least 6 characters long." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: displayName || email.split("@")[0],
        name: displayName || email.split("@")[0],
      },
    },
  });

  if (error) {
    let friendlyError = error.message;
    if (error.message.includes("User already registered")) {
      friendlyError = "This email is already registered. Please sign in instead.";
    }
    return { error: friendlyError };
  }

  // Nếu Supabase trả về session ngay (không bắt buộc email confirmation)
  if (data.session) {
    revalidatePath("/", "layout");
    redirect(next);
  }

  // Ngược lại, thông báo cần xác thực email
  return {
    success: true,
    message: "Sign-up successful! Please check your email to confirm your account before continuing.",
  };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
