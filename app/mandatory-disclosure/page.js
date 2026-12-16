import { FileText, ExternalLink, Clock, Info } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { disclosureConfig } from "@/config/disclosure";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Mandatory Public Disclosure (CBSE Appendix IX)",
  description:
    "CBSE Mandatory Public Disclosure (Appendix IX) for Prakash Public School, Ishwarpur (Urun-Islampur), Maharashtra — General Information, Documents, Academics & Results, Staff, and Infrastructure.",
  path: "/mandatory-disclosure",
});

function ValueCell({ value, isLink = false }) {
  if (!value) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-slate/80">
        <Clock className="h-3.5 w-3.5 text-brand-amber" />
        <span>To be updated by school</span>
      </span>
    );
  }
  if (isLink) {
    return (
      <a
        href={value}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-semibold text-brand-crimson hover:underline"
      >
        <span>View Video</span>
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    );
  }
  return <span className="font-medium text-brand-charcoal">{value}</span>;
}

function DocumentCell({ docUrl, label = "View PDF" }) {
  if (!docUrl) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-slate/80">
        <Clock className="h-3.5 w-3.5 text-brand-amber" />
        <span>PDF Pending Upload</span>
      </span>
    );
  }
  return (
    <a
      href={docUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 bg-brand-crimson px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-crimson-dark"
    >
      <FileText className="h-3.5 w-3.5" />
      <span>{label}</span>
    </a>
  );
}

