import Link from "next/link";
import Reveal from "@/components/Reveal";
import ServicePageIntro from "@/components/ServicePageIntro";
import { pageMetadata } from "@/lib/site";

const path = "/leather-upholstery-repair-delhi";
const title = "Leather Upholstery Repair in Delhi";
const description = "Get leather furniture assessed in Delhi for worn panels, surface damage and colour loss at Alteration Master's Karol Bagh workshop.";

export const metadata = pageMetadata(path, title, description);

export default function LeatherUpholsteryRepairPage() {
  return (
    <div className="container section">
      <ServicePageIntro path={path} title={title} description={description} />
      <Reveal as="section" className="service-row">
        <h2>Leather furniture restoration</h2>
        <div>
          <p>We assess leather upholstery for surface wear, scuffs, colour loss and sections that may need replacing. The suitable repair depends on the material, finish and condition of each panel.</p>
          <p>For an initial review, share a photo of the whole piece and close-ups of each worn area. We can then discuss the next steps for an assessment.</p>
        </div>
      </Reveal>
      <Reveal as="section" className="service-row">
        <h2>Discuss an upholstery assessment</h2>
        <div>
          <p>Contact Alteration Master in Karol Bagh, Delhi, and describe the furniture and its condition. We’ll review the details before discussing repair options and an estimate.</p>
          <div className="cta-row service-actions">
            <Link className="button" href="/booking-form">Ask about leather upholstery repair</Link>
            <Link className="text-link" href="/leather-restoration-delhi">Leather restoration services <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </Reveal>
      <Reveal as="section" className="faq">
        <h2>Upholstery repair questions</h2>
        <details><summary>What should I photograph?</summary><p>Send the whole piece, a close-up of each worn panel and views of any seams or edges that are damaged.</p></details>
        <details><summary>Can you assess furniture that has not been brought to the workshop?</summary><p>Photos can help with an initial discussion. We confirm whether a physical assessment is needed after reviewing the item and location.</p></details>
      </Reveal>
    </div>
  );
}
