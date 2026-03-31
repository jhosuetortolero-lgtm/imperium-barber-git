import { CurrencyCode, LocaleCode } from "@prisma/client";
import { z } from "zod";

export const createTenantSchema = z.object({
  name: z.string().min(2).max(120),
  slug: z.string().min(2).max(120),
  timezone: z.string().min(2),
  primaryLocale: z.nativeEnum(LocaleCode),
  primaryCurrency: z.nativeEnum(CurrencyCode)
});