export default function MandatoryDisclosurePage() {
  const sections = [
    { id: "section-a", label: "A. General Information" },
    { id: "section-b", label: "B. Documents (PDFs)" },
    { id: "section-c", label: "C. Results & Academics" },
    { id: "section-d", label: "D. Staff (Teaching)" },
    { id: "section-e", label: "E. Infrastructure" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="CBSE Appendix IX"
        title="Mandatory Public Disclosure"
        subtitle="Official CBSE Appendix IX disclosure structure for Prakash Public School, Ishwarpur (Urun-Islampur), Maharashtra."
        breadcrumbs={[{ label: "Mandatory Disclosure", href: "/mandatory-disclosure" }]}
      />

      {/* Quick Section Jump Bar */}
      <div className="border-b border-brand-border bg-brand-ivory">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-5 py-4 sm:px-8">
          {sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="border border-brand-border bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-charcoal transition-colors hover:border-brand-crimson hover:text-brand-crimson"
            >
              {sec.label}
            </a>
          ))}
        </div>
      </div>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8">
          {/* A. GENERAL INFORMATION */}
          <div id="section-a" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-extrabold text-brand-charcoal">
              A. General Information
            </h2>
            <div className="mt-5 overflow-x-auto border border-brand-border">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-brand-charcoal text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="w-20 px-5 py-3.5">Sl. No.</th>
                    <th className="px-5 py-3.5">Information</th>
                    <th className="px-5 py-3.5">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {disclosureConfig.sectionA.map((row) => (
                    <tr key={row.sl} className="hover:bg-brand-ivory/60">
                      <td className="px-5 py-3.5 font-bold text-brand-crimson">{row.sl}</td>
                      <td className="px-5 py-3.5 font-semibold text-brand-charcoal">{row.label}</td>
                      <td className="px-5 py-3.5">
                        <ValueCell value={row.value} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* B. DOCUMENTS AND INFORMATION */}
          <div id="section-b" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-extrabold text-brand-charcoal">
              B. Documents and Information (PDFs)
            </h2>
            <div className="mt-4 flex items-start gap-2.5 border-l-4 border-brand-amber bg-brand-amber-light p-4 text-xs font-medium text-brand-charcoal sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" />
              <span>{disclosureConfig.attestationNote}</span>
            </div>
            <div className="mt-5 overflow-x-auto border border-brand-border">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-brand-charcoal text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="w-20 px-5 py-3.5">Sl. No.</th>
                    <th className="px-5 py-3.5">Documents / Information</th>
                    <th className="w-48 px-5 py-3.5">Document Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {disclosureConfig.sectionB.map((row) => (
                    <tr key={row.sl} className="hover:bg-brand-ivory/60">
                      <td className="px-5 py-3.5 font-bold text-brand-crimson">{row.sl}</td>
                      <td className="px-5 py-3.5 font-medium text-brand-charcoal">{row.label}</td>
                      <td className="px-5 py-3.5">
                        <DocumentCell docUrl={row.docUrl} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* C. RESULT AND ACADEMICS */}
          <div id="section-c" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-extrabold text-brand-charcoal">
              C. Result and Academics
            </h2>
            <div className="mt-5 overflow-x-auto border border-brand-border">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-brand-charcoal text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="w-20 px-5 py-3.5">Sl. No.</th>
                    <th className="px-5 py-3.5">Documents / Information</th>
                    <th className="w-48 px-5 py-3.5">Document Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {disclosureConfig.sectionCDocuments.map((row) => (
                    <tr key={row.sl} className="hover:bg-brand-ivory/60">
                      <td className="px-5 py-3.5 font-bold text-brand-crimson">{row.sl}</td>
                      <td className="px-5 py-3.5 font-medium text-brand-charcoal">{row.label}</td>
                      <td className="px-5 py-3.5">
                        <DocumentCell docUrl={row.docUrl} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Board Exam Results Tables (Class X & Class XII) */}
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              {[
                { title: "Result Class: X", rows: disclosureConfig.boardResults.classX },
                { title: "Result Class: XII", rows: disclosureConfig.boardResults.classXII },
              ].map((board) => (
                <div key={board.title} className="overflow-x-auto border border-brand-border">
                  <div className="border-b border-brand-border bg-brand-ivory px-5 py-3 font-display text-base font-bold text-brand-charcoal">
                    {board.title}
                  </div>
                  <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-sm">
                    <thead className="border-b border-brand-border bg-white text-brand-slate">
                      <tr>
                        <th className="px-4 py-2.5">S. No.</th>
                        <th className="px-4 py-2.5">Year</th>
                        <th className="px-4 py-2.5">Registered</th>
                        <th className="px-4 py-2.5">Passed</th>
                        <th className="px-4 py-2.5">Pass %</th>
                        <th className="px-4 py-2.5">Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {board.rows.length > 0 ? (
                        board.rows.map((r, idx) => (
                          <tr key={r.year} className="border-b border-brand-border last:border-none">
                            <td className="px-4 py-2.5 font-bold text-brand-crimson">{idx + 1}</td>
                            <td className="px-4 py-2.5 font-semibold">{r.year}</td>
                            <td className="px-4 py-2.5">{r.registered}</td>
                            <td className="px-4 py-2.5">{r.passed}</td>
                            <td className="px-4 py-2.5 font-bold text-brand-crimson">{r.percentage}</td>
                            <td className="px-4 py-2.5 text-brand-slate">{r.remarks || "—"}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="px-4 py-5 text-center text-xs text-brand-slate">
                            Board examination result records to be published by the school.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>

          {/* D. STAFF (TEACHING) */}
          <div id="section-d" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-extrabold text-brand-charcoal">
              D. Staff (Teaching)
            </h2>
            <div className="mt-5 overflow-x-auto border border-brand-border">
              <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                <thead className="bg-brand-charcoal text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="w-20 px-5 py-3.5">Sl. No.</th>
                    <th className="px-5 py-3.5">Information</th>
                    <th className="px-5 py-3.5">Number / Strength</th>
                    <th className="px-5 py-3.5">Name and Qualifications</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {disclosureConfig.sectionD.map((row) => (
                    <tr key={row.sl} className="hover:bg-brand-ivory/60">
                      <td className="px-5 py-3.5 font-bold text-brand-crimson">{row.sl}</td>
                      <td className="px-5 py-3.5 font-semibold text-brand-charcoal">{row.label}</td>
                      <td className="px-5 py-3.5">
                        <ValueCell value={row.strength} />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="space-y-2">
                          <ValueCell value={row.nameAndQualifications} />
                          {row.listLabel && (
                            <div className="pt-1">
                              <DocumentCell docUrl={row.listDocUrl} label={row.listLabel} />
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* E. SCHOOL INFRASTRUCTURE */}
          <div id="section-e" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-extrabold text-brand-charcoal">
              E. School Infrastructure
            </h2>
            <div className="mt-5 overflow-x-auto border border-brand-border">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-brand-charcoal text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="w-20 px-5 py-3.5">Sl. No.</th>
                    <th className="px-5 py-3.5">Information</th>
                    <th className="px-5 py-3.5">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {disclosureConfig.sectionE.map((row) => (
                    <tr key={row.sl} className="hover:bg-brand-ivory/60">
                      <td className="px-5 py-3.5 font-bold text-brand-crimson">{row.sl}</td>
                      <td className="px-5 py-3.5 font-semibold text-brand-charcoal">{row.label}</td>
                      <td className="px-5 py-3.5">
                        <ValueCell value={row.value} isLink={Boolean(row.isLink)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
