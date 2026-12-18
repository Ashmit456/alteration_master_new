import Image from "next/image";
import Link from "next/link";
import GoogleReviews from "@/components/GoogleReviews";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { googleBusinessProfileUrl } from "@/lib/googleBusiness";
import { businessId, businessName, callPhoneNumbers, pageMetadata, siteOrigin } from "@/lib/site";

const heroImage = "/images/leather-jacket-and-bag-hero.webp";
const heroAlt = "Dark brown leather jacket and cognac leather bag";

export const metadata = pageMetadata(
  "/",
  "Leather Repair in Delhi",
  "Leather jacket and bag repair in Karol Bagh, Delhi. Ask Alteration Master about torn seams, damaged zips and linings, worn handles, colour loss or leather upholstery.",
);

const business = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteOrigin + "/#website",
      url: siteOrigin + "/",
      name: businessName,
      description: "Leather repair, restoration and custom leather work from a workshop in Karol Bagh, Delhi.",
      publisher: { "@id": businessId },
    },
    {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: businessName,
      url: siteOrigin + "/",
      logo: siteOrigin + "/logo.png",
      image: [siteOrigin + heroImage, siteOrigin + "/logo.png"],
      telephone: callPhoneNumbers.map((phone) => phone.number),
      sameAs: [googleBusinessProfileUrl],
      areaServed: { "@type": "City", name: "Delhi" },
      founder: {
        "@type": "Person",
        "@id": siteOrigin + "/about#manish-gupta",
        name: "Manish Gupta",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Leather repair and custom services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Leather jacket repair", url: siteOrigin + "/leather-jacket-repair-delhi" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Leather bag repair", url: siteOrigin + "/leather-bag-repair-delhi" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Leather restoration", url: siteOrigin + "/leather-restoration-delhi" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Leather upholstery restoration", url: siteOrigin + "/leather-upholstery-repair-delhi" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom leather jackets", url: siteOrigin + "/custom-leather-jackets-delhi" } },
        ],
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "4733 Hardhyan Singh Road, Reghar Pura, Karol Bagh",
        addressLocality: "Delhi",
        addressRegion: "Delhi",
        postalCode: "110005",
        addressCountry: "IN",
      },
    },
  ],
};

const services = [
  { title: "Leather jacket repair", text: "Torn seams, worn linings, broken zips and colour loss.", href: "/leather-jacket-repair-delhi" },
  { title: "Leather bag repair", text: "Worn handles, damaged straps, torn seams and lining wear.", href: "/leather-bag-repair-delhi" },
  { title: "Custom jackets", text: "Made-to-order leather jackets, with a choice of materials and fit.", href: "/custom-leather-jackets-delhi" },
  { title: "Upholstery restoration", text: "Surface repair and colour restoration for leather furniture.", href: "/leather-upholstery-repair-delhi" },
];

const repairs = [
  { title: "Quilted jacket", before: "/images/before_1.jpeg", after: "/images/after_1.png" },
  { title: "Jacket sleeves", before: "/images/before_2.jpeg", after: "/images/after_2.png" },
  { title: "Jacket details", before: "/images/before_3.jpeg", after: "/images/after_3.jpeg" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={business} />
      <section className="hero">
        <div className="container hero-layout">
          <Reveal className="hero-content" distance={10} duration={0.65}>
            <p className="eyebrow"><span className="location-dot" /> Karol Bagh, New Delhi</p>
            <h1>Leather repair<br className="hero-break" /> <em>in Delhi.</em></h1>
            <p className="hero-description">Leather jacket repair, leather bag repair, custom jackets and upholstery restoration at our Karol Bagh workshop in Delhi.</p>
            <div className="cta-row">
              <Link className="button hero-button" href="/booking-form">Request an assessment <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="#restoration-work">See our work <span aria-hidden="true">↓</span></Link>
            </div>
          </Reveal>
          <Reveal as="figure" className="hero-figure" distance={12} delay={0.12} duration={0.7}>
            <div className="hero-photo">
              <Image src={heroImage} alt={heroAlt} fill preload sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1392px) 52vw, 700px" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Services</p>
            <h2 className="section-title">What we work on</h2>
          </div>
          <Link className="text-link" href="/services">All services <span aria-hidden="true">↗</span></Link>
        </div>
        <Reveal className="service-index">
          {services.map((service) => (
            <Link className="service-link" key={service.href} href={service.href}>
              <span className="service-link-title">{service.title} <span aria-hidden="true">↗</span></span>
              <span className="service-link-description">{service.text}</span>
            </Link>
          ))}
        </Reveal>
      </section>

      <section className="container section local-service-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Leather repair across Delhi NCR</p>
            <h2 className="section-title">Visit the workshop or enquire from nearby</h2>
          </div>
        </div>
        <Reveal as="div" className="local-service-grid">
          <div>
            <h3>Karol Bagh workshop</h3>
            <p>Walk in for leather jacket, bag, custom jacket or upholstery restoration enquiries at our workshop in Reghar Pura, Karol Bagh, Central Delhi.</p>
            <Link className="text-link" href="/contact">Visit or get directions <span aria-hidden="true">↗</span></Link>
          </div>
          <div>
            <h3>Delhi NCR pickup and drop</h3>
            <p>Customers in Delhi and nearby NCR locations can ask about pickup and drop arrangements before visiting or sending an item. Availability is confirmed based on location and the service required.</p>
            <Link className="text-link" href="/booking-form">Ask about your item <span aria-hidden="true">↗</span></Link>
          </div>
        </Reveal>
      </section>

      <section id="restoration-work" className="section work-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Restoration work</p>
              <h2 className="section-title">Before &amp; after</h2>
            </div>
          </div>
          <div className="repair-grid">
            {repairs.map(({ title, before, after }) => (
              <Reveal as="article" className="repair" key={title}>
                <h3>{title}</h3>
                <div className="repair-pair">
                  {[{ src: before, label: "Before" }, { src: after, label: "After" }].map(({ src, label }) => (
                    <figure key={label}>
                      <div className="repair-photo">
                        <Image src={src} alt={`${title} ${label.toLowerCase()} restoration`} fill sizes="(max-width: 680px) 45vw, (max-width: 1020px) 23vw, 16vw" />
                      </div>
                      <figcaption>{label}</figcaption>
                    </figure>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Reveal as="section" className="container section studio-section">
        <p className="eyebrow">The workshop</p>
        <h2 className="section-title">Meet Manish Gupta</h2>
        <p>Manish studied Leather Technology and runs Alteration Master in Karol Bagh. He assesses each item in person or from photos and discusses what can be done before work begins.</p>
        <Link className="text-link" href="/about">About the workshop <span aria-hidden="true">↗</span></Link>
      </Reveal>

      <Reveal as="section" className="testimonials-section" distance={20}>
        <div className="container">
          <GoogleReviews />
        </div>
      </Reveal>
    </>
  );
}
