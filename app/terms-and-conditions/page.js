import PageHeader from "@/components/ui/PageHeader";
import { schoolConfig } from "@/config/school";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions for using the ${schoolConfig.name} website.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle={`General terms governing the use of the ${schoolConfig.name} public website.`}
        breadcrumbs={[{ label: "Terms & Conditions", href: "/terms-and-conditions" }]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-brand-slate sm:px-6 lg:px-8">
          <p>
            This website provides general institutional information about {schoolConfig.name}, {schoolConfig.location.displayLocation}. Submitting an online admission enquiry does not constitute automatic admission; formal admission is subject to school office verification, document submission, and seat availability.
          </p>
          <p>
            All school photographs, logos, and institutional content displayed on this site belong to {schoolConfig.name} and may not be reproduced without prior permission.
          </p>
        </div>
      </section>
    </>
  );
}
