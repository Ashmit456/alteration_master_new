import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site";

const routes = [
  "/",
  "/services",
  "/leather-jacket-repair-delhi",
  "/leather-bag-repair-delhi",
  "/leather-restoration-delhi",
  "/leather-upholstery-repair-delhi",
  "/custom-leather-jackets-delhi",
  "/about",
  "/resources",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: `${siteOrigin}${path}` }));
}
