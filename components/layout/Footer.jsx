import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, ArrowUpRight } from "lucide-react";
import { schoolConfig } from "@/config/school";
import { navigationConfig } from "@/config/navigation";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-ink text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-14 overflow-hidden rounded-full border border-brand-amber-bright bg-white">
                <Image
                  src={schoolConfig.logo.src}
                  alt={schoolConfig.logo.alt}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="font-display text-xl font-extrabold tracking-tight text-white">
                  {schoolConfig.name}
                </div>
                <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-amber-bright">
                  Ishwarpur • Maharashtra
                </div>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              {schoolConfig.positioning.supportingStatement}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-amber-bright">
              Navigation
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/75">
              {navigationConfig.footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-amber-bright">
              Campus &amp; Office
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber-bright" />
                <span>{schoolConfig.location.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber-bright" />
                <span>{schoolConfig.contact.officeHours}</span>
              </li>
              <li>
                <a
                  href={schoolConfig.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-amber-bright hover:underline"
                >
                  <span>Directions on Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Admissions */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-amber-bright">
              Information
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/mandatory-disclosure" className="font-semibold text-brand-amber-bright hover:text-white">
                  CBSE Mandatory Disclosure
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-white">
                  Admissions Enquiry
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white">
                  Events &amp; Activities
                </Link>
              </li>
              {navigationConfig.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {schoolConfig.name}, {schoolConfig.location.displayLocation}.
          </p>
          <p>Crafted with purpose for students, parents, and educators.</p>
        </div>
      </div>
    </footer>
  );
}
