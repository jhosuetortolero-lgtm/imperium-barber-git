import { CurrencyCode } from "@prisma/client";

export const localeCurrencyMap = {
  "pt-BR": CurrencyCode.BRL,
  "en-US": CurrencyCode.USD,
  "es-ES": CurrencyCode.EUR
} as const;

export const localeFlagMap = {
  "pt-BR": "🇧🇷",
  "en-US": "🇺🇸",
  "es-ES": "🇪🇸"
} as const;

export function resolveCurrencyForLocale(locale: string) {
  return localeCurrencyMap[locale as keyof typeof localeCurrencyMap] ?? CurrencyCode.BRL;
}

export function resolveFlagForLocale(locale: string) {
  return localeFlagMap[locale as keyof typeof localeFlagMap] ?? "🌐";
}
