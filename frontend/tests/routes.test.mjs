import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

test("primary routes are served with crawlable content and sitemap", async (t) => {
  const port = 3101;
  const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
    cwd: new URL("..", import.meta.url),
    stdio: "ignore",
  });
  t.after(() => child.kill("SIGTERM"));
  const origin = `http://127.0.0.1:${port}`;
  let ready = false;
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      ready = (await fetch(origin)).ok;
      if (ready) break;
    } catch {
      if (child.exitCode !== null) break;
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  assert.ok(ready, "Next.js server did not become ready");

  for (const route of ["/", "/services", "/about", "/resources", "/contact"]) {
    assert.equal((await fetch(origin + route)).status, 200, route);
  }

  const repairs = [
    ["/leather-jacket-repair-delhi", "Leather Jacket Repair in Delhi"],
    ["/leather-bag-repair-delhi", "Leather Bag Repair in Delhi"],
    ["/leather-restoration-delhi", "Leather Restoration in Delhi"],
    ["/leather-upholstery-repair-delhi", "Leather Upholstery Repair in Delhi"],
    ["/custom-leather-jackets-delhi", "Custom Leather Jackets in Delhi"],
  ];
  const canonicalOrigin = "https://www.alterationmaster.in";
  const home = await (await fetch(origin)).text();
  const contact = await (await fetch(origin + "/contact")).text();
  const services = await (await fetch(origin + "/services")).text();
  const bookingPage = await (await fetch(origin + "/booking-form")).text();
  const mainContent = (html) => html.match(/<main id="main-content">([\s\S]*?)<\/main>/)?.[1] ?? "";
  assert.match(mainContent(home), /<h1>Leather repair/);
  assert.ok(home.includes('class="testimonials-section"'), "testimonials have a dedicated homepage section");
  assert.ok(home.includes("Leather repair across Delhi NCR"), "homepage explains Delhi NCR service coverage");
  assert.ok(home.includes("Delhi NCR pickup and drop"), "homepage explains pickup and drop enquiries");
  assert.ok(home.includes('<meta property="og:image" content="https://www.alterationmaster.in/images/leather-jacket-and-bag-hero.webp"'), "homepage social image");
  assert.ok(home.includes('<meta name="twitter:card" content="summary_large_image"'), "large social card metadata");
  const jsonLd = home.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(jsonLd, "homepage structured data");
  const graph = JSON.parse(jsonLd[1])["@graph"];
  const localBusiness = graph.find((entry) => entry["@type"] === "LocalBusiness");
  assert.ok(localBusiness, "local business structured data");
  assert.equal(localBusiness.areaServed.name, "Delhi");
  for (const [path] of repairs) {
    assert.ok(localBusiness.hasOfferCatalog.itemListElement.some((offer) => offer.itemOffered.url === canonicalOrigin + path), `business service listing ${path}`);
  }
  for (const phone of ["+917827861761", "+919873535173"]) {
    assert.ok(contact.includes(`tel:${phone}`), `contact call link ${phone}`);
  }
  assert.ok(contact.includes("https://wa.me/919873535173"), "contact WhatsApp link");
  assert.ok(contact.includes("shivam shrivastava"), "hosted customer review author");
  assert.ok(contact.includes("Its the best leather store for customized leather prodcut restoration."), "hosted customer review text");
  assert.ok(contact.includes("Arnav Jain"), "second hosted customer review author");
  assert.ok(contact.includes("Amazing quality of leather at a great price point"), "second hosted customer review text");
  assert.ok(contact.includes("https://share.google/edXxJgCEp2hFijzNT"), "Google profile link is configured without env");
  assert.ok(home.includes("+917827861761") && home.includes("+919873535173"), "business structured data phone numbers");
  assert.ok(bookingPage.includes("Continue to WhatsApp"), "booking form continues to WhatsApp");
  assert.ok(bookingPage.includes("You can attach photos in the chat."), "booking form explains photo sharing in WhatsApp");
  assert.ok(!bookingPage.includes('name="email"'), "booking form no longer asks for email");
  assert.ok(!bookingPage.includes("grecaptcha"), "booking form no longer requires reCAPTCHA");
  const sitemap = await fetch(origin + "/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type"), /xml/);
  const xml = await sitemap.text();
  assert.match(xml, /<urlset\b/);
  assert.ok(!xml.includes("/booking-form"));
  const robots = await fetch(origin + "/robots.txt");
  assert.equal(robots.status, 200);
  const rules = await robots.text();
  assert.ok(rules.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
  assert.ok(!rules.includes("Disallow: /booking-form"));
  const booking = await fetch(origin + "/booking-form");
  assert.equal(booking.status, 200);
  assert.match(await booking.text(), /<meta name="robots" content="noindex/);

  for (const [path, title] of repairs) {
    const canonical = canonicalOrigin + path;
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes(`<title>${title} | Alteration Master</title>`), path);
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}"`), path);
    assert.ok(mainContent(html).includes(`>${title}</h1>`), path);
    assert.ok(services.includes(`href="${path}"`), path);
    assert.ok(xml.includes(`<loc>${canonical}</loc>`), path);
  }
  for (const [path] of repairs.slice(0, 2)) {
    assert.ok(home.includes(`href="${path}"`), path);
  }
});
