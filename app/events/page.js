import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { StaggerGroup, StaggerItem } from "@/components/animations/MotionPrimitives";
import { eventsConfig } from "@/config/events";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Events & Activities",
  description:
    "Explore school events, morning assemblies, yoga sessions, Traditional Day, Onam Pookalam, and cultural celebrations at Prakash Public School, Ishwarpur.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="School Events & Activities"
        title="Memories Made. Moments Celebrated."
        subtitle="Glimpses of campus assemblies, wellness routines, cultural celebrations, and commemorative gatherings."
        breadcrumbs={[{ label: "Events", href: "/events" }]}
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <StaggerGroup className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {eventsConfig.events.map((ev, idx) => (
              <StaggerItem key={ev.id}>
                <article className="group flex h-full flex-col border-b border-brand-border pb-7">
                  <div className="relative h-64 w-full overflow-hidden bg-brand-ivory">
                    <Image
                      src={ev.image}
                      alt={ev.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5 flex flex-1 flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-crimson">
                      0{idx + 1} • {ev.category}
                    </span>
                    <h2 className="font-display mt-2 text-xl font-extrabold text-brand-charcoal">
                      {ev.title}
                    </h2>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-brand-slate">
                      {ev.description}
                    </p>
                    <Link
                      href="/gallery"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-charcoal hover:text-brand-crimson"
                    >
                      <span>View Gallery</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
