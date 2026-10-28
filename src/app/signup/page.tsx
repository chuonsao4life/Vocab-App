"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Sparkles,
  User,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  Flame,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Layers,
  Coins,
  Gift,
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";

  const [displayName, setDisplayName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);

  const supabase = React.useMemo(() => createClient(), []);

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setErrorMessage("Vui lòng điền đầy đủ Email và Mật khẩu.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Mật khẩu bảo mật phải có ít nhất 6 ký tự.");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: displayName.trim() || email.split("@")[0],
            name: displayName.trim() || email.split("@")[0],
          },
        },
      });

      if (error) {
        if (error.message.includes("User already registered")) {
          setErrorMessage("Email này đã được đăng ký. Vui lòng chuyển sang Đăng nhập.");
        } else {
          setErrorMessage(error.message);
        }
        setIsLoading(false);
        return;
      }

      // Nếu Supabase trả về session ngay lập tức
      if (data.session) {
        router.push(next);
        router.refresh();
        return;
      }

      // Nếu cần xác thực email
      setSuccessMessage(
        "Tài khoản đã tạo thành công! Một email xác nhận đã được gửi đến hòm thư của bạn. Vui lòng kiểm tra để kích hoạt tài khoản."
      );
      setIsLoading(false);
    } catch (err: any) {
      setErrorMessage(err?.message || "Đã xảy ra lỗi kết nối. Vui lòng thử lại sau.");
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsGoogleLoading(true);
    setErrorMessage(null);

    try {
      const redirectUrl = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: redirectUrl,
        },
      });

      if (error) {
        setErrorMessage(error.message);
        setIsGoogleLoading(false);
      }
    } catch (err: any) {
      setErrorMessage(err?.message || "Không thể khởi tạo đăng ký Google.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center p-4 sm:p-6 lg:p-8 select-none animate-in fade-in duration-200">
      <div className="w-full max-w-5xl rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* ========================================================================= */}
        {/* CỘT TRÁI: FORM ĐĂNG KÝ */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            {/* Top Bar: Brand Pill & Tab Switcher */}
            <div className="flex items-center justify-between">
              <Link href="/" className="inline-flex items-center gap-2 group">
                <div className="h-8 w-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="font-display font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                  VocabApp
                </span>
              </Link>

              {/* Mode Toggle Switcher */}
              <div className="p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center text-xs font-bold">
                <Link
                  href={`/login${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`}
                  className="px-3 py-1 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Đăng nhập
                </Link>
                <span className="px-3 py-1 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs">
                  Đăng ký
                </span>
              </div>
            </div>

            {/* Header Content */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300/80 shadow-2xs">
                <Gift className="h-3.5 w-3.5 text-amber-500" />
                <span>Tặng ngay 100 Xu tân thủ</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">
                Bắt đầu học tập thông minh
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Tạo tài khoản miễn phí để lưu giữ chuỗi Streak và đồng bộ dữ liệu ôn tập trên mọi thiết bị.
              </p>
            </div>

            {/* Success Notification Alert */}
            {successMessage && (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs flex items-start gap-2.5 animate-in slide-in-from-top-1 duration-150">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed font-medium">{successMessage}</span>
              </div>
            )}

            {/* Error Notification Alert */}
            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2.5 animate-in slide-in-from-top-1 duration-150">
                <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed font-medium">{errorMessage}</span>
              </div>
            )}

            {/* Google OAuth Button */}
            <button
              type="button"
              onClick={handleGoogleSignup}
              disabled={isGoogleLoading || isLoading}
              className="w-full py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#161F30] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-bold flex items-center justify-center gap-3 transition-all shadow-2xs hover:shadow-xs active:scale-[0.98] cursor-pointer disabled:opacity-60"
            >
              {isGoogleLoading ? (
                <div className="h-4 w-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              )}
              <span>Đăng ký với Google</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-800" />
              <span className="absolute px-3 bg-white dark:bg-[#121826] text-[11px] uppercase tracking-wider font-bold text-slate-400">
                hoặc đăng ký bằng email
              </span>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleEmailSignup} className="space-y-3.5">
              {/* Display Name Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Tên hiển thị của bạn
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Ví dụ: Hoàng Nam"
                    autoComplete="name"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 text-slate-900 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Địa chỉ Email <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ban@example.com"
                    autoComplete="email"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 text-slate-900 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Mật khẩu bảo mật <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ít nhất 6 ký tự"
                    autoComplete="new-password"
                    className="w-full h-11 pl-10 pr-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 text-slate-900 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isLoading || isGoogleLoading}
                className="btn-tactile-primary w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide shadow-sm active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 transition-all mt-2"
              >
                {isLoading ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Đang khởi tạo tài khoản...</span>
                  </>
                ) : (
                  <>
                    <span>Tạo tài khoản & Nhận 100 Xu</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Footer Note */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
            Đã có tài khoản?{" "}
            <Link
              href={`/login${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`}
              className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Đăng nhập ngay
            </Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* CỘT PHẢI: VISUAL PREVIEW VỀ LEITNER 6 CẤP ĐỘ & STREAK (UI-UX-PRO-MAX) */}
        {/* ========================================================================= */}
        <div className="hidden lg:flex lg:col-span-5 bg-[#0B101B] border-l border-slate-800 p-8 xl:p-10 flex-col justify-between text-white relative isolate overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

          {/* Top Motivator Pill */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 shadow-2xs">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Dữ liệu học tập cá nhân hóa</span>
            </div>

            <h3 className="text-xl xl:text-2xl font-black font-display tracking-tight text-slate-100 leading-snug">
              Xây dựng phản xạ từ vựng bền vững không ngắt quãng.
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Toàn bộ tiến độ học từ vựng, điểm ngữ pháp và bài luyện viết IELTS của bạn được bảo mật riêng tư với Row Level Security.
            </p>
          </div>

          {/* Central Visual: Leitner 6 Pillars Micro Preview */}
          <div className="my-6 p-5 rounded-2xl bg-slate-900/90 border border-slate-800/90 space-y-4 shadow-xl">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-300 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-emerald-400" />
                <span>Tiến trình 6 Cấp độ Leitner</span>
              </span>
              <span className="font-mono text-emerald-400 font-bold text-[11px]">84% Thuộc vững</span>
            </div>

            <div className="grid grid-cols-6 gap-1.5 items-end h-24 pt-2">
              {[
                { lv: "Lv.0", h: "h-8", bg: "bg-slate-700", label: "Mới" },
                { lv: "Lv.1", h: "h-11", bg: "bg-amber-600", label: "Nhớ" },
                { lv: "Lv.2", h: "h-14", bg: "bg-amber-500", label: "Ổn" },
                { lv: "Lv.3", h: "h-17", bg: "bg-sky-500", label: "Chắc" },
                { lv: "Lv.4", h: "h-20", bg: "bg-violet-500", label: "Vững" },
                { lv: "Lv.5", h: "h-24", bg: "bg-emerald-500", label: "Thuộc" },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <div className={`w-full ${item.h} ${item.bg} rounded-lg shadow-xs transition-all duration-300`} />
                  <span className="text-[9px] font-mono font-bold text-slate-400">{item.lv}</span>
                </div>
              ))}
            </div>

            {/* Streak & Coin Perks Strip */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-bold text-amber-400">
                <Flame className="h-4 w-4 fill-amber-500" />
                <span>Streak ngày 12</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-slate-300">
                <Coins className="h-3.5 w-3.5 text-amber-400" />
                <span>+100 Xu tân thủ</span>
              </div>
            </div>
          </div>

          {/* Bottom Social Proof */}
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 text-xs space-y-2">
            <p className="italic text-slate-300 leading-relaxed">
              "Phương pháp game phản xạ giúp mình thuộc hơn 600 từ vựng C1 chỉ trong vòng 3 tuần để kịp kỳ thi IELTS."
            </p>
            <div className="flex items-center gap-2 pt-1">
              <div className="h-6 w-6 rounded-full bg-emerald-600 text-[10px] font-bold flex items-center justify-center text-white">
                MT
              </div>
              <span className="font-semibold text-slate-200">Minh Tuấn</span>
              <span className="text-slate-500">•</span>
              <span className="text-[11px] text-emerald-400 font-mono font-bold">IELTS 7.5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0B101B]">
          <div className="h-8 w-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
        </div>
      }
    >
      <SignupContent />
    </React.Suspense>
  );
}
