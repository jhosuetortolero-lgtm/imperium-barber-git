import { NextResponse } from "next/server";
import { aiChatRequestSchema } from "@/core/ai/schema";
import { executeAiAssistant } from "@/core/ai/service";

export async function POST(request: Request) {
  const json = await request.json();
  const input = aiChatRequestSchema.parse(json);
  const response = await executeAiAssistant(input);

  return NextResponse.json(response);
}
