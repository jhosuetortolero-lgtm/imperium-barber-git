import { CurrencyCode } from "@prisma/client";

export function formatCurrency(amountMinor: number, currency: CurrencyCode, locale: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2
  }).format(amountMinor / 100);
}
