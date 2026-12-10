import "./globals.css";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import { MotionProvider } from "@/components/animations/MotionPrimitives";
import { schoolConfig } from "@/config/school";
import { getSchoolJsonLd, getWebSiteJsonLd } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(schoolConfig.siteUrl),
  title: `${schoolConfig.name} | ${schoolConfig.location.city}, Maharashtra`,
  description: schoolConfig.positioning.supportingStatement,
  keywords: [
    "Prakash Public School Ishwarpur",
    "Prakash Public School Islampur",
    "School in Ishwarpur Maharashtra",
    "School in Islampur Sangli",
    "Admissions Prakash Public School",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Manrope:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-white text-brand-charcoal antialiased selection:bg-brand-crimson selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getSchoolJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getWebSiteJsonLd()) }}
        />
        <MotionProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
