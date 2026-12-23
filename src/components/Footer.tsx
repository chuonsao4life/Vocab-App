"use client";

import * as React from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="w-full bg-accent-forest text-on-primary py-space-xl mt-auto">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-margin">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg pb-space-lg">
          <div className="flex items-center gap-space-xs">
            <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-accent-forest">
              <span className="material-symbols-outlined text-[20px]">bolt</span>
            </div>
            <span className="font-headline-sm text-headline-sm font-bold text-on-primary">
              VocabApp
            </span>
            <span className="text-surface-variant font-body-sm text-body-sm ml-space-sm">
              {t("footer.tagline")}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-space-md text-surface-variant font-label-lg text-label-lg">
            <Link className="hover:text-primary-container transition-colors" href="/">
              {t("footer.overview")}
            </Link>
            <Link className="hover:text-primary-container transition-colors" href="/decks">
              {t("footer.decks")}
            </Link>
            <Link className="hover:text-primary-container transition-colors" href="/grammar">
              {t("footer.grammar")}
            </Link>
            <Link className="hover:text-primary-container transition-colors" href="/study/games">
              {t("footer.practice")}
            </Link>
          </div>
        </div>
        <div className="pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm font-label-sm text-label-sm text-surface-variant/80">
          <p>{t("footer.copyright")}</p>
          <div className="flex items-center gap-space-md">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-accent-electric"></span>
              {t("footer.status")}
            </span>
            <span>{t("footer.cefr")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
