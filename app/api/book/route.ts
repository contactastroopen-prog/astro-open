import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { getConsultationAmount } from "@/lib/pricing";

function generateBookingReference() {
  const now = new Date();

  const date =
    now.getFullYear().toString() +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");

  const random = Math.floor(Math.random() * 9000) + 1000;

  return `AO-${date}-${random}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

const amount = getConsultationAmount(body.consultationId);

    const bookingReference = generateBookingReference();

    const { error } = await supabase
      .from("appointments")
      .insert({
        booking_reference: bookingReference,

        consultation_id: body.consultationId,

        full_name: body.fullName,
        gender: body.gender,

        mobile: body.mobile,
        email: body.email,

        birth_date: body.birthDate,
        birth_time: body.birthTime,

        birth_place: body.birthPlace,
        birth_city: body.birthCity,
        birth_state: body.birthState,
        birth_country: body.birthCountry,

        consultation_mode: body.consultationMode,

        question: body.question,

        service_consent: body.serviceConsent,
        marketing_consent: body.marketingConsent,

        amount,

        payment_status: "pending",
      });

    if (error) {
      console.error(error);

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

    return NextResponse.json({
      success: true,
      bookingReference,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}
