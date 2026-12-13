export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

export async function GET() {
  try {
    await sendWhatsAppMessage(
      "917219686282", // Replace with YOUR VERIFIED TEST NUMBER (digits only)
      `🎉 Hello!

This is your first WhatsApp message from Astro Open.

If you're reading this, the integration is working successfully!`
    );

    return NextResponse.json({
      success: true,
    });
  } catch (err: any) {
    console.error(err);

    return NextResponse.json(
      {
        success: false,
        error: err.message,
      },
      { status: 500 }
    );
  }
}
