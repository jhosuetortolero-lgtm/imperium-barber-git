import { getLocale } from "next-intl/server";
import { AuthCard } from "@/modules/auth/components/auth-card";

export default async function LoginPage() {
  const locale = await getLocale();
  return <AuthCard mode="login" locale={locale} />;
}
