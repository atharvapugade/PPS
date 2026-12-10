import { schoolConfig } from "@/config/school";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${schoolConfig.siteUrl}/sitemap.xml`,
  };
}
