import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Hàm format tiền tệ Coin & Diamonds
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("vi-VN").format(amount);
}

// Bảng màu & Tên hiển thị của 6 cấp độ nhớ SRS
export const SRS_LEVELS_METADATA = [
  { level: 0, name: "Ôn ngay", interval: "0 ngày", color: "bg-slate-500", border: "border-slate-500", text: "text-slate-500" },
  { level: 1, name: "1 ngày", interval: "1 ngày", color: "bg-orange-500", border: "border-orange-500", text: "text-orange-500" },
  { level: 2, name: "3 ngày", interval: "3 ngày", color: "bg-amber-500", border: "border-amber-500", text: "text-amber-500" },
  { level: 3, name: "7 ngày", interval: "7 ngày", color: "bg-sky-500", border: "border-sky-500", text: "text-sky-500" },
  { level: 4, name: "14 ngày", interval: "14 ngày", color: "bg-violet-500", border: "border-violet-500", text: "text-violet-500" },
  { level: 5, name: "Đã thuộc", interval: "Vĩnh viễn", color: "bg-emerald-500", border: "border-emerald-500", text: "text-emerald-500" },
];
