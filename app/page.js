import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import HeroSection from "@/components/hero/HeroSection";
import AcademicTimeline from "@/components/sections/AcademicTimeline";
import AchievementsShowcase from "@/components/sections/AchievementsShowcase";
import FaqAccordion from "@/components/sections/FaqAccordion";
import AdmissionEnquiryForm from "@/components/admissions/AdmissionEnquiryForm";
import {
  Reveal,
  ImageCurtain,
  ParallaxBand,
} from "@/components/animations/MotionPrimitives";
import { schoolConfig } from "@/config/school";
import { academicsConfig } from "@/config/academics";
import { facilitiesConfig } from "@/config/facilities";
import { eventsConfig } from "@/config/events";
import { buildMetadata, getFaqJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: schoolConfig.name,
  description:
    "Prakash Public School in Ishwarpur (Urun-Islampur), Maharashtra — an inspiring environment where knowledge, curiosity, values, and creativity shape every learner.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFaqJsonLd(schoolConfig.faqs)),
        }}
      />

      {/* HERO — Full-Screen Autoplaying School Video */}
      <HeroSection />

      {/* SECTION 01 — BRAND INTRODUCTION (Oversized Editorial + Overlapping Photos) */}
      <section id="brand-intro" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-crimson">
                01 — Brand Philosophy
              </p>
              <h2 className="font-display heading-editorial mt-4 font-extrabold text-brand-charcoal">
                Education That Inspires.{" "}
                <span className="text-brand-crimson">Experiences</span> That Shape.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-slate sm:text-lg">
                {schoolConfig.positioning.supportingStatement}
              </p>
              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-brand-border pt-8">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-crimson">
                    Vision
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                    {schoolConfig.positioning.vision}
                  </p>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-amber">
                    Mission
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                    {schoolConfig.positioning.mission}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Asymmetric Overlapping Photo Composition */}
            <div className="relative lg:col-span-6">
              <ImageCurtain className="relative h-[420px] w-full sm:h-[520px]">
                <Image
                  src="/images/campus/morning-assembly.jpg"
                  alt="Students at morning assembly in Prakash Public School courtyard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageCurtain>
              <Reveal
                delay={0.2}
                className="relative -mt-20 ml-auto w-3/4 border-8 border-white bg-white shadow-editorial sm:w-3/5"
              >
                <div className="relative h-48 w-full sm:h-56">
                  <Image
                    src="/images/activities/yoga-session.jpg"
                    alt="Outdoor yoga and mindfulness at Prakash Public School"
                    fill
                    sizes="(max-width: 1024px) 75vw, 30vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — ABOUT THE SCHOOL (Full-Bleed 50/50 Split) */}
      <section className="grid bg-brand-ink text-white lg:grid-cols-12">
        <div className="relative min-h-[420px] lg:col-span-6 lg:min-h-[620px]">
          <Image
            src="/images/campus/school-building.jpg"
            alt="Prakash Public School Campus Building in Ishwarpur"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <Reveal className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:col-span-6 lg:px-20 lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-amber-bright">
            02 — About The School
          </p>
          <h2 className="font-display heading-editorial mt-4 font-extrabold text-white">
            More Than a School. A Place to Discover Potential.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75">
            Located in {schoolConfig.location.displayLocation}, Prakash Public School unites structured academics, daily discipline, and a welcoming campus community where every learner is known and encouraged.
          </p>
          <div className="mt-10">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2.5 border border-brand-amber-bright px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-brand-amber-bright transition-all hover:bg-brand-amber-bright hover:text-brand-ink"
            >
              <span>Explore Our Story</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* SECTION 03 — ACADEMIC JOURNEY (Interactive Horizontal Timeline) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-crimson">
                03 — Academic Journey
              </p>
              <h2 className="font-display heading-editorial mt-3 font-extrabold text-brand-charcoal">
                Every Stage. A Stronger Foundation.
              </h2>
            </div>
            <Link
              href="/academics"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson hover:underline"
            >
              <span>View Academics</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <AcademicTimeline stages={academicsConfig.stages} />
        </div>
      </section>

      {/* SECTION 04 — LEARNING EXPERIENCE (Full-Width Parallax + Architectural Overlay) */}
      <section className="relative min-h-[600px] overflow-hidden bg-brand-ink text-white">
        <ParallaxBand className="absolute inset-0 h-full w-full">
          <Image
            src="/images/campus/campus-ground-aerial.jpg"
            alt="Prakash Public School aerial campus view"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/90 via-brand-ink/70 to-brand-ink/40" />
        </ParallaxBand>

        <div className="relative z-10 mx-auto flex min-h-[600px] max-w-[1400px] flex-col justify-between px-5 py-20 sm:px-8 lg:py-28">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-amber-bright">
              04 — Learning Experience
            </p>
            <h2 className="font-display heading-editorial mt-4 font-extrabold text-white">
              Curiosity Is Where Great Learning Begins.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-8 border-t border-white/20 pt-10 md:grid-cols-3">
            {academicsConfig.methodology.slice(0, 3).map((m, idx) => (
              <Reveal key={m.title} delay={idx * 0.1}>
                <div className="text-xs font-bold uppercase tracking-[0.22em] text-brand-amber-bright">
                  0{idx + 1}
                </div>
                <h3 className="font-display mt-2 text-xl font-bold text-white">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {m.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — BEYOND CLASSROOMS (Asymmetric Editorial Photo Grid) */}
      <section className="bg-brand-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-crimson">
                05 — Beyond Classrooms
              </p>
              <h2 className="font-display heading-editorial mt-3 font-extrabold text-brand-charcoal">
                Discover. Participate. Express. Excel.
              </h2>
            </div>
            <Link
              href="/beyond-academics"
              className="inline-flex items-center gap-2 bg-brand-charcoal px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-brand-crimson"
            >
              <span>Explore Activities</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-12">
            <ImageCurtain className="group relative h-80 md:col-span-7 md:h-[500px]">
              <Image
                src="/images/events/independence-day-celebration.jpg"
                alt="Patriotic and cultural stage celebration at Prakash Public School"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-amber-bright">
                  Cultural &amp; Stage Expression
                </span>
                <h3 className="font-display mt-1 text-2xl font-bold">
                  National Celebrations &amp; Performances
                </h3>
              </div>
            </ImageCurtain>

            <div className="grid gap-4 md:col-span-5">
              <ImageCurtain delay={0.1} className="group relative h-60 md:h-[242px]">
                <Image
                  src="/images/events/traditional-day-students.jpg"
                  alt="Traditional Day students at Prakash Public School"
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 text-white">
                  <h3 className="font-display text-lg font-bold">Traditional Day &amp; Heritage</h3>
                </div>
              </ImageCurtain>

              <div className="grid grid-cols-2 gap-4">
                <ImageCurtain delay={0.18} className="group relative h-52 md:h-[242px]">
                  <Image
                    src="/images/events/onam-pookalam.jpg"
                    alt="Onam Pookalam floral art"
                    fill
                    sizes="(max-width: 768px) 50vw, 21vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 text-white">
                    <h3 className="font-display text-sm font-bold">Festival Art</h3>
                  </div>
                </ImageCurtain>

                <ImageCurtain delay={0.24} className="group relative h-52 md:h-[242px]">
                  <Image
                    src="/images/events/independence-day-flag-hoisting.jpg"
                    alt="78th Independence Day flag hoisting at Prakash Public School"
                    fill
                    sizes="(max-width: 768px) 50vw, 21vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 text-white">
                    <h3 className="font-display text-sm font-bold">Flag Hoisting</h3>
                  </div>
                </ImageCurtain>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — CAMPUS EXPERIENCE (Architectural Index + Large Visuals) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-crimson">
                06 — Campus Experience
              </p>
              <h2 className="font-display heading-editorial mt-3 font-extrabold text-brand-charcoal">
                A Space Where Possibilities Take Shape.
              </h2>
              <div className="mt-10 divide-y divide-brand-border border-y border-brand-border">
                {facilitiesConfig.facilities.map((fac, idx) => (
                  <Link
                    key={fac.id}
                    href="/facilities"
                    className="group flex items-center justify-between py-4 transition-colors hover:text-brand-crimson"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-bold text-brand-crimson">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-lg font-bold">
                        {fac.title}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-brand-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-crimson" />
                  </Link>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <ImageCurtain className="relative h-80 sm:col-span-2 sm:h-96">
                <Image
                  src="/images/campus/school-building.jpg"
                  alt="Prakash Public School modern academic building"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </ImageCurtain>
              <ImageCurtain delay={0.1} className="relative h-60">
                <Image
                  src="/images/campus/morning-assembly.jpg"
                  alt="Central assembly courtyard"
                  fill
                  sizes="(max-width: 1024px) 50vw, 29vw"
                  className="object-cover"
                />
              </ImageCurtain>
              <ImageCurtain delay={0.18} className="relative h-60">
                <Image
                  src="/images/campus/campus-ground-aerial.jpg"
                  alt="Campus ground and school buses"
                  fill
                  sizes="(max-width: 1024px) 50vw, 29vw"
                  className="object-cover"
                />
              </ImageCurtain>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — ACHIEVEMENTS */}
      <section className="border-t border-brand-border bg-brand-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-crimson">
                07 — Achievements
              </p>
              <h2 className="font-display heading-editorial mt-3 font-extrabold text-brand-charcoal">
                Every Achievement Begins with an Opportunity.
              </h2>
            </div>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson hover:underline"
            >
              <span>All Achievements</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-14">
            <AchievementsShowcase items={eventsConfig.achievements.slice(0, 3)} />
          </div>
        </div>
      </section>

      {/* SECTION 08 — SCHOOL LIFE (Editorial Filmstrip) */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-crimson">
                08 — School Life
              </p>
              <h2 className="font-display heading-editorial mt-3 font-extrabold text-brand-charcoal">
                Memories Made. Moments Celebrated.
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson hover:underline"
            >
              <span>Open Full Gallery</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {eventsConfig.events.slice(0, 4).map((ev, idx) => (
              <Link
                key={ev.id}
                href="/events"
                className="group relative h-80 overflow-hidden bg-brand-ink"
              >
                <Image
                  src={ev.image}
                  alt={ev.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-amber-bright">
                    0{idx + 1} • {ev.category}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-bold leading-snug">
                    {ev.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — ADMISSIONS & PARENTS FAQ */}
      <section className="border-t border-brand-border bg-brand-ivory py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] items-start gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-crimson">
                09 — Admissions
              </p>
              <h2 className="font-display heading-editorial mt-3 font-extrabold text-brand-charcoal">
                Your Child&apos;s Next Chapter Starts Here.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-slate">
                Submit an admission enquiry online or visit our campus in {schoolConfig.location.displayLocation}.
              </p>
              <div className="mt-6 flex items-start gap-3 text-sm text-brand-charcoal">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                <span>{schoolConfig.location.address}</span>
              </div>
            </Reveal>

            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-charcoal">
                Parent FAQs
              </p>
              <FaqAccordion faqs={schoolConfig.faqs} />
            </div>
          </div>

          <div className="lg:col-span-7">
            <AdmissionEnquiryForm />
          </div>
        </div>
      </section>

      {/* SECTION 10 — FINAL FULL-WIDTH CLOSING CTA */}
      <section className="relative overflow-hidden bg-brand-crimson py-24 text-white lg:py-32">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/campus/morning-assembly.jpg"
            alt="Prakash Public School students"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-brand-amber-bright">
              10 — Prakash Public School, Ishwarpur
            </p>
            <h2 className="font-display heading-editorial mt-4 font-extrabold text-white">
              Let&apos;s Build a Brighter Tomorrow, Together.
            </h2>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/admissions#enquiry-form"
                className="inline-flex items-center gap-2.5 bg-white px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson transition-colors hover:bg-brand-amber-bright hover:text-brand-ink"
              >
                <span>Enquire for Admission</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 border border-white/50 px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-brand-crimson"
              >
                <span>Contact the School</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
