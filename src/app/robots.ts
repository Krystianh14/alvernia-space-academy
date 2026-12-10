import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Allow fetching so crawlers can see the page's noindex directive.
  return { rules: { userAgent: "*", allow: "/" } };
}
