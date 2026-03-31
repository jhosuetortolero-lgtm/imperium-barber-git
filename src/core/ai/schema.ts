import { LocaleCode, MembershipRole } from "@prisma/client";
import { z } from "zod";

export const aiChatRequestSchema = z.object({
  tenantId: z.string().cuid(),
  userId: z.string().cuid(),
  role: z.nativeEnum(MembershipRole),
  locale: z.nativeEnum(LocaleCode),
  message: z.string().min(1),
  conversationId: z.string().cuid().optional()
});

export type AiChatRequest = z.infer<typeof aiChatRequestSchema>;
