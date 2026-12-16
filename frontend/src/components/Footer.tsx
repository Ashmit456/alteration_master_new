import Link from "next/link";
import { getDirectionsUrl } from "@/lib/googleBusiness";
import Reveal from "@/components/Reveal";
import { callPhoneNumbers, whatsappPhoneNumber } from "@/lib/site";

export default function Footer() {
  return (
    <Reveal as="footer" className="footer" distance={8} duration={0.45}>
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand" href="/">Alteration Master</Link>
            <p>Leather repair &amp; restoration in Delhi</p>
          </div>
          <div>
            <h2 className="eyebrow">Visit the workshop</h2>
            <address>4733 Hardhyan Singh Road, Reghar Pura<br />Karol Bagh, Delhi 110005</address>
            <a className="text-link" href={getDirectionsUrl()} target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a>
          </div>
          <div>
            <h2 className="eyebrow">Get in touch</h2>
            {callPhoneNumbers.map((phone) => (
              <a href={`tel:${phone.number}`} key={phone.number}>{phone.display}</a>
            ))}
            <a href={`https://wa.me/${whatsappPhoneNumber.number.slice(1)}`} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} Alteration Master</div>
      </div>
    </Reveal>
  );
}
