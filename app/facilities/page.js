import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { Reveal, ImageCurtain } from "@/components/animations/MotionPrimitives";
import { facilitiesConfig } from "@/config/facilities";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Facilities & Infrastructure",
  description:
    "Explore the campus building, central assembly courtyard, open campus ground, school transport, and yoga & wellness spaces at Prakash Public School, Ishwarpur.",
  path: "/facilities",
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Campus & Infrastructure"
        title="A Space Where Possibilities Take Shape."
        subtitle={facilitiesConfig.subtitle}
        breadcrumbs={[{ label: "Facilities", href: "/facilities" }]}
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl divide-y divide-brand-border px-5 sm:px-8">
          {facilitiesConfig.facilities.map((fac, idx) => (
            <div key={fac.id} className="grid items-center gap-10 py-14 first:pt-0 lg:grid-cols-12">
              <ImageCurtain className={`relative h-80 lg:col-span-6 lg:h-[400px] ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image
                  src={fac.image}
                  alt={fac.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageCurtain>
              <Reveal delay={0.1} className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-crimson">
                  0{idx + 1} • {fac.tag}
                </span>
                <h2 className="font-display heading-sub mt-3 font-extrabold text-brand-charcoal">
                  {fac.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-brand-slate">
                  {fac.description}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {fac.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2.5 text-sm font-medium text-brand-charcoal">
                      <Check className="h-4 w-4 shrink-0 text-brand-crimson" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}

          <div className="pt-12">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 bg-brand-crimson px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-glow hover:bg-brand-crimson-dark"
            >
              <span>Explore Campus Gallery</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
