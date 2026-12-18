import GoogleLocation from "@/components/GoogleLocation";
import GoogleReviews from "@/components/GoogleReviews";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import Reveal from "@/components/Reveal";
import { callPhoneNumbers, pageMetadata, whatsappPhoneNumber } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Contact & Directions",
  "Call or WhatsApp Alteration Master about leather repair, or visit the workshop at 4733 Hardhyan Singh Road, Karol Bagh, Delhi 110005.",
);

export default function ContactPage() {
  return (
    <div className="container section">
      <PageBreadcrumbs title="Contact" path="/contact" />
      <Reveal as="h1" className="section-title">Contact Alteration Master</Reveal>
      <Reveal className="contact-grid">
        <div>
          <h2>Get in touch</h2>
          {callPhoneNumbers.map((phone) => (
            <p key={phone.number}><strong>Phone:</strong> <a href={`tel:${phone.number}`}>{phone.display}</a></p>
          ))}
          <p><strong>WhatsApp:</strong> <a href={`https://wa.me/${whatsappPhoneNumber.number.slice(1)}`} target="_blank" rel="noopener noreferrer">{whatsappPhoneNumber.display}</a></p>
          <p><strong>Address:</strong> 4733 Hardhyan Singh Road, Reghar Pura near Shani Mandir, Karol Bagh, Delhi 110005</p>
          <p><strong>Pickup and drop:</strong> Ask on WhatsApp or by phone about current pickup and drop arrangements in Delhi NCR. Availability is confirmed for the item and location.</p>
        </div>
        <GoogleLocation />
      </Reveal>
      <Reveal className="contact-reviews">
        <GoogleReviews />
      </Reveal>
    </div>
  );
}
