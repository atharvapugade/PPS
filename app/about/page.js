import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { Reveal, ImageCurtain } from "@/components/animations/MotionPrimitives";
import { schoolConfig } from "@/config/school";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about Prakash Public School in Ishwarpur (Urun-Islampur), Maharashtra — our educational philosophy, vision, mission, and commitment to holistic student growth.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Our Institution"
        title="More Than a School. A Place to Discover Potential."
        subtitle="Discover the educational philosophy, values, and welcoming campus community of Prakash Public School in Urun-Islampur."
        breadcrumbs={[{ label: "About Us", href: "/about" }]}
      />

      {/* Split Editorial Intro */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <ImageCurtain className="relative h-[400px] lg:col-span-6 lg:h-[500px]">
            <Image
              src="/images/campus/school-building.jpg"
              alt="Prakash Public School Campus Building"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </ImageCurtain>
          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-crimson">
              Institutional Identity
            </p>
            <h2 className="font-display heading-sub mt-3 font-extrabold text-brand-charcoal">
              {schoolConfig.positioning.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brand-slate">
              {schoolConfig.positioning.supportingStatement}
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-slate">
              Situated in {schoolConfig.location.displayLocation}, our campus brings together structured academics, daily morning assemblies, physical wellness, and vibrant cultural traditions so every student feels encouraged to learn and lead.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/academics"
                className="inline-flex items-center gap-2 bg-brand-crimson px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-brand-crimson-dark"
              >
                <span>Explore Academics</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/admissions#enquiry-form"
                className="inline-flex items-center gap-2 border border-brand-border px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-charcoal hover:border-brand-crimson hover:text-brand-crimson"
              >
                <span>Admission Enquiry</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission Band */}
      <section id="vision-mission" className="border-y border-brand-border bg-brand-ivory py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-2">
          <Reveal className="border-l-4 border-brand-crimson pl-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-crimson">
              01 — Our Vision
            </p>
            <p className="font-display mt-3 text-xl font-bold leading-relaxed text-brand-charcoal">
              {schoolConfig.positioning.vision}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="border-l-4 border-brand-amber pl-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-amber">
              02 — Our Mission
            </p>
            <p className="font-display mt-3 text-xl font-bold leading-relaxed text-brand-charcoal">
              {schoolConfig.positioning.mission}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values & Parent Partnership */}
      <section id="values" className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-crimson">
              Culture &amp; Community
            </p>
            <h2 className="font-display heading-sub mt-3 font-extrabold text-brand-charcoal">
              Values, Discipline &amp; Parent Partnership
            </h2>
            <div className="mt-8 divide-y divide-brand-border border-y border-brand-border">
              <div className="py-5">
                <h3 className="font-display text-lg font-bold text-brand-charcoal">
                  Respect &amp; Daily Discipline
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-slate">
                  Morning assemblies, yoga practice, and commemorative ceremonies instil respect, punctuality, and civic pride.
                </p>
              </div>
              <div className="py-5">
                <h3 className="font-display text-lg font-bold text-brand-charcoal">
                  Collaborative Parent-School Partnership
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-slate">
                  We believe a child thrives when educators and parents work together with shared trust and open communication.
                </p>
              </div>
            </div>
          </Reveal>
          <ImageCurtain delay={0.12} className="relative h-80 lg:col-span-6 lg:h-[420px]">
            <Image
              src="/images/campus/school-band-assembly.jpg"
              alt="School band and students assembled in front of Prakash Public School"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </ImageCurtain>
        </div>
      </section>
    </>
  );
}
