import Link from "next/link";
import Reveal from "@/components/Reveal";
import ServicePageIntro from "@/components/ServicePageIntro";
import { pageMetadata } from "@/lib/site";

const path = "/leather-restoration-delhi";
const title = "Leather Restoration in Delhi";
const description = "Get an assessment for scuffed, faded or damaged leather jackets, bags and upholstery at our Karol Bagh workshop.";

export const metadata = pageMetadata(path, title, description);

export default function RestorationPage() {
  return (
    <div className="container section">
      <ServicePageIntro path={path} title={title} description={description} />
      <Reveal as="section" className="service-row">
        <h2>Surface damage and colour loss</h2>
        <div>
          <p>We inspect the material, existing finish and depth of the damage before recommending a treatment. For furniture, send photos of the entire piece as well as individual worn panels.</p>
          <Link className="text-link" href="/services#upholstery-restoration">Leather upholstery restoration <span aria-hidden="true">↗</span></Link>
        </div>
      </Reveal>
      <Reveal as="section" className="service-row">
        <h2>Jackets and bags</h2>
        <div>
          <p>Tell us if the item also has a worn zip, split lining, damaged strap or torn seam so we can assess the repair as a whole.</p>
          <div className="cta-row service-actions">
            <Link className="text-link" href="/leather-jacket-repair-delhi">Leather jacket repair</Link>
            <Link className="text-link" href="/leather-bag-repair-delhi">Leather bag repair</Link>
          </div>
        </div>
      </Reveal>
      <Reveal><Link className="button" href="/booking-form">Request a restoration assessment</Link></Reveal>
    </div>
  );
}
