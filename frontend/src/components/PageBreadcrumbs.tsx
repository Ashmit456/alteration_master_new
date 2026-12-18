import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { siteOrigin } from "@/lib/site";

type PageBreadcrumbsProps = {
  title: string;
  path: string;
};

export default function PageBreadcrumbs({ title, path }: PageBreadcrumbsProps) {
  const url = `${siteOrigin}${path}`;

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteOrigin}/` },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      }} />
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
    </>
  );
}
