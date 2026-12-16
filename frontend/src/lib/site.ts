import type { Metadata } from "next";

export const siteOrigin = "https://www.alterationmaster.in";
export const businessName = "Alteration Master";
export const businessId = `${siteOrigin}/#workshop`;
export const callPhoneNumbers = [
  { number: "+917827861761", display: "+91 7827861761" },
  { number: "+919873535173", display: "+91 9873535173" },
] as const;
export const whatsappPhoneNumber = callPhoneNumbers[1];

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const image = {
    url: "/images/leather-jacket-and-bag-hero.webp",
    alt: "Leather jacket and bag at Alteration Master in Delhi",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: businessName,
      locale: "en_IN",
      url: path,
      title: `${title} | ${businessName}`,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${businessName}`,
      description,
      images: [image.url],
    },
  };
}
