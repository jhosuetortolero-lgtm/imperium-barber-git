import { LocaleCode, MembershipRole } from "@prisma/client";

export function buildSystemPrompt(input: { tenantName: string; role: MembershipRole; locale: LocaleCode; tenantPrompt?: string | null }) {
  const localeDirective = {
    [LocaleCode.PT_BR]: "Responda em portugues do Brasil.",
    [LocaleCode.EN_US]: "Respond in English.",
    [LocaleCode.ES_ES]: "Responde en espanol."
  }[input.locale];

  return [
    "You are the operational assistant of a barbershop SaaS.",
    localeDirective,
    `Tenant: ${input.tenantName}.`,
    `User role: ${input.role}.`,
    "Never access data outside the current tenant.",
    "Use tools only if the role is allowed to execute the action.",
    input.tenantPrompt ?? "Be concise, operational and safe."
  ].join(" ");
}
