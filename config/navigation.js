export const navigationConfig = {
  mainNav: [
    { label: "Home", href: "/" },
    {
      label: "About Us",
      href: "/about",
      children: [
        {
          label: "School Overview",
          href: "/about",
          description: "Our educational philosophy, campus culture, and community in Ishwarpur.",
        },
        {
          label: "Vision & Mission",
          href: "/about#vision-mission",
          description: "Guiding principles focused on knowledge, character, and responsibility.",
        },
        {
          label: "Values & Partnership",
          href: "/about#values",
          description: "Discipline, holistic growth, and parent-school collaboration.",
        },
        {
          label: "Mandatory Disclosure",
          href: "/mandatory-disclosure",
          description: "CBSE Appendix IX general info, documents, staff, and infrastructure.",
        },
      ],
    },
    {
      label: "Academics",
      href: "/academics",
      children: [
        {
          label: "Academic Philosophy",
          href: "/academics",
          description: "Concept clarity, curiosity, and structured student development.",
        },
        {
          label: "Learning Stages",
          href: "/academics#stages",
          description: "Progressive educational journey from foundational to senior years.",
        },
        {
          label: "Teaching Methodology",
          href: "/academics#methodology",
          description: "Interactive learning, continuous assessment, and personal mentorship.",
        },
      ],
    },
    {
      label: "Admissions",
      href: "/admissions",
      children: [
        {
          label: "Admission Enquiry",
          href: "/admissions#enquiry-form",
          description: "Submit an online enquiry for your child's admission.",
        },
        {
          label: "Admission Process",
          href: "/admissions#process",
          description: "Step-by-step guidance for prospective parents.",
        },
        {
          label: "Documents & Info",
          href: "/admissions#documents",
          description: "General documentation checklist and office guidance.",
        },
      ],
    },
    { label: "Facilities", href: "/facilities" },
    { label: "Beyond Academics", href: "/beyond-academics" },
    { label: "Achievements", href: "/achievements" },
    { label: "Gallery", href: "/gallery" },
    { label: "Mandatory Disclosure", href: "/mandatory-disclosure" },
    { label: "Contact", href: "/contact" },
  ],
  cta: {
    label: "Enquire for Admission",
    href: "/admissions#enquiry-form",
  },
  footerQuickLinks: [
    { label: "About Us", href: "/about" },
    { label: "Academics", href: "/academics" },
    { label: "Admissions", href: "/admissions" },
    { label: "Facilities", href: "/facilities" },
    { label: "Beyond Academics", href: "/beyond-academics" },
    { label: "Achievements", href: "/achievements" },
    { label: "Mandatory Disclosure", href: "/mandatory-disclosure" },
    { label: "Events", href: "/events" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
};
