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
    return { error: "Vui lòng nhập đầy đủ Email và Mật khẩu." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    let friendlyError = error.message;
    if (error.message.includes("Invalid login credentials")) {
      friendlyError = "Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại.";
    } else if (error.message.includes("Email not confirmed")) {
      friendlyError = "Email của bạn chưa được xác nhận. Vui lòng kiểm tra hộp thư.";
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
    return { error: "Vui lòng nhập đầy đủ Email và Mật khẩu." };
  }

  if (password.length < 6) {
    return { error: "Mật khẩu bảo mật phải có ít nhất 6 ký tự." };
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
      friendlyError = "Email này đã được đăng ký. Vui lòng chuyển sang Đăng nhập.";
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
    message: "Đăng ký thành công! Vui lòng kiểm tra email của bạn để xác nhận tài khoản trước khi tiếp tục.",
  };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
