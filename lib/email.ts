import { resend } from "./resend";

const FROM = process.env.EMAIL_FROM!;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL!;

interface CustomerEmail {
  email: string;
  fullName: string;
  bookingReference: string;
}

interface AdminEmail {
  bookingReference: string;
  fullName: string;
  email: string;
  mobile: string;
  question: string;
  amount: number;
}

//sendCustomerConfirmationEmail(appointment)
//sendAdminNotificationEmail(appointment)


export async function sendAdminNotificationEmail(data: AdminEmail) {
  try {
    const result = await resend.emails.send({
      from: FROM,
      to: ADMIN_EMAIL,
      subject: "New Paid Consultation",
html: `
  <h2>New Paid Consultation</h2>

  <p><strong>Booking Reference:</strong> ${data.bookingReference}</p>

  <p><strong>Name:</strong> ${data.fullName}</p>

  <p><strong>Email:</strong> ${data.email}</p>

  <p><strong>Mobile:</strong> ${data.mobile}</p>

  <p><strong>Amount:</strong> ₹${data.amount}</p>

  <p><strong>Question:</strong></p>

  <p>${data.question}</p>

  <hr />

  <p>Please contact the customer within <strong>1 hour</strong>.</p>
`,


    });

    console.log("Admin email:", result);

    return result;
  } catch (err) {
    console.error("Admin email error:", err);
    throw err;
  }
}

export async function sendCustomerConfirmationEmail(
  data: CustomerEmail
) {

  try{
  const result = await resend.emails.send({
    from: FROM,
    to: data.email,
    subject: "Your Astro Open Consultation is Confirmed ✨",

    html: `
      <h2>Thank you for booking with Astro Open!</h2>

      <p>Hi ${data.fullName},</p>

      <p>Your payment has been received successfully.</p>

      <p>
        <strong>Booking Reference:</strong>
        ${data.bookingReference}
      </p>

      <p>
        We'll contact you within 24 hours to schedule your consultation.
      </p>

      <p>Warm regards,<br/>Astro Open</p>
    `,
  });

console.log("Resend response:", result);

return result;
}catch(err){
  console.error("Resend error:", err);
  throw err;
}

}
