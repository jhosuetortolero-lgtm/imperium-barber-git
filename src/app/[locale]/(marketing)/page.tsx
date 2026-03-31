import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { pricingCards } from "@/modules/billing/data/pricing";
import { formatCurrency } from "@/core/money/format";
import { getCurrencyForLocale } from "@/core/money/currencies";

export default async function HomePage() {
  const t = await getTranslations("marketing.home");
  const locale = await getLocale();
  const currency = getCurrencyForLocale(locale);
  const highlights = t.raw("highlights") as string[];
  const experienceNotes = [
    { label: t("experienceNotes.environmentLabel"), value: t("experienceNotes.environmentValue") },
    { label: t("experienceNotes.styleLabel"), value: t("experienceNotes.styleValue") },
    { label: t("experienceNotes.toneLabel"), value: t("experienceNotes.toneValue") }
  ];

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(7,255,196,0.18),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(255,199,87,0.16),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-30 vintage-grid" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-6 py-8 lg:py-10">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-accent">Imperium Barber</p>
            <h1 className="mt-2 font-[var(--font-heading)] text-5xl font-semibold text-foreground lg:text-6xl">{t("title")}</h1>
          </div>
          <nav className="flex flex-wrap gap-3">
            <Link className="rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-foreground transition hover:border-primary/60" href={`/${locale}/pricing`}>
              {t("pricing")}
            </Link>
            <Link className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_rgba(7,255,196,0.28)] transition hover:scale-[1.02]" href={`/${locale}/auth/login`}>
              {t("login")}
            </Link>
          </nav>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="surface luxury-frame relative overflow-hidden p-8 lg:p-12">
            <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-4 left-8 h-px w-36 neon-line" />
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary">{t("eyebrow")}</p>
            <h2 className="max-w-4xl font-[var(--font-heading)] text-5xl leading-tight text-foreground lg:text-7xl">{t("headline")}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{t("description")}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[0_0_30px_rgba(7,255,196,0.32)] transition hover:translate-y-[-1px]" href={`/${locale}/auth/register`}>
                {t("startTrial")}
              </Link>
              <Link className="rounded-full border border-accent/50 bg-secondary/60 px-6 py-3 text-accent transition hover:border-accent hover:bg-secondary" href={`/${locale}/pricing`}>
                {t("seePlans")}
              </Link>
            </div>

            <div className="mt-10 grid gap-3">
              {highlights.map((item) => (
                <div key={item} className="interactive-card rounded-2xl border border-border/80 bg-black/10 px-3 py-3 text-sm text-foreground/90">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="surface interactive-card luxury-frame overflow-hidden p-7">
              <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">{t("signatureAtmosphere")}</p>
              <div className="mt-5 rounded-[2rem] border border-border/80 bg-[linear-gradient(145deg,rgba(28,22,18,0.92),rgba(15,13,12,0.98))] p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.25em] text-primary">{t("vipRoom")}</span>
                  <span className="rounded-full border border-accent/35 px-3 py-1 text-xs text-accent">{t("luxuryCut")}</span>
                </div>
                <div className="mt-8 grid grid-cols-[0.7fr_1.3fr] gap-4">
                  <div className="rounded-[1.5rem] border border-border/70 bg-[linear-gradient(180deg,rgba(94,67,43,0.9),rgba(48,31,18,0.96))]" />
                  <div className="space-y-3">
                    <div className="h-10 rounded-full bg-primary/15 neon-line" />
                    <div className="h-24 rounded-[1.5rem] border border-border/60 bg-secondary/40" />
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-12 rounded-2xl border border-accent/25 bg-accent/10" />
                      <div className="h-12 rounded-2xl border border-primary/25 bg-primary/10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface interactive-card luxury-frame p-7">
              <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">{t("curatedDirection")}</p>
              <div className="mt-5 space-y-4">
                {experienceNotes.map((note) => (
                  <div key={note.label} className="flex items-start justify-between gap-4 border-b border-border/70 pb-4 last:border-b-0 last:pb-0">
                    <span className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{note.label}</span>
                    <span className="max-w-[14rem] text-right text-sm text-foreground">{note.value}</span>
                  </div>
                ))}
              </div>
              <div className="interactive-card mt-8 rounded-[1.75rem] border border-primary/30 bg-primary/10 p-4">
                <p className="text-sm text-muted-foreground">{t("starterPlan")}</p>
                <p className="mt-2 text-4xl font-semibold text-primary">
                  {formatCurrency(pricingCards[0].prices[currency], currency, locale)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{t("monthlyPerShop")}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
