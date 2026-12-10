import PageHeader from "@/components/ui/PageHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { eventsConfig } from "@/config/events";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Photo Gallery",
  description:
    "Browse authentic photographs of Prakash Public School's campus, morning assemblies, yoga sessions, cultural celebrations, and student achievements.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Photo Gallery"
        title="Life at Prakash Public School."
        subtitle="Filter by campus, students, academics, sports, and cultural celebrations. Click any photograph for a full-screen view."
        breadcrumbs={[{ label: "Gallery", href: "/gallery" }]}
      />

      <section className="bg-brand-ivory py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid items={eventsConfig.galleryItems} />
        </div>
      </section>
    </>
  );
}
