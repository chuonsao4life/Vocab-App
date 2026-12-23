"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { useI18n } from "@/lib/i18n";

function SignupContent() {
  const router = useRouter();
  const { bi } = useI18n();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";

  const [displayName, setDisplayName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [agreeTerms, setAgreeTerms] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);

  const supabase = React.useMemo(() => createClient(), []);

  // Password strength calculation
  const strength = React.useMemo(() => {
    if (!password)
      return { score: 0, label: bi("Not entered", "Chưa nhập"), colorClass: "text-text-muted" };
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    switch (score) {
      case 1:
        return { score: 1, label: bi("Weak", "Yếu"), colorClass: "text-error" };
      case 2:
        return { score: 2, label: bi("Fair", "Trung bình"), colorClass: "text-secondary" };
      case 3:
        return { score: 3, label: bi("Good", "Khá"), colorClass: "text-primary" };
      case 4:
      default:
        return { score: 4, label: bi("Very Strong", "Rất mạnh"), colorClass: "text-tertiary" };
    }
  }, [password, bi]);

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setErrorMessage(
        bi(
          "Please enter both your email and password.",
          "Vui lòng điền đầy đủ Email và Mật khẩu."
        )
      );
      return;
    }

    if (password.length < 6) {
      setErrorMessage(
        bi(
          "Password must be at least 6 characters long.",
          "Mật khẩu bảo mật phải có ít nhất 6 ký tự."
        )
      );
      return;
    }

    if (!agreeTerms) {
      setErrorMessage(
        bi(
          "Please agree to the Terms of Service and Privacy Policy to continue.",
          "Bạn cần đồng ý với Điều khoản dịch vụ và Chính sách bảo mật để tiếp tục."
        )
      );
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
          setErrorMessage(
            bi(
              "This email is already registered. Please switch to Sign In.",
              "Email này đã được đăng ký. Vui lòng chuyển sang Đăng nhập."
            )
          );
        } else {
          setErrorMessage(error.message);
        }
        setIsLoading(false);
        return;
      }

      if (data.session) {
        router.push(next);
        router.refresh();
        return;
      }

      setSuccessMessage(
        bi(
          "Account created successfully! A confirmation email has been sent to your inbox. Please verify your email to activate your account.",
          "Tài khoản đã tạo thành công! Một email xác nhận đã được gửi đến hòm thư của bạn. Vui lòng kiểm tra để kích hoạt tài khoản."
        )
      );
      setIsLoading(false);
    } catch (err: any) {
      setErrorMessage(
        err?.message ||
          bi(
            "A connection error occurred. Please try again later.",
            "Đã xảy ra lỗi kết nối. Vui lòng thử lại sau."
          )
      );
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
      setErrorMessage(
        err?.message ||
          bi("Unable to initialize Google sign-up.", "Không thể khởi tạo đăng ký Google.")
      );
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Main Dual Split Card Surface */}
      <div className="w-full bg-surface-card rounded-[28px] shadow-[0_12px_44px_rgba(15,31,9,0.08)] overflow-hidden flex flex-col lg:flex-row border border-hairline-border">
        {/* Left Column: Registration Form */}
        <div className="w-full lg:w-[58%] p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div className="w-full space-y-6">
            {/* Top Sub-Header & Switcher */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <Link href="/" className="hidden lg:flex items-center gap-2 group">
                <div className="w-9 h-9 rounded-full bg-accent-forest flex items-center justify-center text-primary-container shadow-xs group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[20px]">bolt</span>
                </div>
                <span className="font-headline-sm text-headline-sm font-bold text-accent-forest tracking-tight">
                  Vocab<span className="text-primary">App</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-primary-container text-accent-forest font-label-sm text-label-sm uppercase tracking-wider font-extrabold ml-1">
                  Fast
                </span>
              </Link>

              {/* Tab Switcher: Login / Register */}
              <div className="bg-surface-subtle p-1 rounded-full w-full lg:w-auto grid grid-cols-2 lg:flex items-center shadow-inner text-center">
                <Link
                  className="px-4 py-1.5 rounded-full font-label-md text-label-md text-text-muted hover:text-accent-forest transition-colors"
                  href={`/login${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`}
                >
                  {bi("Sign In", "Đăng nhập")}
                </Link>
                <span className="px-4 py-1.5 rounded-full font-label-md text-label-md bg-surface-card text-accent-forest font-bold shadow-xs">
                  {bi("Sign Up", "Đăng ký")}
                </span>
              </div>
            </div>

            {/* Promo Badge & Headlines */}
            <div className="space-y-3 pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container/60 text-on-secondary-container font-label-sm text-label-sm font-bold tracking-wide">
                <span className="text-[14px]">🎁</span>
                <span>{bi("GET 100 STARTER COINS FREE", "TẶNG NGAY 100 XU TÂN THỦ")}</span>
              </div>
              <h1 className="font-display-lg text-headline-lg sm:text-display-lg text-accent-forest tracking-tight font-extrabold">
                {bi("Start learning smarter", "Bắt đầu học tập thông minh")}
              </h1>
              <p className="font-body-md text-body-md text-text-muted max-w-xl">
                {bi(
                  "Create a free account to save your Streak and sync your review progress across all devices.",
                  "Tạo tài khoản miễn phí để lưu giữ chuỗi Streak và đồng bộ dữ liệu ôn tập trên mọi thiết bị."
                )}
              </p>
            </div>

            {/* Success Alert */}
            {successMessage && (
              <div className="p-4 rounded-2xl bg-surface-container text-accent-forest border border-primary/20 text-body-sm flex items-start gap-2.5 animate-in fade-in duration-200">
                <span className="material-symbols-outlined text-primary text-[20px] flex-shrink-0">
                  check_circle
                </span>
                <span className="font-medium leading-relaxed">{successMessage}</span>
              </div>
            )}

            {/* Error Alert */}
            {errorMessage && (
              <div className="p-4 rounded-2xl bg-error-container text-on-error-container border border-error/20 text-body-sm flex items-start gap-2.5 animate-in fade-in duration-200">
                <span className="material-symbols-outlined text-error text-[20px] flex-shrink-0">
                  error
                </span>
                <span className="font-medium leading-relaxed">{errorMessage}</span>
              </div>
            )}

            {/* Google Social Sign-Up */}
            <div className="pt-1">
              <button
                type="button"
                onClick={handleGoogleSignup}
                disabled={isGoogleLoading || isLoading}
                className="w-full h-[52px] rounded-full bg-surface-card hover:bg-surface-subtle/80 text-accent-forest font-label-lg text-label-lg flex items-center justify-center gap-3 transition-all duration-150 active:scale-[0.99] shadow-xs border border-hairline-border disabled:opacity-60 cursor-pointer"
              >
                {isGoogleLoading ? (
                  <div className="w-5 h-5 border-2 border-accent-forest border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                      <path
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.27 21.43 7.35 24 12 24z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.27 2.57 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                        fill="#EA4335"
                      />
                    </svg>
                    <span>{bi("Sign up with Google", "Đăng ký với Google")}</span>
                  </>
                )}
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center my-4">
              <div className="w-full h-px bg-hairline-border" />
              <span className="absolute bg-surface-card px-3 font-label-sm text-label-sm text-text-muted uppercase tracking-wider">
                {bi("OR SIGN UP WITH EMAIL", "HOẶC ĐĂNG KÝ BẰNG EMAIL")}
              </span>
            </div>

            {/* Email Registration Form */}
            <form className="space-y-4" onSubmit={handleEmailSignup}>
              {/* Full Name */}
              <div className="space-y-1.5">
                <label
                  className="block font-label-md text-label-md text-accent-forest font-semibold"
                  htmlFor="signup-name"
                >
                  {bi("Display Name", "Tên hiển thị của bạn")}
                </label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4 text-text-muted text-[20px] pointer-events-none">
                    person
                  </span>
                  <input
                    className="w-full h-[50px] pl-11 pr-4 rounded-full bg-surface-subtle/50 text-accent-forest font-body-md text-body-md placeholder:text-text-muted/60 focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-primary-container border border-hairline-border transition-all"
                    id="signup-name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder={bi("e.g., Alex Morgan", "Ví dụ: Hoàng Nam")}
                    type="text"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label
                  className="block font-label-md text-label-md text-accent-forest font-semibold"
                  htmlFor="signup-email"
                >
                  {bi("Email Address", "Địa chỉ Email")} <span className="text-error">*</span>
                </label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4 text-text-muted text-[20px] pointer-events-none">
                    mail
                  </span>
                  <input
                    className="w-full h-[50px] pl-11 pr-4 rounded-full bg-surface-subtle/50 text-accent-forest font-body-md text-body-md placeholder:text-text-muted/60 focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-primary-container border border-hairline-border transition-all"
                    id="signup-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={bi("you@example.com", "ban@example.com")}
                    required
                    type="email"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    className="block font-label-md text-label-md text-accent-forest font-semibold"
                    htmlFor="signup-password"
                  >
                    {bi("Password", "Mật khẩu bảo mật")} <span className="text-error">*</span>
                  </label>
                  <span className="font-label-sm text-label-sm text-text-muted">
                    {bi("At least 6 characters", "Ít nhất 6 ký tự")}
                  </span>
                </div>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4 text-text-muted text-[20px] pointer-events-none">
                    lock
                  </span>
                  <input
                    className="w-full h-[50px] pl-11 pr-12 rounded-full bg-surface-subtle/50 text-accent-forest font-body-md text-body-md placeholder:text-text-muted/60 focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-primary-container border border-hairline-border transition-all"
                    id="signup-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={bi("At least 6 characters", "Ít nhất 6 ký tự")}
                    required
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    aria-label={bi("Toggle password visibility", "Ẩn hiện mật khẩu")}
                    className="absolute right-4 text-text-muted hover:text-accent-forest transition-colors p-1"
                    onClick={() => setShowPassword((prev) => !prev)}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>

                {/* Password Strength Meter */}
                <div className="pt-1 space-y-1">
                  <div className="grid grid-cols-4 gap-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        strength.score >= 1
                          ? strength.score === 1
                            ? "bg-error"
                            : strength.score === 2
                            ? "bg-secondary"
                            : strength.score === 3
                            ? "bg-primary-container"
                            : "bg-accent-electric"
                          : "bg-surface-subtle"
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        strength.score >= 2
                          ? strength.score === 2
                            ? "bg-secondary"
                            : strength.score === 3
                            ? "bg-primary-container"
                            : "bg-accent-electric"
                          : "bg-surface-subtle"
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        strength.score >= 3
                          ? strength.score === 3
                            ? "bg-primary-container"
                            : "bg-accent-electric"
                          : "bg-surface-subtle"
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        strength.score >= 4 ? "bg-accent-electric" : "bg-surface-subtle"
                      }`}
                    />
                  </div>
                  <div className="flex justify-between items-center text-right">
                    <span className="font-label-sm text-label-sm text-text-muted">
                      {bi("Password strength:", "Độ an toàn mật khẩu:")}
                    </span>
                    <span className={`font-label-sm text-label-sm font-bold ${strength.colorClass}`}>
                      {strength.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Agreement Checkbox */}
              <div className="pt-2 flex items-start gap-2.5">
                <input
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded text-primary focus:ring-0 cursor-pointer accent-primary"
                  id="terms"
                  type="checkbox"
                />
                <label
                  className="font-body-sm text-body-sm text-text-muted leading-tight cursor-pointer select-none"
                  htmlFor="terms"
                >
                  {bi("I agree to VocabApp's ", "Tôi đồng ý với ")}
                  <a className="text-accent-forest font-semibold hover:underline" href="#">
                    {bi("Terms of Service", "Điều khoản dịch vụ")}
                  </a>{" "}
                  {bi("and", "và")}{" "}
                  <a className="text-accent-forest font-semibold hover:underline" href="#">
                    {bi("Privacy Policy", "Chính sách bảo mật")}
                  </a>
                  {bi(".", " của VocabApp.")}
                </label>
              </div>

              {/* Main CTA Button */}
              <div className="pt-2">
                <button
                  className="w-full h-[54px] rounded-full bg-accent-forest hover:bg-primary-container text-on-primary hover:text-accent-forest font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] shadow-md group disabled:opacity-60 cursor-pointer"
                  disabled={isLoading || isGoogleLoading}
                  type="submit"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>{bi("Create Account & Get 100 Coins", "Tạo tài khoản & Nhận 100 Xu")}</span>
                      <span className="material-symbols-outlined text-[20px] transition-transform duration-200 group-hover:translate-x-1">
                        arrow_forward
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Form Footer Link */}
            <div className="text-center pt-2">
              <p className="font-body-sm text-body-sm text-text-muted">
                {bi("Already have an account?", "Đã có tài khoản?")}
                <Link
                  className="text-primary hover:text-accent-forest font-bold transition-colors ml-1"
                  href={`/login${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`}
                >
                  {bi("Sign in now", "Đăng nhập ngay")}
                </Link>
              </p>
            </div>
          </div>

          {/* Micro Security Assurance Tag */}
          <div className="pt-8 flex items-center justify-center sm:justify-start gap-4 text-text-muted">
            <div className="flex items-center gap-1.5 font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px] text-tertiary">verified_user</span>
              <span>{bi("AES-256 Encryption", "Mã hóa AES-256")}</span>
            </div>
            <span className="w-1 h-1 rounded-full bg-hairline-border" />
            <div className="flex items-center gap-1.5 font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
              <span>{bi("No spam emails", "Không gửi thư rác")}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Learning Value Showcase & Social Proof */}
        <div className="w-full lg:w-[42%] bg-accent-forest text-on-primary p-6 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden">
          {/* Ambient Radial Glow Accent */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-tertiary-container/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            {/* Security & Personalization Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-card/10 backdrop-blur-md text-primary-container font-label-sm text-label-sm font-semibold tracking-wide">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span>{bi("Personalized Learning Data", "Dữ liệu học tập cá nhân hóa")}</span>
            </div>

            {/* Section Main Pitch */}
            <div className="space-y-3">
              <h2 className="font-headline-lg text-headline-lg text-on-primary font-extrabold tracking-tight leading-snug">
                {bi(
                  "Build lasting vocabulary reflexes without interruption.",
                  "Xây dựng phản xạ từ vựng bền vững không ngắt quãng."
                )}
              </h2>
              <p className="font-body-md text-body-md text-surface-variant font-normal leading-relaxed">
                {bi(
                  "All your vocabulary progress, grammar scores, and IELTS writing essays are privately protected with Row Level Security.",
                  "Toàn bộ tiến độ học từ vựng, điểm ngữ pháp và bài luyện viết IELTS của bạn được bảo mật riêng tư với Row Level Security."
                )}
              </p>
            </div>

            {/* Leitner Memory 6-Level Progression Card */}
            <div className="rounded-2xl bg-surface-card/10 backdrop-blur-md p-5 space-y-5 border border-white/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-container text-[20px]">layers</span>
                  <span className="font-label-md text-label-md font-bold text-on-primary">
                    {bi("6-Level Leitner Progression", "Tiến trình 6 Cấp độ Leitner")}
                  </span>
                </div>
                <span className="font-label-sm text-label-sm font-extrabold px-2.5 py-0.5 rounded-full bg-primary-container/20 text-accent-electric">
                  {bi("84% Mastered", "84% Thuộc vững")}
                </span>
              </div>

              {/* Bar Chart Representation (Lv.0 to Lv.5) */}
              <div className="pt-2">
                <div className="h-28 flex items-end justify-between gap-2.5 px-2">
                  {/* Lv 0 */}
                  <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <div className="w-full bg-surface-variant/30 rounded-t-md h-[25%] transition-all group-hover:opacity-90" />
                    <span className="font-label-sm text-[10px] text-surface-variant">Lv.0</span>
                  </div>
                  {/* Lv 1 */}
                  <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <div className="w-full bg-secondary-fixed-dim rounded-t-md h-[45%] transition-all group-hover:opacity-90" />
                    <span className="font-label-sm text-[10px] text-surface-variant">Lv.1</span>
                  </div>
                  {/* Lv 2 */}
                  <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <div className="w-full bg-[#f59e0b] rounded-t-md h-[60%] transition-all group-hover:opacity-90" />
                    <span className="font-label-sm text-[10px] text-surface-variant">Lv.2</span>
                  </div>
                  {/* Lv 3 */}
                  <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <div className="w-full bg-surface-variant/20 rounded-t-md h-[15%] transition-all group-hover:opacity-90" />
                    <span className="font-label-sm text-[10px] text-surface-variant">Lv.3</span>
                  </div>
                  {/* Lv 4 */}
                  <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <div className="w-full bg-[#a855f7] rounded-t-md h-[78%] transition-all group-hover:opacity-90" />
                    <span className="font-label-sm text-[10px] text-surface-variant">Lv.4</span>
                  </div>
                  {/* Lv 5 (Max mastered) */}
                  <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <div className="w-full bg-accent-electric rounded-t-md h-[95%] shadow-[0_0_12px_rgba(34,235,128,0.4)] transition-all group-hover:opacity-90" />
                    <span className="font-label-sm text-[10px] text-accent-electric font-bold">Lv.5</span>
                  </div>
                </div>
              </div>

              {/* Footer Metrics inside Leitner widget */}
              <div className="pt-2 flex items-center justify-between font-label-sm text-label-sm text-surface-variant">
                <div className="flex items-center gap-1.5 font-bold text-on-primary">
                  <span className="material-symbols-outlined text-error text-[18px]">local_fire_department</span>
                  <span>{bi("12-Day Streak", "Streak ngày 12")}</span>
                </div>
                <div className="flex items-center gap-1.5 text-primary-container font-semibold">
                  <span className="material-symbols-outlined text-[18px]">monetization_on</span>
                  <span>{bi("+100 Starter Coins", "+100 Xu tân thủ")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Proof / Testimonial Box */}
          <div className="relative z-10 mt-8 pt-4">
            <div className="rounded-2xl bg-surface-card/10 backdrop-blur-md p-5 space-y-3 border border-white/5">
              <p className="font-body-sm text-body-sm text-on-primary italic leading-relaxed">
                {bi(
                  "“The reflex game method helped me memorize over 600 C1 vocabulary words in just 3 weeks before my IELTS exam.”",
                  "“Phương pháp game phản xạ giúp mình thuộc hơn 600 từ vựng C1 chỉ trong vòng 3 tuần để kịp kỳ thi IELTS.”"
                )}
              </p>
              <div className="flex items-center gap-3 pt-1">
                <div className="w-9 h-9 rounded-full bg-tertiary-container text-on-tertiary-container font-bold text-xs flex items-center justify-center shadow-xs">
                  MT
                </div>
                <div>
                  <p className="font-label-md text-label-md font-bold text-on-primary">Minh Tuan</p>
                  <div className="flex items-center gap-1.5 text-accent-electric font-label-sm text-[11px]">
                    <span>IELTS 7.5 Overall</span>
                    <span className="w-1 h-1 rounded-full bg-surface-variant" />
                    <span className="text-surface-variant">{bi("Hanoi", "Hà Nội")}</span>
                  </div>
                </div>
              </div>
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
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-primary-container border-t-accent-forest animate-spin" />
        </div>
      }
    >
      <SignupContent />
    </React.Suspense>
  );
}
