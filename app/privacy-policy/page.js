import PageHeader from "@/components/ui/PageHeader";
import { schoolConfig } from "@/config/school";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${schoolConfig.name}, ${schoolConfig.location.displayLocation}.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle={`How ${schoolConfig.name} handles enquiry information submitted through our website.`}
        breadcrumbs={[{ label: "Privacy Policy", href: "/privacy-policy" }]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-brand-slate sm:px-6 lg:px-8">
          <p>
            {schoolConfig.name} respects the privacy of parents, students, and visitors using this website. Information submitted through the admission enquiry or contact forms (such as parent name, student name, contact number, email address, and class preference) is used solely to respond to your enquiry and assist with the school admission process.
          </p>
          <p>
            We do not sell or rent personal contact details to third parties. For questions or updates regarding submitted enquiry details, please contact the school office in {schoolConfig.location.displayLocation}.
          </p>
        </div>
      </section>
    </>
  );
}
