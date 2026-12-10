import { schoolConfig } from "@/config/school";

export function buildMetadata({ title, description, path = "/", image = "/images/campus/school-building.jpg" }) {
  const fullTitle =
    path === "/"
      ? `${schoolConfig.name} | ${schoolConfig.location.city}, Maharashtra`
      : `${title} | ${schoolConfig.name}`;
  const canonical = `${schoolConfig.siteUrl}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: schoolConfig.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${schoolConfig.name} - ${title || "Campus"}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function getSchoolJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["School", "EducationalOrganization"],
    name: schoolConfig.name,
    url: schoolConfig.siteUrl,
    logo: `${schoolConfig.siteUrl}${schoolConfig.logo.src}`,
    image: `${schoolConfig.siteUrl}/images/campus/school-building.jpg`,
    description: schoolConfig.positioning.supportingStatement,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Urun-Islampur (Ishwarpur)",
      addressLocality: "Ishwarpur",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Place",
      name: "Ishwarpur (Urun-Islampur), Sangli, Maharashtra, India",
    },
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: schoolConfig.name,
    url: schoolConfig.siteUrl,
  };
}

export function getBreadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: `${schoolConfig.siteUrl}${item.href}`,
    })),
  };
}

export function getFaqJsonLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
