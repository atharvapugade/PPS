import { MapPin, Clock, ArrowUpRight, Phone, Mail, MessageCircle } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import AdmissionEnquiryForm from "@/components/admissions/AdmissionEnquiryForm";
import { schoolConfig } from "@/config/school";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact & Location",
  description:
    "Contact Prakash Public School in Ishwarpur (Urun-Islampur), Sangli, Maharashtra. View campus address, directions, and submit an enquiry.",
  path: "/contact",
});

export default function ContactPage() {
  const { phone, email, whatsappNumber, officeHours } = schoolConfig.contact;

  return (
    <>
      <PageHeader
        eyebrow="Contact & Location"
        title="Visit Prakash Public School."
        subtitle="We welcome parents and visitors to our campus in Urun-Islampur (Ishwarpur), Maharashtra."
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <section className="bg-brand-ivory py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-brand-border bg-white p-8">
              <h2 className="font-display text-2xl font-extrabold text-brand-charcoal">
                Campus Details
              </h2>

              <div className="mt-6 space-y-5 text-sm text-brand-slate">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                  <div>
                    <div className="font-semibold text-brand-charcoal">School Address</div>
                    <p className="mt-0.5">{schoolConfig.location.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                  <div>
                    <div className="font-semibold text-brand-charcoal">Office Timings</div>
                    <p className="mt-0.5">{officeHours}</p>
                  </div>
                </div>

                {phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                    <div>
                      <div className="font-semibold text-brand-charcoal">Phone</div>
                      <a href={`tel:${phone}`} className="mt-0.5 block hover:text-brand-crimson">
                        {phone}
                      </a>
                    </div>
                  </div>
                )}

                {email && (
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                    <div>
                      <div className="font-semibold text-brand-charcoal">Email</div>
                      <a href={`mailto:${email}`} className="mt-0.5 block hover:text-brand-crimson">
                        {email}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={schoolConfig.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-charcoal px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-brand-crimson"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {phone && (
                  <a
                    href={`tel:${phone}`}
                    className="inline-flex items-center gap-2 border border-brand-crimson px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-crimson hover:bg-brand-crimson-light"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Now</span>
                  </a>
                )}

                {whatsappNumber && (
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                )}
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
