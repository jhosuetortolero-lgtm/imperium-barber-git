import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getLocale } from "next-intl/server";
import { routing } from "@/core/i18n/routing";
import { AppProviders } from "@/components/providers/app-providers";
import { LocaleSwitcher } from "@/components/locale-switcher";

export default async function LocaleLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  if (!routing.locales.includes(locale as never)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <AppProviders locale={locale}>
        <div className="fixed right-4 top-4 z-[10000] lg:right-8 lg:top-6">
          <div
            className="pointer-events-auto"
            style={{
              position: "fixed",
              top: "16px",
              right: "16px",
              zIndex: 10000
            }}
          >
            <LocaleSwitcher currentLocale={locale} />
          </div>
        </div>
        {children}
      </AppProviders>
    </NextIntlClientProvider>
  );
}
