import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Book a Leather Repair Assessment",
  description: "Submit a leather repair or custom jacket enquiry to Alteration Master in Delhi.",
  alternates: { canonical: "/booking-form" },
  robots: { index: false, follow: true },
};

export default function BookingPage() {
  return (
    <div className="container section booking-layout">
      <Reveal as="header" className="page-intro">
        <p className="eyebrow">Book an assessment</p>
        <h1 className="section-title">Tell us what you need</h1>
        <p>Describe the item you’d like repaired or made, then continue to WhatsApp to send your enquiry. You can attach photos in the chat.</p>
      </Reveal>
      <Reveal className="booking-form-reveal">
        <BookingForm />
      </Reveal>
    </div>
  );
}
