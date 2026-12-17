import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";
import {
  sendCustomerConfirmationEmail,
  sendAdminNotificationEmail,
} from "@/lib/email";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      bookingReference,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = body;

    const expectedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET!
      )
      .update(
        `${razorpay_order_id}|${razorpay_payment_id}`
      )
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid payment signature.",
        },
        {
          status: 400,
        }
      );
    }

const { data: booking } = await supabaseAdmin
  .from("appointments")
  .select("payment_status")
  .eq("booking_reference", bookingReference)
  .single();

if (!booking) {
  return NextResponse.json(
    {
      success: false,
      error: "Booking not found.",
    },
    {
      status: 404,
    }
  );
}

if (booking.payment_status === "paid") {
  return NextResponse.json({
    success: true,
    message: "Already verified.",
  });
}


const { data: appointment, error } = await supabaseAdmin
  .from("appointments")
  .update({
    payment_status: "paid",
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    paid_at: new Date().toISOString(),
  })
  .eq("booking_reference", bookingReference)
  .select()
  .single();


    if (error) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        {
          status: 500,
        }
      );
    }


console.log("Mobile from DB:", appointment.mobile);
const phone = appointment.mobile.replace(/\D/g, "");

const formattedPhone = phone.startsWith("91")
  ? phone
  : `91${phone}`;


console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! Formatted phone:", formattedPhone);


try{
await sendWhatsAppMessage(
  formattedPhone,
  `🙏 Hello ${appointment.full_name},

Your payment has been received successfully.

Booking Reference:
${appointment.booking_reference}

Thank you for choosing Astro Open.

We will contact you within 1 hours to schedule your consultation.

- Astro Open`
);

}catch(err){
   console.log(err);
}

console.log("Sending customer email...");
await sendCustomerConfirmationEmail({
  email: appointment.email,
  fullName: appointment.full_name,
  bookingReference,
});


console.log("Sending admin email...");
await sendAdminNotificationEmail({
  bookingReference,
  fullName: appointment.full_name,
  email: appointment.email,
  mobile: appointment.mobile,
  question: appointment.question,
  amount: appointment.amount,
});



    return NextResponse.json({
      success: true,
    });

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        success: false,
        error: "Verification failed.",
      },
      {
        status: 500,
      }
    );
  }
}
