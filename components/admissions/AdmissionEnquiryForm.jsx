"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Send, Copy, MessageCircle, Info } from "lucide-react";
import { schoolConfig } from "@/config/school";

const CLASS_OPTIONS = [
  "Pre-Primary (Nursery / Jr. KG / Sr. KG)",
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class X",
  "Class XI",
  "Class XII",
];

const INITIAL_FORM = {
  parentName: "",
  studentName: "",
  mobile: "",
  email: "",
  applyingClass: "",
  academicYear: "2026–27",
  previousSchool: "",
  message: "",
  website: "",
};

export default function AdmissionEnquiryForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  function validate() {
    const next = {};
    if (!form.parentName.trim()) next.parentName = "Parent/Guardian name is required.";
    if (!form.studentName.trim()) next.studentName = "Student name is required.";

    const digits = form.mobile.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.mobile = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }

    if (!form.applyingClass) next.applyingClass = "Please select a class.";
    if (!form.academicYear.trim()) next.academicYear = "Academic year is required.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildSummaryText() {
    return [
      `Admission Enquiry — ${schoolConfig.name}`,
      `Parent/Guardian: ${form.parentName}`,
      `Student Name: ${form.studentName}`,
      `Mobile: ${form.mobile}`,
      `Email: ${form.email}`,
      `Applying for Class: ${form.applyingClass}`,
      `Academic Year: ${form.academicYear}`,
      form.previousSchool ? `Previous School: ${form.previousSchool}` : null,
      form.message ? `Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Something went wrong. Please try again.",
        });
      } else if (data.mode === "delivered") {
        setStatus({
          type: "delivered",
          text: "Thank you. Your admission enquiry has been submitted to the school office.",
        });
        setForm(INITIAL_FORM);
      } else {
        setStatus({
          type: "unconfigured",
          text:
            data.message ||
            "Online email delivery is not configured yet. Please copy your enquiry summary below or contact the school office directly.",
          summary: buildSummaryText(),
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting the form. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopy() {
    if (!status?.summary) return;
    await navigator.clipboard.writeText(status.summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  const whatsappHref = schoolConfig.contact.whatsappNumber
    ? `https://wa.me/${schoolConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        buildSummaryText()
      )}`
    : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-brand-border bg-white p-7 shadow-editorial sm:p-10"
    >
      <div className="mb-8 border-b border-brand-border pb-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-crimson">
          Online Enquiry
        </p>
        <h3 className="font-display mt-1.5 text-2xl font-extrabold text-brand-charcoal">
          Admission Enquiry Form
        </h3>
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="parentName" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-charcoal">
            Parent / Guardian Name <span className="text-brand-crimson">*</span>
          </label>
          <input
            id="parentName"
            type="text"
            required
            value={form.parentName}
            onChange={(e) => setForm({ ...form, parentName: e.target.value })}
            placeholder="e.g., Rajesh Patil"
            className="w-full border border-brand-border bg-brand-ivory px-4 py-3 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-crimson focus:bg-white"
          />
          {errors.parentName && <p className="mt-1 text-xs text-brand-crimson">{errors.parentName}</p>}
        </div>

        <div>
          <label htmlFor="studentName" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-charcoal">
            Student Name <span className="text-brand-crimson">*</span>
          </label>
          <input
            id="studentName"
            type="text"
            required
            value={form.studentName}
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            placeholder="e.g., Aarav Patil"
            className="w-full border border-brand-border bg-brand-ivory px-4 py-3 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-crimson focus:bg-white"
          />
          {errors.studentName && <p className="mt-1 text-xs text-brand-crimson">{errors.studentName}</p>}
        </div>

        <div>
          <label htmlFor="mobile" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-charcoal">
            Parent Mobile Number <span className="text-brand-crimson">*</span>
          </label>
          <input
            id="mobile"
            type="tel"
            required
            maxLength={13}
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            placeholder="10-digit mobile number"
            className="w-full border border-brand-border bg-brand-ivory px-4 py-3 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-crimson focus:bg-white"
          />
          {errors.mobile && <p className="mt-1 text-xs text-brand-crimson">{errors.mobile}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-charcoal">
            Email Address <span className="text-brand-crimson">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="parent@example.com"
            className="w-full border border-brand-border bg-brand-ivory px-4 py-3 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-crimson focus:bg-white"
          />
          {errors.email && <p className="mt-1 text-xs text-brand-crimson">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="applyingClass" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-charcoal">
            Applying for Class <span className="text-brand-crimson">*</span>
          </label>
          <select
            id="applyingClass"
            required
            value={form.applyingClass}
            onChange={(e) => setForm({ ...form, applyingClass: e.target.value })}
            className="w-full border border-brand-border bg-brand-ivory px-4 py-3 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-crimson focus:bg-white"
          >
            <option value="">Select Class</option>
            {CLASS_OPTIONS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
          {errors.applyingClass && <p className="mt-1 text-xs text-brand-crimson">{errors.applyingClass}</p>}
        </div>

        <div>
          <label htmlFor="academicYear" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-charcoal">
            Academic Year <span className="text-brand-crimson">*</span>
          </label>
          <select
            id="academicYear"
            required
            value={form.academicYear}
            onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
            className="w-full border border-brand-border bg-brand-ivory px-4 py-3 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-crimson focus:bg-white"
          >
            <option value="2026–27">2026–27</option>
            <option value="2027–28">2027–28</option>
          </select>
          {errors.academicYear && <p className="mt-1 text-xs text-brand-crimson">{errors.academicYear}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="previousSchool" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-charcoal">
            Previous School (Optional)
          </label>
          <input
            id="previousSchool"
            type="text"
            value={form.previousSchool}
            onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
            placeholder="Name of current/previous school, if applicable"
            className="w-full border border-brand-border bg-brand-ivory px-4 py-3 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-crimson focus:bg-white"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-charcoal">
            Additional Message (Optional)
          </label>
          <textarea
            id="message"
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Questions regarding transport, timings, or admission..."
            className="w-full border border-brand-border bg-brand-ivory px-4 py-3 text-sm text-brand-charcoal outline-none transition-colors focus:border-brand-crimson focus:bg-white"
          />
        </div>
      </div>

      {status?.type === "delivered" && (
        <div className="mt-6 flex items-start gap-3 border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p>{status.text}</p>
        </div>
      )}

      {status?.type === "error" && (
        <div className="mt-6 flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
          <p>{status.text}</p>
        </div>
      )}

      {status?.type === "unconfigured" && (
        <div className="mt-6 space-y-3 border border-brand-amber bg-brand-amber-light p-4 text-sm text-brand-charcoal">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-amber" />
            <p>{status.text}</p>
          </div>
          <div className="flex flex-wrap gap-3 pl-8">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 bg-brand-charcoal px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-ink"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{copied ? "Copied Details" : "Copy Enquiry Details"}</span>
            </button>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Send via WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2.5 bg-brand-crimson px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-glow transition-all hover:bg-brand-crimson-dark disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
        </button>

        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-emerald-600 px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700 transition-colors hover:bg-emerald-50"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Enquiry</span>
          </a>
        )}
      </div>
    </form>
  );
}
