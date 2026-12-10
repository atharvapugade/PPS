export const schoolConfig = {
  name: "Prakash Public School",
  shortName: "PPS",
  location: {
    city: "Ishwarpur (Urun-Islampur)",
    district: "Sangli",
    state: "Maharashtra",
    country: "India",
    displayLocation: "Ishwarpur (Islampur), Maharashtra, India",
    address: "Prakash Public School Campus, Urun-Islampur (Ishwarpur), Dist. Sangli, Maharashtra, India",
    // Configurable Google Maps embed / directions URL once exact pin is supplied
    googleMapsUrl: "https://www.google.com/maps/search/Prakash+Public+School+Islampur+Maharashtra",
    googleMapsEmbedUrl: null,
  },
  siteUrl: "https://prakashpublicschool.edu.in",
  logo: {
    src: "/logo/pps-logo.jpg",
    alt: "Prakash Public School Official Logo",
    width: 120,
    height: 120,
  },
  brandColors: {
    primaryCrimson: "#C82323",
    primaryDark: "#9E1818",
    secondaryAmber: "#E5A900",
    amberBright: "#F5B700",
    charcoal: "#2C2C24",
    ivory: "#FAF9F6",
    sand: "#F2EFE9",
  },
  positioning: {
    headline: "Where Young Minds Learn, Grow & Lead.",
    altHeadline: "Shaping Bright Minds. Building Brighter Futures.",
    heroHeadline: "Where Young Minds Discover Their Potential.",
    heroSubheadline:
      "An environment where learning inspires curiosity, knowledge builds confidence, and every student gets the opportunity to grow.",
    supportingStatement:
      "At Prakash Public School, we believe every child carries the potential to achieve something extraordinary. Through meaningful learning experiences, guidance, creativity, and holistic development, we strive to help students grow into confident and responsible individuals.",
    vision:
      "To nurture knowledgeable, confident, responsible, and compassionate individuals prepared to contribute meaningfully to society.",
    mission:
      "To provide an encouraging learning environment that supports academic growth, creativity, critical thinking, discipline, and the overall development of every student.",
  },
  contact: {
    // Set to verified school details when ready; null keeps UI honest without fake numbers
    phone: null,
    admissionPhone: null,
    whatsappNumber: null, // Format without '+' e.g. "9198XXXXXXXX"
    email: null,
    officeHours: "Monday to Saturday (School Office Hours)",
    externalParentPortalUrl: null,
    prospectusUrl: null,
  },
  social: {
    facebook: null,
    instagram: null,
    youtube: null,
  },
  // Genuine approved testimonials only; section stays hidden while empty
  testimonials: [],
  // Configurable circulars & notices
  notices: [
    {
      id: "admissions-enquiry-open",
      title: "Admission Enquiries",
      category: "Admissions",
      summary:
        "Parents seeking admission information for upcoming academic sessions may submit an enquiry online or visit the school office in Urun-Islampur.",
      documentUrl: null,
    },
    {
      id: "parent-communication",
      title: "Parent-School Partnership",
      category: "Community",
      summary:
        "Regular parent engagement, academic updates, and co-curricular participation keep families closely connected with student progress.",
      documentUrl: null,
    },
  ],
  faqs: [
    {
      question: "Where is Prakash Public School located?",
      answer:
        "Prakash Public School is located in Urun-Islampur (Ishwarpur), Sangli district, Maharashtra, India.",
    },
    {
      question: "How can parents enquire about admission?",
      answer:
        "Parents can submit the online Admission Enquiry Form on our Admissions page or visit the school campus in Urun-Islampur during school office hours.",
    },
    {
      question: "What kind of learning environment does the school provide?",
      answer:
        "Prakash Public School offers a modern multi-storey academic building, a central assembly courtyard, open campus grounds, school transport, and opportunities across academics, sports, innovation challenges, debate, and cultural celebrations.",
    },
    {
      question: "What co-curricular and beyond-academic activities are available?",
      answer:
        "Students participate in morning assemblies, yoga and wellness sessions, archery and sports, interschool debates, science and mathematics quizzes, innovation challenges like Youth Ideathon, and cultural celebrations such as Independence Day, Traditional Day, Teachers' Day, and Onam.",
    },
    {
      question: "How does the school support student growth beyond textbooks?",
      answer:
        "Alongside classroom instruction, students are encouraged to build confidence through public speaking, team innovation projects, state and district-level competitions, physical fitness, and value-based morning assemblies.",
    },
  ],
};
