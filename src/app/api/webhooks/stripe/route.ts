import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      message: "Stripe webhook endpoint scaffolded. Signature validation and handlers are pending provider credentials."
    },
    { status: 202 }
  );
}
