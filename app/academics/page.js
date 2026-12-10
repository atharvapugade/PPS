import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import AcademicTimeline from "@/components/sections/AcademicTimeline";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { academicsConfig } from "@/config/academics";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Academics",
  description:
    "Explore the academic philosophy, learning stages, and teaching methodology at Prakash Public School, Ishwarpur.",
  path: "/academics",
});

export default function AcademicsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title={academicsConfig.heading}
        subtitle="A structured, supportive academic environment designed to build strong conceptual foundations, curiosity, and lifelong confidence."
        breadcrumbs={[{ label: "Academics", href: "/academics" }]}
      />

      <section id="stages" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex items-start gap-3 border-l-4 border-brand-amber bg-brand-amber-light p-5 text-sm text-brand-charcoal">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-amber" />
            <p>{academicsConfig.boardNote}</p>
          </div>

          <AcademicTimeline stages={academicsConfig.stages} />
        </div>
      </section>

      <section id="methodology" className="border-t border-brand-border bg-brand-ivory py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-crimson">
              Teaching Methodology &amp; Assessment
            </p>
            <h2 className="font-display heading-sub mt-3 font-extrabold text-brand-charcoal">
              How We Nurture Understanding
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 border-t border-brand-border pt-10 sm:grid-cols-2">
            {academicsConfig.methodology.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08} className="border-b border-brand-border pb-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
                  0{idx + 1}
                </span>
                <h3 className="font-display mt-2 text-xl font-bold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-slate">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/admissions#enquiry-form"
              className="inline-flex items-center gap-2 bg-brand-crimson px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-glow hover:bg-brand-crimson-dark"
            >
              <span>Enquire About Admissions</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
