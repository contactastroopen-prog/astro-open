import { BookingForm } from "@/components/booking";
import { Navbar } from "@/components/layout/Navbar";

export default function BookPage() {
  return (
    <main className="min-h-screen bg-[#FFFDF7]">
 <>
      <Navbar />
      <BookingForm />
    </>
    </main>
  );
}
