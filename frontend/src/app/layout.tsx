import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { businessName, siteOrigin } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: businessName, template: `%s | ${businessName}` },
  description: "Leather repair, restoration and custom leather work at Alteration Master in Karol Bagh, Delhi.",
  openGraph: {
    type: "website",
    siteName: businessName,
    locale: "en_IN",
    url: siteOrigin,
    title: businessName,
    description: "Leather repair, restoration and custom leather work at Alteration Master in Karol Bagh, Delhi.",
    images: [{ url: "/images/leather-jacket-and-bag-hero.webp", alt: "Leather jacket and bag at Alteration Master in Delhi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: businessName,
    description: "Leather repair, restoration and custom leather work at Alteration Master in Karol Bagh, Delhi.",
    images: ["/images/leather-jacket-and-bag-hero.webp"],
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
