import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "@/lib/i18n";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format Coin & Diamond counters according to active locale
export function formatCurrency(amount: number, locale: Locale = "en"): string {
  return new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US").format(amount);
}

export interface SrsLevelMeta {
  level: number;
  name: string;
  interval: string;
  color: string;
  border: string;
  text: string;
}

const SRS_LEVELS_EN: SrsLevelMeta[] = [
  { level: 0, name: "Review now", interval: "0 days", color: "bg-slate-500", border: "border-slate-500", text: "text-slate-500" },
  { level: 1, name: "1 day", interval: "1 day", color: "bg-orange-500", border: "border-orange-500", text: "text-orange-500" },
  { level: 2, name: "3 days", interval: "3 days", color: "bg-amber-500", border: "border-amber-500", text: "text-amber-500" },
  { level: 3, name: "7 days", interval: "7 days", color: "bg-sky-500", border: "border-sky-500", text: "text-sky-500" },
  { level: 4, name: "14 days", interval: "14 days", color: "bg-violet-500", border: "border-violet-500", text: "text-violet-500" },
  { level: 5, name: "Mastered", interval: "Permanent", color: "bg-emerald-500", border: "border-emerald-500", text: "text-emerald-500" },
];

const SRS_LEVELS_VI: SrsLevelMeta[] = [
  { level: 0, name: "Ôn ngay", interval: "0 ngày", color: "bg-slate-500", border: "border-slate-500", text: "text-slate-500" },
  { level: 1, name: "1 ngày", interval: "1 ngày", color: "bg-orange-500", border: "border-orange-500", text: "text-orange-500" },
  { level: 2, name: "3 ngày", interval: "3 ngày", color: "bg-amber-500", border: "border-amber-500", text: "text-amber-500" },
  { level: 3, name: "7 ngày", interval: "7 ngày", color: "bg-sky-500", border: "border-sky-500", text: "text-sky-500" },
  { level: 4, name: "14 ngày", interval: "14 ngày", color: "bg-violet-500", border: "border-violet-500", text: "text-violet-500" },
  { level: 5, name: "Đã thuộc", interval: "Vĩnh viễn", color: "bg-emerald-500", border: "border-emerald-500", text: "text-emerald-500" },
];

export function getSrsLevelsMetadata(locale: Locale = "en"): SrsLevelMeta[] {
  return locale === "vi" ? SRS_LEVELS_VI : SRS_LEVELS_EN;
}

// Default export (English) for backward compatibility
export const SRS_LEVELS_METADATA = SRS_LEVELS_EN;
