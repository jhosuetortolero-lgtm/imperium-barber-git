import { getLocale, getTranslations } from "next-intl/server";
import { pricingCards } from "@/modules/billing/data/pricing";
import { formatCurrency } from "@/core/money/format";
import { getCurrencyForLocale } from "@/core/money/currencies";

export default async function PricingPage() {
  const t = await getTranslations("marketing.pricing");
  const locale = await getLocale();
  const currency = getCurrencyForLocale(locale);

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(7,255,196,0.14),transparent_20%),radial-gradient(circle_at_bottom_right,rgba(255,199,87,0.12),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-20 vintage-grid" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">{t("eyebrow")}</p>
          <h1 className="mt-3 font-[var(--font-heading)] text-5xl leading-tight text-foreground lg:text-6xl">{t("title")}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{t("description")}</p>
        </div>

        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricingCards.map((plan, index) => (
            <article
              key={plan.code}
              className={`surface interactive-card luxury-frame relative overflow-hidden p-6 ${index === 1 ? "border-primary/50 shadow-[0_0_32px_rgba(7,255,196,0.16)]" : ""}`}
            >
              <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full bg-primary/10 blur-3xl" />
              <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">{plan.code}</p>
              <div className="mt-3 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-foreground">{plan.name}</h2>
                {index === 1 ? (
                  <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-primary">
                    {t("mostSold")}
                  </span>
                ) : null}
              </div>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{plan.description}</p>
              <p className="mt-6 text-[2rem] font-semibold text-accent">{formatCurrency(plan.prices[currency], currency, locale)}</p>
              <p className="mt-1 text-sm uppercase tracking-[0.22em] text-muted-foreground">{t("monthly")}</p>
              <ul className="mt-6 grid gap-2.5 text-sm text-foreground/90">
                {plan.features.map((feature) => (
                  <li key={feature} className="rounded-2xl border border-border/70 bg-black/10 px-3 py-2.5">
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
