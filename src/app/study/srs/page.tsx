"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useI18n } from "@/lib/i18n";

function SrsRedirectInner() {
  const router = useRouter();
  const { bi } = useI18n();
  const searchParams = useSearchParams();

  React.useEffect(() => {
    const deckId = searchParams.get("deckId");
    if (deckId) {
      router.replace(`/study/games?deckId=${deckId}`);
    } else {
      router.replace("/study/games");
    }
  }, [router, searchParams]);

  return (
    <div className="py-24 text-center space-y-3">
      <div className="animate-spin h-8 w-8 mx-auto border-3 border-emerald-500 border-t-transparent rounded-full" />
      <p className="text-xs font-mono text-slate-500">
        {bi("Redirecting to Reflex Practice Arena...", "Đang chuyển sang phòng ôn tập phản xạ...")}
      </p>
    </div>
  );
}

export default function SrsRedirectPage() {
  return (
    <React.Suspense fallback={<div className="py-20 text-center text-xs text-slate-400">Redirecting...</div>}>
      <SrsRedirectInner />
    </React.Suspense>
  );
}
