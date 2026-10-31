"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";

function SrsRedirectInner() {
  const router = useRouter();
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
      <p className="text-xs font-mono text-slate-500">Đang chuyển sang phòng ôn tập phản xạ...</p>
    </div>
  );
}

export default function SrsRedirectPage() {
  return (
    <React.Suspense fallback={<div className="py-20 text-center text-xs text-slate-400">Đang chuyển tiếp...</div>}>
      <SrsRedirectInner />
    </React.Suspense>
  );
}
