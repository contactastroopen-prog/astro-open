import { NextRequest, NextResponse } from "next/server";
import { razorpay } from "@/lib/payments/providers/razorpay";
import { supabase } from "@/lib/supabase";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: NextRequest) {
  try {
    const { bookingReference } = await req.json();

const { data: booking, error } = await supabaseAdmin
  .from("appointments")
  .select("*")
  .eq("booking_reference", bookingReference)
  .single();

console.log("Searching for:", bookingReference);
console.log("Booking:", booking);
console.log("Supabase error:", error);

if (error) {
  return NextResponse.json(
    {
      success: false,
      error: error.message,
    },
    { status: 500 }
  );
}

if (!booking) {
  return NextResponse.json(
    {
      success: false,
      error: "Booking not found",
    },
    { status: 404 }
  );
}














    const order = await razorpay.orders.create({
      amount: booking.amount * 100, // Razorpay expects paise
      currency: "INR",
      receipt: booking.booking_reference,
    });

    await supabaseAdmin
      .from("appointments")
      .update({
        razorpay_order_id: order.id,
      })
      .eq("booking_reference", bookingReference);

    return NextResponse.json({
      success: true,
      order,
      booking,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to create order.",
      },
      { status: 500 }
    );
  }
}
