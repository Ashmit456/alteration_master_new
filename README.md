# Alteration Master

Production Next.js website for Alteration Master.

## Architecture

- `frontend/`: Next.js 16 App Router, React 19 and TypeScript.
- Booking enquiries are composed in the browser and opened in WhatsApp at +91 9873535173. Customers review and send the prefilled message in WhatsApp; photos can be attached there.
- There is no backend service.
- Public routes include `/`, `/services`, `/about`, `/booking-form`, `/resources`, `/contact`, and dedicated jacket, bag, restoration, upholstery and custom-jacket service pages.

## Local development

```powershell
cd frontend
npm install
npm run dev
```

The frontend requires no environment variables or API keys.

## SEO and Google Maps

Service pages have distinct titles, descriptions, canonicals, breadcrumbs and service structured data, and link back to related services. The homepage includes LocalBusiness and WebSite structured data describing the verified Delhi address, service area, contact numbers and available services. Social share images and metadata are configured for key pages. The booking form uses a crawlable `noindex` directive and is omitted from the sitemap.

The Google Business Profile link and directions address are configured directly in the frontend. The contact page shows the workshop address and opens Google Maps for directions; no Maps API key or guessed coordinates are used.

The homepage and contact page show the two customer testimonials currently displayed on the hosted website and link to the Google Business Profile. No aggregate rating or review structured data is emitted.

## Vercel deployment

1. Set the Vercel project Root Directory to `frontend` and select the Next.js framework preset.
2. Deploy to Vercel. Verify that the repair URLs return their own HTML titles and that `/sitemap.xml` returns XML on the production domain.
3. Confirm `https://www.alterationmaster.in` is the primary domain and redirect `alterationmaster.in` to it.

## Google Search Console

1. Add and verify `https://www.alterationmaster.in/`.
2. Submit `https://www.alterationmaster.in/sitemap.xml`.
3. Inspect key routes and request indexing after DNS/TLS verification.

## Validation

- Run `npm run build` in `frontend` to build the website.
- Run `npm test` in `frontend` to smoke-test routes, sitemap, robots and booking/contact pages.
