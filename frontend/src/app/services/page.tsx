import Link from "next/link";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/services",
  "Leather Repair Services in Delhi",
  "See what Alteration Master can assess in Karol Bagh, from jacket zips and bag straps to leather upholstery and made-to-order jackets.",
);

export default function ServicesPage() {
  return (
    <div className="container section">
      <PageBreadcrumbs title="Services" path="/services" />
      <Reveal as="header" className="page-intro">
        <p className="eyebrow">Services</p>
        <h1 className="section-title">Leather repair &amp; custom work</h1>
        <p>Bring your item to the Karol Bagh workshop or send photos for an assessment. We’ll discuss the work and give you an estimate before we start.</p>
      </Reveal>
      <Reveal as="section" className="service-row" id="jacket-bag-repair">
        <h2>Jacket &amp; bag repair</h2>
        <div>
          <p>We assess scratches, colour loss, worn linings, torn seams and damaged hardware. The repair depends on the leather and the condition of the item.</p>
          <div className="cta-row service-actions">
            <Link className="text-link" href="/leather-jacket-repair-delhi">Leather jacket repair <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/leather-bag-repair-delhi">Leather bag repair <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </Reveal>
      <Reveal as="section" className="service-row" id="custom-jackets">
        <h2>Custom leather jackets</h2>
        <div>
          <p>We discuss your design, take measurements and help you choose a leather. Bring a reference if you have a particular cut or detail in mind.</p>
          <Link className="text-link" href="/custom-leather-jackets-delhi">Custom leather jackets in Delhi <span aria-hidden="true">↗</span></Link>
        </div>
      </Reveal>
      <Reveal as="section" className="service-row" id="upholstery-restoration">
        <h2>Upholstery restoration</h2>
        <div>
          <p>We assess leather furniture for surface damage, colour loss and sections that may need replacing.</p>
          <div className="cta-row service-actions">
            <Link className="text-link" href="/leather-restoration-delhi">Leather restoration <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/leather-upholstery-repair-delhi">Leather upholstery repair in Delhi <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/booking-form">Request an upholstery assessment <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
