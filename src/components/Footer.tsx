import * as React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-accent-forest text-on-primary py-space-xl mt-auto">
      <div className="max-w-[1280px] mx-auto px-margin">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg pb-space-lg">
          <div className="flex items-center gap-space-xs">
            <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-accent-forest">
              <span className="material-symbols-outlined text-[20px]">bolt</span>
            </div>
            <span className="font-headline-sm text-headline-sm font-bold text-on-primary">
              VocabApp
            </span>
            <span className="text-surface-variant font-body-sm text-body-sm ml-space-sm">
              Tăng tốc phản xạ tiếng Anh theo phong cách hiện đại
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-space-md text-surface-variant font-label-lg text-label-lg">
            <Link className="hover:text-primary-container transition-colors" href="/">
              Tổng quan
            </Link>
            <Link className="hover:text-primary-container transition-colors" href="/decks">
              Kho từ vựng
            </Link>
            <Link className="hover:text-primary-container transition-colors" href="/grammar">
              Ngữ pháp
            </Link>
            <Link className="hover:text-primary-container transition-colors" href="/study/games">
              Luyện kỹ năng
            </Link>
          </div>
        </div>
        <div className="pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm font-label-sm text-label-sm text-surface-variant/80">
          <p className="">© 2025 VocabApp. Độc lập, hiệu quả, bứt phá năng lực ngôn ngữ.</p>
          <div className="flex items-center gap-space-md">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-accent-electric"></span>
              Hệ thống sẵn sàng
            </span>
            <span className="">Tiêu chuẩn CEFR A1 - C2</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
