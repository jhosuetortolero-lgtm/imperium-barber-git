"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { routing } from "@/core/i18n/routing";
import { resolveCurrencyForLocale, resolveFlagForLocale } from "@/core/i18n/locale-settings";

type LocaleSwitcherProps = {
  currentLocale: string;
};

export function LocaleSwitcher({ currentLocale }: LocaleSwitcherProps) {
  const pathname = usePathname();
  const [pendingLocale, setPendingLocale] = useState<string | null>(null);

  const buildPath = (targetLocale: string) => {
    if (!pathname || pathname === "/") {
      return `/${targetLocale}`;
    }

    const segments = pathname.split("/").filter(Boolean);

    if (segments.length === 0) {
      return `/${targetLocale}`;
    }

    if (routing.locales.includes(segments[0] as never)) {
      segments[0] = targetLocale;
      return `/${segments.join("/")}`;
    }

    return `/${targetLocale}${pathname}`;
  };

  const handleLocaleChange = (locale: string) => {
    if (locale === currentLocale) {
      return;
    }
    setPendingLocale(locale);
  };

  return (
    <div className="flex items-center gap-2 rounded-full border border-border/80 bg-card/90 px-2 py-2 shadow-[0_12px_35px_rgba(0,0,0,0.32)] backdrop-blur-md">
      {routing.locales.map((locale) => {
        const active = locale === currentLocale;

        return (
          <Link
            key={locale}
            href={buildPath(locale)}
            className={`flex min-w-[84px] items-center justify-center gap-2 rounded-full px-3 py-2 text-xs uppercase tracking-[0.16em] transition ${
              active ? "bg-primary text-primary-foreground shadow-[0_0_24px_rgba(7,255,196,0.24)]" : "text-foreground hover:bg-secondary/70"
            } ${pendingLocale ? "opacity-80" : ""} ${active ? "pointer-events-none" : ""}`}
            onClick={() => handleLocaleChange(locale)}
          >
            <span aria-hidden="true" className="text-sm">
              {resolveFlagForLocale(locale)}
            </span>
            <span>{resolveCurrencyForLocale(locale)}</span>
          </Link>
        );
      })}
    </div>
  );
}
