import Link from "next/link";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/about",
  "About the Leather Workshop in Delhi",
  "Meet Manish Gupta, founder of Alteration Master in Karol Bagh. He studied Leather Technology and has over 30 years of experience in leather restoration and custom work.",
);

export default function AboutPage() {
  return (
    <div className="container section">
      <PageBreadcrumbs title="About" path="/about" />
      <Reveal as="header" className="page-intro">
        <p className="eyebrow">The workshop</p>
        <h1 className="section-title">About Alteration Master</h1>
      </Reveal>
      <Reveal as="section" className="service-row">
        <h2 id="manish-gupta">Manish Gupta, founder</h2>
        <div>
          <p>Manish studied Leather Technology at HBTU and has over 30 years of experience in leather technology, restoration and custom work. He runs Alteration Master in Reghar Pura, Karol Bagh.</p>
          <Link className="text-link" href="/#restoration-work">See the workshop’s repairs <span aria-hidden="true">↗</span></Link>
        </div>
      </Reveal>
      <Reveal as="section" className="service-row">
        <h2>How we assess a repair</h2>
        <div>
          <p>We look at the material and the extent of the damage before recommending a repair. Bring the item to the workshop or share clear photos of the affected areas.</p>
          <Link className="text-link" href="/contact">Contact the workshop <span aria-hidden="true">↗</span></Link>
        </div>
      </Reveal>
    </div>
  );
}
