import { CurrencyCode } from "@prisma/client";
import { resolveCurrencyForLocale } from "@/core/i18n/locale-settings";

export const supportedCurrencies: Array<{
  code: CurrencyCode;
  locales: string[];
}> = [
  { code: CurrencyCode.BRL, locales: ["pt-BR"] },
  { code: CurrencyCode.USD, locales: ["en-US"] },
  { code: CurrencyCode.EUR, locales: ["es-ES"] }
];

export function getCurrencyForLocale(locale: string) {
  return resolveCurrencyForLocale(locale);
}
