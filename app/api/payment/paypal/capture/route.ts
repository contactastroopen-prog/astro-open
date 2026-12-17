export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { ordersController } from "@/lib/payments/providers/paypal";
import { supabaseAdmin } from "@/lib/supabase-admin";
import {
  sendCustomerConfirmationEmail,
  sendAdminNotificationEmail,
} from "@/lib/email";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.redirect(
        new URL("/payment/failed", req.url)
      );
    }

    // Capture the PayPal payment
    const response = await ordersController.captureOrder({
      id: token,
    });

    const result = response.result;

    if (result.status !== "COMPLETED") {
      return NextResponse.redirect(
        new URL("/payment/failed", req.url)
      );
    }

    // Retrieve booking reference
    const bookingReference =
      result.purchaseUnits?.[0]?.referenceId;

    if (!bookingReference) {
      throw new Error("Booking reference missing.");
    }

    // Fetch appointment
    const { data: appointment, error: fetchError } =
      await supabaseAdmin
        .from("appointments")
        .select("*")
        .eq("booking_reference", bookingReference)
        .single();

    if (fetchError || !appointment) {
      throw new Error("Appointment not found.");
    }

    // Already paid?
    if (appointment.payment_status === "paid") {
const successUrl = new URL("/booking/success", req.url);
successUrl.searchParams.set("bookingReference", bookingReference);
successUrl.searchParams.set("payment", "PayPal");

return NextResponse.redirect(successUrl);

    }

    // Update appointment
    const { error: updateError } = await supabaseAdmin
      .from("appointments")
.update({
  payment_status: "paid",
  paid_at: new Date().toISOString(),
  paypal_order_id: result.id,
  paypal_capture_id:
    result.purchaseUnits?.[0]?.payments?.captures?.[0]?.id,
})
      .eq("booking_reference", bookingReference);

    if (updateError) {
      throw updateError;
    }

    // WhatsApp
    try {
      const phone = appointment.mobile.replace(/\D/g, "");

      const formattedPhone = phone.startsWith("91")
        ? phone
        : `91${phone}`;

      await sendWhatsAppMessage(
        formattedPhone,
        `🙏 Hello ${appointment.full_name},

Your payment has been received successfully.

Booking Reference:
${appointment.booking_reference}

Thank you for choosing Astro Open.

We will contact you within 24 hours to schedule your consultation.

- Astro Open`
      );
    } catch (err) {
      console.error(err);
    }

    // Customer email
    await sendCustomerConfirmationEmail({
      email: appointment.email,
      fullName: appointment.full_name,
      bookingReference,
    });

    // Admin email
    await sendAdminNotificationEmail({
      bookingReference,
      fullName: appointment.full_name,
      email: appointment.email,
      mobile: appointment.mobile,
      question: appointment.question,
      amount: appointment.amount,
    });

const successUrl = new URL("/booking/success", req.url);
successUrl.searchParams.set("bookingReference", bookingReference);
successUrl.searchParams.set("payment", "PayPal");

return NextResponse.redirect(successUrl);


  } catch (err) {
    console.error(err);

    return NextResponse.redirect(
      new URL("/payment/failed", req.url)
    );
  }
}
