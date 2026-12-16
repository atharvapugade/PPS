/**
 * CBSE Mandatory Public Disclosure (Appendix IX)
 * Update verified school numbers, staff counts, and PDF paths in `public/documents/`.
 * Note: Uploaded PDFs in Section B & C must be self-attested by the Chairman/Manager/Secretary and Principal.
 * Keep unverified fields as `null` so no placeholder data is misrepresented as official.
 */
export const disclosureConfig = {
  lastUpdated: "To be updated by school administration",
  attestationNote:
    "All uploaded PDF documents must be copies self-attested by the Chairman/Manager/Secretary and the Principal.",
  sectionA: [
    { sl: 1, label: "NAME OF THE SCHOOL", value: "Prakash Public School" },
    { sl: 2, label: "AFFILIATION NO. (IF APPLICABLE)", value: null },
    { sl: 3, label: "SCHOOL CODE (IF APPLICABLE)", value: null },
    {
      sl: 4,
      label: "COMPLETE ADDRESS WITH PIN CODE",
      value: "Urun-Islampur (Ishwarpur), Dist. Sangli, Maharashtra, India (PIN to be updated)",
    },
    { sl: 5, label: "PRINCIPAL NAME & QUALIFICATION", value: null },
    { sl: 6, label: "SCHOOL EMAIL ID", value: null },
    { sl: 7, label: "CONTACT DETAILS (LANDLINE / MOBILE)", value: null },
  ],
  sectionB: [
    {
      sl: 1,
      label: "COPIES OF AFFILIATION / UPGRADATION LETTER AND RECENT EXTENSION OF AFFILIATION, IF ANY",
      docUrl: null,
    },
    {
      sl: 2,
      label: "COPIES OF SOCIETIES / TRUST / COMPANY REGISTRATION / RENEWAL CERTIFICATE, AS APPLICABLE",
      docUrl: null,
    },
    {
      sl: 3,
      label: "COPY OF NO OBJECTION CERTIFICATE (NOC) ISSUED, IF APPLICABLE, BY THE STATE GOVT. / UT",
      docUrl: null,
    },
    {
      sl: 4,
      label: "COPIES OF RECOGNITION CERTIFICATE UNDER RTE ACT, 2009, AND ITS RENEWAL, IF APPLICABLE",
      docUrl: null,
    },
    {
      sl: 5,
      label: "COPY OF VALID BUILDING SAFETY CERTIFICATE AS PER THE NATIONAL BUILDING CODE",
      docUrl: null,
    },
    {
      sl: 6,
      label: "COPY OF VALID FIRE SAFETY CERTIFICATE ISSUED BY THE COMPETENT AUTHORITY",
      docUrl: null,
    },
    {
      sl: 7,
      label: "COPY OF THE DEO CERTIFICATE SUBMITTED BY THE SCHOOL FOR AFFILIATION / UPGRADATION / EXTENSION OF AFFILIATION OR SELF CERTIFICATION BY SCHOOL",
      docUrl: null,
    },
    {
      sl: 8,
      label: "DRINKING WATER, HEALTH AND SANITATION CERTIFICATES AND WATER TESTING REPORT",
      docUrl: null,
    },
  ],
  sectionCDocuments: [
    { sl: 1, label: "FEE STRUCTURE OF THE SCHOOL", docUrl: null },
    { sl: 2, label: "ANNUAL ACADEMIC CALENDAR", docUrl: null },
    { sl: 3, label: "LIST OF SCHOOL MANAGEMENT COMMITTEE (SMC)", docUrl: null },
    { sl: 4, label: "LIST OF PARENTS TEACHERS ASSOCIATION (PTA) MEMBERS", docUrl: null },
    {
      sl: 5,
      label: "LAST THREE-YEAR RESULT OF THE BOARD EXAMINATION AS PER APPLICABILITY",
      docUrl: null,
    },
    {
      sl: 6,
      label: "ANNUAL REPORT (TO BE UPLOADED BEFORE 15 SEPTEMBER EACH YEAR)",
      docUrl: null,
    },
  ],
  boardResults: {
    classX: [],
    classXII: [],
  },
  sectionD: [
    { sl: 1, label: "PRINCIPAL", strength: null, nameAndQualifications: null, listDocUrl: null },
    { sl: 2, label: "VICE PRINCIPAL", strength: null, nameAndQualifications: null, listDocUrl: null },
    { sl: 3, label: "HEADMISTRESS / HEADMASTER", strength: null, nameAndQualifications: null, listDocUrl: null },
    { sl: 4, label: "TOTAL NO. OF TEACHERS", strength: null, nameAndQualifications: null, listDocUrl: null },
    {
      sl: "4a",
      label: "PGT (Post Graduate Teachers)",
      strength: null,
      nameAndQualifications: null,
      listLabel: "PGT Teachers List (Name, Designation & Qualification)",
      listDocUrl: null,
    },
    {
      sl: "4b",
      label: "TGT (Trained Graduate Teachers)",
      strength: null,
      nameAndQualifications: null,
      listLabel: "TGT Teachers List (Name, Designation & Qualification)",
      listDocUrl: null,
    },
    {
      sl: "4c",
      label: "PRT (Primary Teachers)",
      strength: null,
      nameAndQualifications: null,
      listLabel: "PRT Teachers List (Name, Designation & Qualification)",
      listDocUrl: null,
    },
    { sl: 5, label: "TEACHERS SECTION RATIO", strength: null, nameAndQualifications: null, listDocUrl: null },
    { sl: 6, label: "DETAILS OF SPECIAL EDUCATOR", strength: null, nameAndQualifications: null, listDocUrl: null },
    { sl: 7, label: "DETAILS OF COUNSELLOR AND WELLNESS TEACHER", strength: null, nameAndQualifications: null, listDocUrl: null },
  ],
  sectionE: [
    { sl: 1, label: "TOTAL CAMPUS AREA OF THE SCHOOL (IN SQ. MTR.)", value: null },
    { sl: 2, label: "NO. AND SIZE OF THE CLASS ROOMS (IN SQ. MTR.)", value: null },
    { sl: 3, label: "NO. AND SIZE OF LABORATORIES INCLUDING COMPUTER LABS (IN SQ. MTR.)", value: null },
    { sl: 4, label: "NO. AND SIZE OF LIBRARY (IN SQ. MTR.)", value: null },
    { sl: 5, label: "INTERNET FACILITY (Y/N)", value: null },
    { sl: 6, label: "NO. OF GIRLS TOILETS", value: null },
    { sl: 7, label: "NO. OF BOYS TOILETS", value: null },
    { sl: 8, label: "NO. OF CWSN TOILETS", value: null },
    {
      sl: 9,
      label: "LINK OF YOUTUBE VIDEO OF THE INSPECTION OF SCHOOL COVERING THE INFRASTRUCTURE OF THE SCHOOL",
      value: null,
      isLink: true,
    },
  ],
};
