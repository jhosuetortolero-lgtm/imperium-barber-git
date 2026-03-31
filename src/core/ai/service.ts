import { buildSystemPrompt } from "@/core/ai/prompts";
import { AiChatRequest } from "@/core/ai/schema";

export async function executeAiAssistant(input: AiChatRequest) {
  const systemPrompt = buildSystemPrompt({
    tenantName: "Tenant Context Pending DB Resolution",
    role: input.role,
    locale: input.locale
  });

  return {
    conversationId: input.conversationId ?? null,
    systemPrompt,
    message: "AI orchestration scaffolded. Connect provider adapters and tools to enable production execution.",
    toolsAvailable: ["appointments.searchAvailability", "appointments.create", "appointments.cancel", "appointments.reschedule"]
  };
}
