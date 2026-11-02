"use client";

import * as React from "react";
import { Trophy, Flame, MessageSquare, Send, Sparkles, User, Medal } from "lucide-react";
import { useGameStore } from "@/lib/store/use-game-store";
import { formatCurrency } from "@/lib/utils";

interface LeaderboardUser {
  rank: number;
  name: string;
  streak: number;
  exp: number;
  isCurrentUser?: boolean;
}

const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { rank: 1, name: "Minh Anh (IELTS 8.5)", streak: 45, exp: 12450 },
  { rank: 2, name: "Hoàng Long", streak: 38, exp: 9820 },
  { rank: 3, name: "Thảo Vy", streak: 31, exp: 8640 },
  { rank: 4, name: "Đức Trí", streak: 28, exp: 7510 },
  { rank: 5, name: "Phương Linh", streak: 21, exp: 6200 },
  { rank: 6, name: "Tuấn Kiệt", streak: 17, exp: 5400 },
];

interface ChatMessage {
  id: string;
  sender: string;
  content: string;
  time: string;
}

export default function LeaderboardPage() {
  const { currentStreak } = useGameStore();
  const [activeTab, setActiveTab] = React.useState<"weekly" | "allTime">("weekly");

  // Chat State
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    { id: "1", sender: "Minh Anh", content: "Mọi người ôn từ vựng IELTS writing task 2 chưa? Cụm 'demographic shift' hay lắm!", time: "10:15" },
    { id: "2", sender: "Hoàng Long", content: "Vừa cày xong 8 ván trắc nghiệm được +80 coin, phê thật!", time: "10:18" },
    { id: "3", sender: "Thảo Vy", content: "Chúc cả nhà giữ vững ngọn lửa Streak hôm nay nhé 🔥🔥", time: "10:22" },
  ]);
  const [inputText, setInputText] = React.useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: "Bạn",
      content: inputText.trim(),
      time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText("");
  };

  return (
    <div className="space-y-8 select-none">
      {/* ========================================================================= */}
      {/* 1. HEADER BẢNG XẾP HẠNG BENTO */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-3xl font-extrabold tracking-tight font-display text-slate-900 dark:text-white">
              Bảng xếp hạng & Cộng đồng
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Cạnh tranh chuỗi ngày học liên tục và thảo luận phương pháp học tập cùng bạn bè.
          </p>
        </div>

        {/* Tab chuyển đổi Tuần này vs Mọi thời đại */}
        <div className="flex items-center rounded-2xl bg-white dark:bg-[#121826] p-1 border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <button
            onClick={() => setActiveTab("weekly")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === "weekly"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900"
            }`}
          >
            Tuần này
          </button>
          <button
            onClick={() => setActiveTab("allTime")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === "allTime"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900"
            }`}
          >
            Mọi thời đại
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* CỘT TRÁI (COL 1-7): BẢNG XẾP HẠNG TOP STREAK */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="font-extrabold text-base font-display text-slate-900 dark:text-white flex items-center gap-2">
                <Flame className="h-5 w-5 text-amber-500" />
                <span>Top chuỗi kỷ luật liên tục</span>
              </h2>
              <span className="text-[11px] font-mono text-slate-400">Tự động đồng bộ</span>
            </div>

            {/* DANH SÁCH TOP HỌC VIÊN */}
            <div className="space-y-2.5">
              {MOCK_LEADERBOARD.map((user) => {
                const isTop1 = user.rank === 1;
                const isTop2 = user.rank === 2;
                const isTop3 = user.rank === 3;

                return (
                  <div
                    key={user.rank}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                      isTop1
                        ? "bg-amber-50/70 dark:bg-amber-950/30 border-amber-300/80 shadow-xs"
                        : isTop2
                        ? "bg-slate-50 dark:bg-slate-800/40 border-slate-200"
                        : isTop3
                        ? "bg-orange-50/50 dark:bg-orange-950/20 border-orange-200/80"
                        : "bg-white dark:bg-[#151D2C] border-slate-100 dark:border-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-9 w-9 rounded-xl flex items-center justify-center font-mono font-black text-sm ${
                          isTop1
                            ? "bg-gradient-to-tr from-amber-500 to-yellow-400 text-white shadow-md shadow-amber-500/30"
                            : isTop2
                            ? "bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
                            : isTop3
                            ? "bg-amber-700 text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold"
                        }`}
                      >
                        {user.rank}
                      </div>
                      <div>
                        <span className="font-bold text-sm text-slate-900 dark:text-white">{user.name}</span>
                        <div className="text-[11px] font-mono text-slate-400">{formatCurrency(user.exp)} EXP</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-amber-700 dark:text-amber-300 font-mono text-xs font-bold shadow-2xs">
                      <Flame className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                      <span className="tabular-nums">{user.streak} ngày</span>
                    </div>
                  </div>
                );
              })}

              {/* VỊ TRÍ CỦA TÔI */}
              <div className="p-4 rounded-2xl border-2 border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 flex items-center justify-between mt-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-emerald-600 text-white font-mono font-black text-sm flex items-center justify-center shadow-xs">
                    #7
                  </div>
                  <div>
                    <span className="font-extrabold text-sm text-emerald-800 dark:text-emerald-200">Bạn</span>
                    <div className="text-[11px] text-slate-500">Chuỗi ngày học liên tục của bạn</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-emerald-300 text-amber-700 dark:text-amber-300 font-mono text-xs font-bold shadow-2xs">
                  <Flame className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                  <span className="tabular-nums">{currentStreak} ngày</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* CỘT PHẢI (COL 8-12): KHUNG CHAT CỘNG ĐỒNG REALTIME */}
        {/* ========================================================================= */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-slate-800 shadow-xl h-[580px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="font-extrabold text-base font-display text-slate-900 dark:text-white flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-emerald-600" />
                  <span>Cộng đồng học tập</span>
                </h3>
                <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Trực tuyến</span>
                </span>
              </div>

              {/* KHUNG TIN NHẮN CUỘN */}
              <div className="mt-4 space-y-3 h-[390px] overflow-y-auto pr-1">
                {messages.map((msg) => (
                  <div key={msg.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-1 shadow-2xs">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{msg.sender}</span>
                      <span className="text-[10px] font-mono text-slate-400">{msg.time}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{msg.content}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ô NHẬP TIN NHẮN */}
            <form onSubmit={handleSendMessage} className="flex gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Nhắn tin với cộng đồng..."
                className="flex-1 h-10 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
              <button
                type="submit"
                className="btn-tactile-primary h-10 w-10 p-0 rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
