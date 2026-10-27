import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-url";
import { siteMode } from "@/lib/visibility";

export default function robots(): MetadataRoute.Robots {
  if (siteMode() !== "production") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: absoluteUrl("/sitemap.xml") };
}
