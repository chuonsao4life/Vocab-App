import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  // Tự động bypass cảnh báo chặn bot / browser interstitial của ngrok
  supabaseResponse.headers.set("ngrok-skip-browser-warning", "true");
  supabaseResponse.headers.set("Access-Control-Allow-Origin", "*");
  supabaseResponse.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  supabaseResponse.headers.set("Access-Control-Allow-Headers", "*");

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dummy-project.supabase.co";
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "dummy-anon-key";

  const hasAuthCookie = request.cookies
    .getAll()
    .some((cookie) => cookie.name.startsWith("sb-"));

  const fetchWithTimeout: typeof fetch = async (input, init) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    try {
      return await fetch(input, { ...init, signal: controller.signal });
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    global: {
      fetch: fetchWithTimeout,
    },
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options?: any }>) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({
          request,
        });
        supabaseResponse.headers.set("ngrok-skip-browser-warning", "true");
        supabaseResponse.headers.set("Access-Control-Allow-Origin", "*");
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // IMPORTANT: DO NOT run code between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.
  let user = null;
  if (hasAuthCookie) {
    try {
      const { data } = await supabase.auth.getUser();
      user = data.user;
    } catch {
      user = null;
    }
  }

  const pathname = request.nextUrl.pathname;

  // 1. PUBLIC ROUTES: Cho phép Tổng quan (/), Blog công khai (/blog, /blog/[id]), Đăng nhập, Đăng ký, Auth Callback và API
  const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/signup");
  const isAuthCallback = pathname.startsWith("/auth/callback");
  const isApiRoute = pathname.startsWith("/api");
  const isBlogProtectedRoute =
    pathname === "/blog/new" ||
    pathname.startsWith("/blog/new/") ||
    /^\/blog\/[^/]+\/edit(?:\/|$)/.test(pathname);
  const isPublicBlogRoute =
    (pathname === "/blog" || pathname.startsWith("/blog/")) && !isBlogProtectedRoute;
  const isGuestAllowedRoute =
    pathname === "/" || isAuthPage || isAuthCallback || isApiRoute || isPublicBlogRoute;

  // 2. ADMIN ROUTES: Bắt buộc đăng nhập VÀ có role = 'admin'
  const isAdminRoute = pathname.startsWith("/admin");
  if (isAdminRoute) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("auth_required", "1");
      loginUrl.searchParams.set("next", pathname + request.nextUrl.search);
      return NextResponse.redirect(loginUrl);
    }

    // Kiểm tra role admin từ user_metadata / app_metadata hoặc bảng profiles
    const role = user.app_metadata?.role || user.user_metadata?.role;
    if (role !== "admin") {
      // Query bảng profiles để xác nhận
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profile?.role !== "admin") {
        return NextResponse.redirect(new URL("/", request.url));
      }
    }
    return supabaseResponse;
  }

  // 3. Đã đăng nhập nhưng cố truy cập /login hoặc /signup -> Chuyển về dashboard hoặc `next`
  if (isAuthPage && user) {
    const nextUrl = request.nextUrl.searchParams.get("next") || "/";
    return NextResponse.redirect(new URL(nextUrl, request.url));
  }

  // 4. PROTECTED ROUTES: Tất cả các URL khác ngoài Tổng quan, Đăng nhập, Đăng ký đều bắt buộc đăng nhập
  if (!isGuestAllowedRoute && !user) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("auth_required", "1");
    loginUrl.searchParams.set("next", pathname + request.nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  return supabaseResponse;
}
