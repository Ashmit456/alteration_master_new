import Link from "next/link";
import Reveal from "@/components/Reveal";
import ServicePageIntro from "@/components/ServicePageIntro";
import { pageMetadata } from "@/lib/site";

const path = "/leather-jacket-repair-delhi";
const title = "Leather Jacket Repair in Delhi";
const description = "Get a leather jacket assessed in Karol Bagh for torn seams, worn linings, damaged zips, scratches or faded colour.";

export const metadata = pageMetadata(path, title, description);

export default function JacketRepairPage() {
  return (
    <div className="container section">
      <ServicePageIntro path={path} title={title} description={description} />
      <Reveal as="section" className="service-row">
        <h2>What can be repaired?</h2>
        <ul className="detail-list">
          <li><strong>Seams and tears.</strong> Show us where the jacket has opened or where the leather has torn.</li>
          <li><strong>Linings and zips.</strong> Bring the jacket in if the lining has split, the zip is stuck or the hardware is worn.</li>
          <li><strong>Scuffs and colour loss.</strong> Share close-ups of worn cuffs, collars and seams so we can assess the finish.</li>
        </ul>
      </Reveal>
      <Reveal as="section" className="service-row">
        <h2>See jackets before and after repair</h2>
        <div>
          <p>Browse side-by-side photos of previous jacket work, including the sleeves and quilted panels.</p>
          <Link className="text-link" href="/#restoration-work">View jacket repair examples <span aria-hidden="true">↗</span></Link>
        </div>
      </Reveal>
      <Reveal as="section" className="service-row">
        <h2>Get a repair estimate</h2>
        <div>
          <p>Send a photo of the whole jacket and a close-up of each damaged area, or visit the workshop at 4733 Hardhyan Singh Road, Karol Bagh. We’ll discuss repair options and an estimate after assessing the jacket.</p>
          <div className="cta-row service-actions">
            <Link className="button" href="/booking-form">Request a jacket assessment</Link>
            <Link className="text-link" href="/contact">Workshop directions <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
