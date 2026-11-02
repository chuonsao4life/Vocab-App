"use client";

import * as React from "react";
import Link from "next/link";
import {
  ShieldAlert,
  ShieldCheck,
  Library,
  GraduationCap,
  Users,
  Plus,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useSrsSaver } from "@/lib/store/use-srs-saver";

export default function AdminPortalPage() {
  const { user, profile, isLoading } = useAuth();
  const { decks } = useSrsSaver();

  if (isLoading) {
    return (
      <div className="py-24 text-center space-y-3">
        <div className="h-8 w-8 mx-auto border-3 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs font-mono text-slate-400">Đang xác thực quyền Quản trị viên...</p>
      </div>
    );
  }

  if (profile?.role !== "admin") {
    return (
      <div className="max-w-md mx-auto my-20 p-8 rounded-3xl bg-white dark:bg-[#121826] border border-rose-200 dark:border-rose-900/60 shadow-xl text-center space-y-4">
        <div className="h-14 w-14 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center mx-auto">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-black font-display text-slate-900 dark:text-white">
          Từ chối truy cập (403 Forbidden)
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Khu vực này yêu cầu tài khoản có phân quyền <strong>Quản trị viên (Admin)</strong>. Vui lòng liên hệ quản trị hệ thống nếu bạn cần cấp quyền.
        </p>
        <Link href="/">
          <button className="btn-tactile-primary py-2.5 px-6 text-xs inline-flex items-center gap-2 mt-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Về Trang chủ</span>
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 select-none animate-in fade-in max-w-6xl mx-auto py-2">
      {/* Admin Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300/80">
            <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
            <span>Khu vực Quản trị Hệ thống (Admin Portal)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white">
            Quản trị Nội dung VocabApp
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Xin chào <strong className="text-slate-800 dark:text-slate-200">{profile?.display_name || user?.email}</strong>. Bạn có toàn quyền quản lý bộ từ hệ thống và chuyên đề ngữ pháp.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/decks">
            <button className="btn-tactile-primary py-2.5 px-4 text-xs inline-flex items-center gap-1.5">
              <Plus className="h-4 w-4" />
              <span>Thêm bộ từ mới</span>
            </button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#121826] border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-xs font-semibold text-slate-500">Bộ từ hệ thống</span>
          <div className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white">
            {decks.length}
          </div>
          <span className="text-[11px] text-emerald-600 font-medium">Toàn bộ đã bật RLS</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#121826] border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-xs font-semibold text-slate-500">Tổng thẻ từ vựng</span>
          <div className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white">
            {decks.reduce((sum, d) => sum + d.cards.length, 0)}
          </div>
          <span className="text-[11px] text-slate-400 font-medium">Hỗ trợ 6 chế độ game</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#121826] border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-xs font-semibold text-slate-500">Trạng thái bảo mật</span>
          <div className="text-base font-extrabold text-emerald-600 flex items-center gap-1.5 mt-2">
            <ShieldCheck className="h-5 w-5" />
            <span>RLS Active (PostgreSQL)</span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">Khóa chặt theo auth.uid()</span>
        </div>
      </div>
    </div>
  );
}
