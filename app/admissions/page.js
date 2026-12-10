import Link from "next/link";
import { ClipboardCheck, MapPin, Clock, Info } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import AdmissionEnquiryForm from "@/components/admissions/AdmissionEnquiryForm";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { schoolConfig } from "@/config/school";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Admissions",
  description:
    "Submit an online admission enquiry for Prakash Public School, Ishwarpur (Urun-Islampur), Maharashtra. View the admission process and general documentation guidance.",
  path: "/admissions",
});

const STEPS = [
  {
    step: "01",
    title: "Submit Admission Enquiry",
    description:
      "Complete the online enquiry form below or visit the school office in Urun-Islampur with your child's details.",
  },
  {
    step: "02",
    title: "Campus Visit & Interaction",
    description:
      "Our admissions team will guide parents on campus timings, class availability, and interaction schedule.",
  },
  {
    step: "03",
    title: "Document Verification & Confirmation",
    description:
      "Submit required student records and complete formal admission formalities at the school office.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Admissions"
        title="Your Child's Next Chapter Starts Here."
        subtitle="We welcome families from Ishwarpur and nearby towns to explore Prakash Public School and submit an admission enquiry."
        breadcrumbs={[{ label: "Admissions", href: "/admissions" }]}
      />

      <section id="process" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-crimson">
              Admission Process
            </p>
            <h2 className="font-display heading-sub mt-3 font-extrabold text-brand-charcoal">
              Simple, Parent-Friendly Steps
            </h2>
          </Reveal>

          <div className="mt-10 grid border-y border-brand-border md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="border-b border-brand-border p-8 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
              >
                <span className="font-display text-3xl font-extrabold text-brand-crimson">
                  {item.step}
                </span>
                <h3 className="font-display mt-3 text-xl font-bold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-slate">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enquiry-form" className="bg-brand-ivory py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5" id="documents">
            <div className="border border-brand-border bg-white p-7">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
                General Documents Checklist
              </div>
              <p className="mt-2 text-sm text-brand-slate">
                Typically requested during school admission confirmation (exact requirements are confirmed by the school office):
              </p>
              <ul className="mt-5 space-y-3 text-sm text-brand-charcoal">
                <li className="flex items-start gap-2.5">
                  <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                  <span>Student Birth Certificate</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                  <span>Transfer / Leaving Certificate (for applicable classes)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                  <span>Previous Academic Progress Report (if applicable)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                  <span>Passport-size Photographs &amp; Identity Proof</span>
                </li>
              </ul>
            </div>

            <div className="border border-brand-border bg-white p-7">
              <h3 className="font-display text-xl font-bold text-brand-charcoal">
                School Office Information
              </h3>
              <div className="mt-4 space-y-3 text-sm text-brand-slate">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                  <span>{schoolConfig.location.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                  <span>{schoolConfig.contact.officeHours}</span>
                </div>
                <div className="flex items-start gap-3 pt-1 text-xs text-brand-slate">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" />
                  <span>
                    Need directions?{" "}
                    <Link href="/contact" className="font-semibold text-brand-crimson hover:underline">
                      Visit our Contact &amp; Location page
                    </Link>
                    .
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AdmissionEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
