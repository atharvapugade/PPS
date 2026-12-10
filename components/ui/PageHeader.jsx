import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getBreadcrumbJsonLd } from "@/lib/seo";

export default function PageHeader({ eyebrow, title, subtitle, breadcrumbs = [] }) {
  const fullBreadcrumbs = [{ label: "Home", href: "/" }, ...breadcrumbs];

  return (
    <section className="relative overflow-hidden bg-brand-ink pt-36 pb-24 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getBreadcrumbJsonLd(fullBreadcrumbs)),
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-brand-crimson/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-brand-crimson via-brand-amber-bright to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-white/60">
          {fullBreadcrumbs.map((crumb, idx) => (
            <span key={crumb.href} className="inline-flex items-center gap-2">
              {idx > 0 && <ChevronRight className="h-3 w-3 text-brand-amber-bright" />}
              {idx === fullBreadcrumbs.length - 1 ? (
                <span className="text-brand-amber-bright">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} className="transition-colors hover:text-white">
                  {crumb.label}
                </Link>
              )}
            </span>
          ))}
        </nav>

        {eyebrow && (
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.26em] text-brand-amber-bright">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display heading-editorial max-w-4xl font-extrabold text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
