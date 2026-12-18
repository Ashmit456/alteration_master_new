import Link from "next/link";
import Reveal from "@/components/Reveal";
import ServicePageIntro from "@/components/ServicePageIntro";
import { pageMetadata } from "@/lib/site";

const path = "/leather-bag-repair-delhi";
const title = "Leather Bag Repair in Delhi";
const description = "Bring your leather bag to Karol Bagh for an assessment of worn handles, damaged straps, torn seams, lining wear or colour loss.";

export const metadata = pageMetadata(path, title, description);

export default function BagRepairPage() {
  return (
    <div className="container section">
      <ServicePageIntro path={path} title={title} description={description} />
      <Reveal as="section" className="service-row">
        <h2>What can be repaired?</h2>
        <ul className="detail-list">
          <li><strong>Handles and straps.</strong> Include a close-up of where the handle or strap attaches to the bag, especially if the surrounding leather is torn.</li>
          <li><strong>Seams, lining and hardware.</strong> Show us which seam has opened or which part of the lining, zip or clasp is damaged.</li>
          <li><strong>Cracks and faded colour.</strong> Photograph the affected area in daylight to show the grain and any difference in colour.</li>
        </ul>
      </Reveal>
      <Reveal as="section" className="service-row">
        <h2>What to send for an estimate</h2>
        <div>
          <p>Send a front and back photo of the bag plus close-ups of the damage. For an issue with the lining or zip, include a photo of the inside. We assess the material and condition before recommending a repair and discussing the cost.</p>
          <Link className="text-link" href="/leather-restoration-delhi">Explore leather restoration <span aria-hidden="true">↗</span></Link>
        </div>
      </Reveal>
      <Reveal as="section" className="service-row">
        <h2>How a bag assessment works</h2>
        <div>
          <ol className="detail-list">
            <li>Send front, back and inside views with close-ups of the damage.</li>
            <li>We check whether handles, straps, seams, lining or hardware also need attention.</li>
            <li>You receive an explanation of the suitable repair approach and estimate before work starts.</li>
          </ol>
          <p>Structural repairs may require more than surface treatment if the surrounding leather or stitching is weakened.</p>
        </div>
      </Reveal>
      <Reveal as="section" className="faq">
        <h2>Bag repair questions</h2>
        <details><summary>Can you assess designer or branded bags?</summary><p>We assess the leather and repair condition rather than brand claims. The initial photos help us determine whether an in-person assessment is useful.</p></details>
        <details><summary>Should I send photos of the lining?</summary><p>Yes. A full bag photo plus close-ups of the lining, seams, handles or hardware gives a clearer picture of the likely repair.</p></details>
      </Reveal>
      <Reveal as="section" className="service-row">
        <h2>Visit the Karol Bagh workshop</h2>
        <div>
          <p>Bring your bag to Alteration Master at 4733 Hardhyan Singh Road, Reghar Pura, Karol Bagh, Delhi 110005.</p>
          <div className="cta-row service-actions">
            <Link className="button" href="/booking-form">Request a bag assessment</Link>
            <Link className="text-link" href="/contact">Workshop directions <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
