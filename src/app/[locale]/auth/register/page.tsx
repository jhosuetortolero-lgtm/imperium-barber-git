import { getLocale } from "next-intl/server";
import { AuthCard } from "@/modules/auth/components/auth-card";

export default async function RegisterPage() {
  const locale = await getLocale();
  return <AuthCard mode="register" locale={locale} />;
}
