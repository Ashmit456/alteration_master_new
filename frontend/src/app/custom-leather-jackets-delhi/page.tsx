import Link from "next/link";
import Reveal from "@/components/Reveal";
import ServicePageIntro from "@/components/ServicePageIntro";
import { pageMetadata } from "@/lib/site";

const path = "/custom-leather-jackets-delhi";
const title = "Custom Leather Jackets in Delhi";
const description = "Discuss a made-to-order leather jacket in Karol Bagh, Delhi, including design, measurements, fit and leather selection.";

export const metadata = pageMetadata(path, title, description);

export default function CustomLeatherJacketsPage() {
  return (
    <div className="container section">
      <ServicePageIntro path={path} title={title} description={description} />
      <Reveal as="section" className="service-row">
        <h2>Plan a made-to-order jacket</h2>
        <div>
          <p>Alteration Master discusses your design, takes measurements and helps you choose a leather for a custom jacket. Bring a reference photo if you have a particular cut, fit or detail in mind.</p>
          <p>We’ll review the design with you and discuss the work and estimate before making the jacket.</p>
        </div>
      </Reveal>
      <Reveal as="section" className="service-row">
        <h2>Start with a design discussion</h2>
        <div>
          <p>Share the style you have in mind and any reference images, then contact the Karol Bagh workshop to discuss measurements and materials.</p>
          <div className="cta-row service-actions">
            <Link className="button" href="/booking-form">Discuss a custom jacket</Link>
            <Link className="text-link" href="/services#custom-jackets">View all leather services <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </Reveal>
      <Reveal as="section" className="faq">
        <h2>Custom jacket questions</h2>
        <details><summary>What reference details should I bring?</summary><p>Bring a reference image or describe the intended cut, collar, cuffs, pockets and lining. Photos of an existing jacket can help explain the fit you want.</p></details>
        <details><summary>Do you confirm measurements and cost before work?</summary><p>Yes. The design, measurements, leather and estimate are discussed before work is confirmed.</p></details>
      </Reveal>
    </div>
  );
}
