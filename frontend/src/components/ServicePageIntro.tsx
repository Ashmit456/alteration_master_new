import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { businessId, siteOrigin } from "@/lib/site";

type ServicePageIntroProps = {
  path: string;
  title: string;
  description: string;
};

export default function ServicePageIntro({ path, title, description }: ServicePageIntroProps) {
  const url = new URL(path, siteOrigin).href;
  return (
    <Reveal as="header" className="page-intro">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteOrigin + "/" },
              { "@type": "ListItem", position: 2, name: "Services", item: siteOrigin + "/services" },
              { "@type": "ListItem", position: 3, name: title, item: url },
            ],
          },
          {
            "@type": "Service",
            name: title,
            description,
            url,
            provider: { "@id": businessId },
            areaServed: { "@type": "City", name: "Delhi" },
          },
        ],
      }} />
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/services">Services</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <h1 className="section-title">{title}</h1>
      <p>{description}</p>
    </Reveal>
  );
}
