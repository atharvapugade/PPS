import { schoolConfig } from "@/config/school";

export default function sitemap() {
  const routes = [
    "",
    "/about",
    "/academics",
    "/admissions",
    "/facilities",
    "/beyond-academics",
    "/achievements",
    "/events",
    "/gallery",
    "/mandatory-disclosure",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return routes.map((route) => ({
    url: `${schoolConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
