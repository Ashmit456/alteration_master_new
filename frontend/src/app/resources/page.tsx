import Link from "next/link";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import Reveal from "@/components/Reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/resources",
  "Leather Care Advice",
  "Practical advice on caring for leather, cleaning jackets safely, measuring for a custom jacket and knowing when to seek a leather repair assessment.",
);

export default function ResourcesPage() {
  return (
    <div className="container section">
      <PageBreadcrumbs title="Leather care" path="/resources" />
      <Reveal as="h1" className="section-title">Leather care resources</Reveal>
      <Reveal as="section" className="resource-block">
        <h2>Basic leather care</h2>
        <ul><li>Dust with a soft, dry cloth.</li><li>For cleaning, use a damp cloth and a product intended for the leather type.</li><li>Avoid soaking leather or exposing it to direct heat.</li><li>Test conditioners or protective products on a small hidden area first.</li></ul>
      </Reveal>
      <Reveal as="section" className="resource-block">
        <h2>Custom jacket measurements</h2>
        <ol><li>Chest: measure around the fullest part while the tape stays horizontal.</li><li>Waist: measure around the narrowest point.</li><li>Shoulders: measure across the back from shoulder edge to shoulder edge.</li><li>Length: measure from the shoulder top to the desired hemline.</li></ol>
      </Reveal>
      <Reveal as="section" className="resource-block">
        <h2>What to share for a leather repair assessment</h2>
        <p>Start with a photo of the whole item, then add close-ups of the damaged areas. For a jacket or bag, mention any related issue with the seams, lining, zip, handles or straps. For leather furniture, include the whole piece and close-ups of each worn panel. These details help us understand what needs to be assessed.</p>
        <p>Explore <Link href="/leather-jacket-repair-delhi">leather jacket repair</Link>, <Link href="/leather-bag-repair-delhi">leather bag repair</Link> or <Link href="/leather-upholstery-repair-delhi">leather upholstery repair in Delhi</Link>.</p>
      </Reveal>
      <Reveal className="faq">
        <h2>Frequently asked questions</h2>
        <details><summary>How often should leather be conditioned?</summary><p>Frequency depends on use and the leather finish. Conditioning too often can leave residue, so follow the product instructions or ask a professional.</p></details>
        <details><summary>How should a leather jacket be cleaned?</summary><p>Use a soft cloth and a cleaner suitable for that leather. Avoid harsh household chemicals and test first in a hidden area.</p></details>
        <details><summary>When should an item receive professional repair?</summary><p>Consider professional assessment for tears, structural damage, severe cracking or discoloration that cleaning does not address.</p></details>
      </Reveal>
    </div>
  );
}
