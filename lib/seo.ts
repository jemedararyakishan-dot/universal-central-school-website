import type { Metadata } from "next";
import { ACHIEVEMENTS } from "@/data/achievements";

export const SITE_URL = "https://universalcentralschool.in";
export const SCHOOL_NAME = "Universal Central School";
export const SCHOOL_SHORT_NAME = "UCS";
export const SCHOOL_EMAIL = "info@universalcentralschool.in";
export const SCHOOL_PHONES = ["+91 9848228013", "+91 7842383082"] as const;
export const SCHOOL_TELEPHONES_E164 = ["+91-9848228013", "+91-7842383082"] as const;

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/universal_central_school/",
  youtube: "https://www.youtube.com/@universalcentralschoolmbnr",
  facebook: "https://www.facebook.com/profile.php?id=61559897943973",
  mapsSearch: "https://www.google.com/maps/search/Universal+Central+School+Mahabubnagar",
} as const;

export const BRANCHES = [
  {
    id: "mettugadda",
    name: "Universal Central School — Mettugadda Branch",
    shortName: "Mettugadda Branch",
    locality: "Mettugadda, Mahabubnagar",
    fullAddress:
      "H.No. 8-3-45, Opp: Venkateshwara Colony, Bus Stop, Teachers Colony Road, Mettugadda, Mahabubnagar, Telangana 509001",
    streetAddress:
      "H.No. 8-3-45, Opp: Venkateshwara Colony, Bus Stop, Teachers Colony Road, Mettugadda",
    postalCode: "509001",
    slug: "mettugadda",
    pagePath: "/branches/mettugadda",
    displayPhone: "+91 98482 28013",
    geo: { latitude: 16.7509412, longitude: 78.0148848 },
    telephone: "+91-9848228013",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Universal+Central+School+Mettugadda+Mahabubnagar",
  },
  {
    id: "srk-colony",
    name: "Universal Central School — Sri Rama Krishna Colony Branch",
    shortName: "Sri Rama Krishna Colony (Yenugonda)",
    locality: "Sri Rama Krishna Colony, Yenugonda, Mahabubnagar",
    fullAddress: "Sri Rama Krishna Colony, Yenugonda, Mahabubnagar, Telangana 509001",
    streetAddress: "Sri Rama Krishna Colony, Yenugonda",
    postalCode: "509001",
    slug: "sri-rama-krishna-colony",
    pagePath: "/branches/sri-rama-krishna-colony",
    displayPhone: "+91 78423 83082",
    geo: { latitude: 16.7485734, longitude: 78.0324256 },
    telephone: "+91-7842383082",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Universal+Central+School+Sri+Rama+Krishna+Colony+Yenugonda+Mahabubnagar",
  },
] as const;

export type Branch = (typeof BRANCHES)[number];

/** Opening hours for both branches (Mon–Sat 8:00–18:00, Sun 9:30–17:30). */
export const BRANCH_HOURS = [
  { label: "Monday – Saturday", time: "8:00 AM – 6:00 PM" },
  { label: "Sunday", time: "9:30 AM – 5:30 PM" },
] as const;

export function getBranchMapsPlaceUrl(branch: Branch) {
  return `https://www.google.com/maps/search/?api=1&query=${branch.geo.latitude},${branch.geo.longitude}`;
}

export function buildBranchSchoolJsonLd(branch: Branch) {
  const url = `${SITE_URL}${branch.pagePath}`;
  return {
    "@context": "https://schema.org",
    "@type": ["School", "EducationalOrganization"],
    "@id": `${url}#school`,
    name: branch.name,
    alternateName: `Universal Central School ${branch.slug === "mettugadda" ? "Mettugadda" : "Yenugonda"}`,
    url,
    logo: `${SITE_URL}/ucs-logo.png`,
    image: `${SITE_URL}/school.png`,
    foundingDate: "1994",
    email: SCHOOL_EMAIL,
    telephone: branch.telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.streetAddress,
      addressLocality: "Mahabubnagar",
      addressRegion: "Telangana",
      postalCode: branch.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: branch.geo.latitude,
      longitude: branch.geo.longitude,
    },
    hasMap: getBranchMapsPlaceUrl(branch),
    openingHours: ["Mo-Sa 08:00-18:00", "Su 09:30-17:30"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "09:30",
        closes: "17:30",
      },
    ],
    areaServed: { "@type": "City", name: "Mahabubnagar" },
    parentOrganization: { "@id": `${SITE_URL}/#school` },
    sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.youtube, SOCIAL_LINKS.facebook],
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FAQItem[] = [
  {
    question: "What is Universal Central School (UCS)?",
    answer:
      "Universal Central School (UCS) is an established CBSE, English Medium school in Mahabubnagar, Telangana, founded in 1994. It serves over 1,800 students from Nursery to Class 7, combining strong academic foundations with karate, classical dance, sports, and cultural activities.",
  },
  {
    question: "Is Universal Central School a CBSE school?",
    answer:
      "Yes. Universal Central School is a CBSE school in Mahabubnagar, Telangana, teaching in English medium with Hindi and Telugu from Nursery to Class 7.",
  },
  {
    question: "Where are the UCS branches?",
    answer:
      "Universal Central School has two branches in Mahabubnagar, Telangana: the Mettugadda Branch (H.No. 8-3-45, Opp: Venkateshwara Colony, Bus Stop, Teachers Colony Road, Mettugadda, Mahabubnagar 509001; phone +91 98482 28013) and the Sri Rama Krishna Colony Branch in Yenugonda (Sri Rama Krishna Colony, Yenugonda, Mahabubnagar 509001; phone +91 78423 83082). Each branch has its own page on this website: /branches/mettugadda and /branches/sri-rama-krishna-colony.",
  },
  {
    question: "When was Universal Central School established?",
    answer:
      "Universal Central School was established in 1994 and has more than 30 years of educational continuity serving families across Mahabubnagar.",
  },
  {
    question: "Which classes does UCS offer?",
    answer:
      "UCS offers Nursery, LKG, UKG and Classes 1 to 7: Pre-Primary (Nursery, LKG, UKG), Primary (Classes 1 to 5) and Upper Primary (Classes 6 and 7). Teaching is in English medium, with Hindi and Telugu.",
  },
  {
    question: "Does UCS provide school transport?",
    answer:
      "Yes. Universal Central School provides school transport across Mahabubnagar. Please call the school office for routes and pick-up points.",
  },
  {
    question: "What are the school timings?",
    answer:
      "The school office and visiting hours at both branches are Monday to Saturday, 8:00 AM to 6:00 PM, and Sunday, 9:30 AM to 5:30 PM. Please call ahead for class timings or to plan a campus visit.",
  },
  {
    question: "Who runs Universal Central School?",
    answer:
      "Universal Central School is run by the Jamedar Educational Society as a private unaided school. The principal is Jamedar Pavan Kumar.",
  },
  {
    question: "What facilities and safety measures does UCS provide on campus?",
    answer:
      "Verified campus facilities include a school library, computer laboratory, science laboratory with hands-on anatomical and botanical model demonstrations, playground and morning assembly courtyard, well-ventilated classrooms, clean drinking water, and round-the-clock CCTV surveillance.",
  },
  {
    question: "What co-curricular and sports programmes are offered at UCS?",
    answer:
      "Beyond classroom academics, UCS integrates karate and martial discipline, classical and cultural dance, outdoor sports and cone-based coordination activities, and participation in cultural showcases such as Pillalamari Balotsavam.",
  },
  {
    question: "What academic and cultural milestones have UCS students achieved?",
    answer:
      "UCS students have earned recognition including State 1st Prize at the SKK International Olympiad (2023), top 3 podium finishes at the Mahabubnagar Abacus Championship, District 3rd Prize in the Srinivasa Ramanujan Maths Talent Test, 2nd Prize in the Bharat Ko Jano Quiz, and Pillalamari Balotsavam showcases. UCS alumna Donuru Ananya Reddy, IAS has also visited UCS classrooms to inspire students.",
  },
  {
    question: "How can parents enquire about school admissions in Mahabubnagar?",
    answer:
      "Parents can submit an online enquiry on the Admissions page, use the website enquiry assistant, call the school office at +91 9848228013 or +91 7842383082, email info@universalcentralschool.in, or visit either the Mettugadda or Sri Rama Krishna Colony campus during regular operational hours.",
  },
];

export const ACADEMICS_FAQS: FAQItem[] = [
  {
    question: "What is the medium of instruction at Universal Central School?",
    answer:
      "Universal Central School is a CBSE school that teaches in English Medium from Nursery to Class 7, with Hindi and Telugu as languages, focusing on reading fluency, phonetics, grammar, conceptual numeracy, and articulate communication.",
  },
  {
    question: "How are the academic wings structured from Nursery to Grade VII?",
    answer:
      "Learning is organized into three progressive stages: the Pre-Primary Wing (Nursery, LKG, UKG), the Primary Wing (Classes 1 to 5), and the Upper Primary Wing (Classes 6 and 7).",
  },
  {
    question: "Which languages and core subjects are taught at UCS?",
    answer:
      "Core learning areas include English and Communication, Mathematics and Reasoning, Science and Exploration, Language and Literature (Hindi and Telugu), Social Studies and Civics, and Digital & Computer Literacy.",
  },
  {
    question: "How does UCS encourage practical learning and Olympiad readiness?",
    answer:
      "Students participate in science laboratory model demonstrations, abacus mental arithmetic, morning assembly talks, project exhibitions, and competitive events such as the SKK International Olympiad and Srinivasa Ramanujan Maths Talent Test.",
  },
];

export const STUDENT_LIFE_FAQS: FAQItem[] = [
  {
    question: "Does Universal Central School have a library, science lab, and computer lab?",
    answer:
      "Yes. UCS features a dedicated school library reading room, a teacher-guided computer laboratory with individual workstations, and a science laboratory equipped with anatomical models, botanical specimens, and charts.",
  },
  {
    question: "Are karate, dance, and sports part of student life at UCS?",
    answer:
      "Yes. Students participate in karate training for discipline and fitness, classical and cultural dance, daily morning assembly drills, and outdoor physical coordination and sports activities.",
  },
  {
    question: "How does Universal Central School support campus safety?",
    answer:
      "Both the Mettugadda and Sri Rama Krishna Colony campuses provide well-ventilated classrooms, round-the-clock CCTV surveillance, clean drinking water, and caring faculty supervision.",
  },
  {
    question: "Do students participate in local cultural festivals in Mahabubnagar?",
    answer:
      "Yes. UCS students participate in regional cultural events such as Pillalamari Balotsavam in Mahabubnagar, presenting Telugu Katha Rachana, Padyam Bhavam, and group song and dance ensembles.",
  },
];

export const ADMISSIONS_FAQS: FAQItem[] = [
  {
    question: "Which grades are open for admission at Universal Central School?",
    answer:
      "Admissions are accepted from Nursery, LKG, and UKG through Classes 1 to 7 (Nursery to Grade VII) across both Mahabubnagar branches.",
  },
  {
    question: "What is the medium of instruction at UCS?",
    answer:
      "Universal Central School provides English Medium instruction from Nursery through Grade VII, alongside language study in Hindi and Telugu.",
  },
  {
    question: "Which branches can families choose from in Mahabubnagar?",
    answer:
      "Families may enquire for either the Mettugadda Branch or the Sri Rama Krishna Colony (Yenugonda) Branch in Mahabubnagar, Telangana.",
  },
  {
    question: "What are the steps in the UCS admissions process?",
    answer:
      "The admissions journey follows four clear steps: (1) submitting an initial enquiry online, by phone, or in person; (2) campus interaction and consultation with academic coordinators; (3) document verification such as birth certificate and transfer certificate where applicable; and (4) admission confirmation and orientation.",
  },
  {
    question: "How can parents check fee details or seat availability?",
    answer:
      "Exact fee structures, term calendars, and seat availability depend on class capacity and are shared directly by the school administrative office upon consultation. Call +91 9848228013 or +91 7842383082, or email info@universalcentralschool.in.",
  },
];

export const CONTACT_FAQS: FAQItem[] = [
  {
    question: "Where are Universal Central School's two branches in Mahabubnagar?",
    answer:
      "Branch 1 is located at Mettugadda, Mahabubnagar, Telangana, and Branch 2 is located at Sri Rama Krishna Colony, Yenugonda, Mahabubnagar, Telangana.",
  },
  {
    question: "What are the official phone numbers and email for UCS?",
    answer:
      "Parents can call +91 9848228013 or +91 7842383082, or write to info@universalcentralschool.in for admissions and general school enquiries.",
  },
  {
    question: "Can parents visit the Mettugadda or Sri Rama Krishna Colony campus in person?",
    answer:
      "Yes. Parents and guardians wishing to tour the campus during regular operational hours can check in at the main gate reception of either branch or schedule a visit using the Contact page form.",
  },
  {
    question: "How can enrolled families get help with the Parent Portal or ERP?",
    answer:
      "Enrolled families needing assistance or credential resets for the school ERP or communication app can contact the school front office directly by phone or in person.",
  },
];

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt: string;
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = {
    url: "/school.png",
    width: 1184,
    height: 864,
    alt: "Universal Central School campus in Mahabubnagar, Telangana",
  },
}: PageMetadataInput): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    // Titles are written in full per page (brand included), so skip the layout template.
    title: { absolute: title },
    description,
    keywords: [
      "Universal Central School",
      "Universal Central School Mahabubnagar",
      "UCS Mahabubnagar",
      "Schools in Mahabubnagar",
      "Top schools in Mahabubnagar",
      "CBSE school in Mahabubnagar",
      "Best school in Mahabubnagar",
      "English medium school in Mahabubnagar",
      "Primary school in Mahabubnagar",
      "Pre primary school in Mahabubnagar",
      "Upper primary school Mahabubnagar",
      "School admissions in Mahabubnagar",
      "Nursery admission in Mahabubnagar",
      "LKG UKG admission Mahabubnagar",
      "School with transport in Mahabubnagar",
      "CBSE primary school Nursery to Class 7",
      "Mettugadda school Mahabubnagar",
      "Yenugonda school Mahabubnagar",
      "Sri Rama Krishna Colony Mahabubnagar school",
      "Mahabubnagar Telangana school",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SCHOOL_NAME,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image.url,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: image.url,
          alt: image.alt,
        },
      ],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["School", "EducationalOrganization"],
        "@id": `${SITE_URL}/#school`,
        name: SCHOOL_NAME,
        alternateName: [
          SCHOOL_SHORT_NAME,
          "Universal Central School Mahabubnagar",
          "UCS Mahabubnagar",
        ],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/ucs-logo.png`,
          width: 160,
          height: 160,
        },
        image: [
          `${SITE_URL}/school.png`,
          `${SITE_URL}/classroom.jpeg`,
          `${SITE_URL}/activity.jpeg`,
        ],
        foundingDate: "1994",
        description:
          "Universal Central School (UCS) is a CBSE, English Medium school in Mahabubnagar, Telangana, founded in 1994 and run by the Jamedar Educational Society (private unaided). It guides over 1,800 learners from Nursery, LKG and UKG to Class 7 across its Mettugadda and Sri Rama Krishna Colony (Yenugonda) campuses, with school transport across Mahabubnagar.",
        parentOrganization: {
          "@type": "Organization",
          name: "Jamedar Educational Society",
        },
        employee: {
          "@type": "Person",
          name: "Jamedar Pavan Kumar",
          jobTitle: "Principal",
          worksFor: { "@id": `${SITE_URL}/#school` },
        },
        email: SCHOOL_EMAIL,
        telephone: [...SCHOOL_TELEPHONES_E164],
        sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.youtube, SOCIAL_LINKS.facebook],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mahabubnagar",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        areaServed: [
          {
            "@type": "City",
            name: "Mahabubnagar",
            containedInPlace: {
              "@type": "State",
              name: "Telangana",
            },
          },
          { "@type": "Place", name: "Mettugadda, Mahabubnagar" },
          { "@type": "Place", name: "Yenugonda, Mahabubnagar" },
          { "@type": "Place", name: "Sri Rama Krishna Colony, Mahabubnagar" },
          { "@type": "State", name: "Telangana" },
        ],
        location: [
          {
            "@type": "Place",
            name: "Universal Central School — Mettugadda Branch",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Mettugadda",
              addressLocality: "Mahabubnagar",
              addressRegion: "Telangana",
              addressCountry: "IN",
            },
            telephone: "+91-9848228013",
            hasMap: BRANCHES[0].mapsUrl,
          },
          {
            "@type": "Place",
            name: "Universal Central School — Sri Rama Krishna Colony Branch",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Sri Rama Krishna Colony, Yenugonda",
              addressLocality: "Mahabubnagar",
              addressRegion: "Telangana",
              addressCountry: "IN",
            },
            telephone: "+91-7842383082",
            hasMap: BRANCHES[1].mapsUrl,
          },
        ],
        subOrganization: [
          {
            "@type": "School",
            "@id": `${SITE_URL}/#branch-mettugadda`,
            name: "Universal Central School — Mettugadda Branch",
            url: `${SITE_URL}/branches/mettugadda`,
            telephone: "+91-9848228013",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Mettugadda",
              addressLocality: "Mahabubnagar",
              addressRegion: "Telangana",
              addressCountry: "IN",
            },
            hasMap: BRANCHES[0].mapsUrl,
            parentOrganization: { "@id": `${SITE_URL}/#school` },
          },
          {
            "@type": "School",
            "@id": `${SITE_URL}/#branch-srk-colony`,
            name: "Universal Central School — Sri Rama Krishna Colony Branch",
            url: `${SITE_URL}/branches/sri-rama-krishna-colony`,
            telephone: "+91-7842383082",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Sri Rama Krishna Colony, Yenugonda",
              addressLocality: "Mahabubnagar",
              addressRegion: "Telangana",
              addressCountry: "IN",
            },
            hasMap: BRANCHES[1].mapsUrl,
            parentOrganization: { "@id": `${SITE_URL}/#school` },
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Academic Programmes (Nursery to Grade VII)",
          itemListElement: [
            {
              "@type": "EducationalOccupationalProgram",
              name: "Pre-Primary Wing (Nursery, LKG, UKG)",
              description:
                "Phonics, early vocabulary, sensory development, number rhymes, and social confidence.",
            },
            {
              "@type": "EducationalOccupationalProgram",
              name: "Primary Wing (Classes 1 to 5)",
              description:
                "English Medium foundational literacy, mathematics, environmental studies, Hindi, and Telugu.",
            },
            {
              "@type": "EducationalOccupationalProgram",
              name: "Upper Primary Wing (Classes 6 and 7)",
              description:
                "Experimental science demonstrations, algebraic reasoning, presentations, and Olympiad preparation.",
            },
          ],
        },
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "School Library", value: true },
          { "@type": "LocationFeatureSpecification", name: "Computer Laboratory", value: true },
          { "@type": "LocationFeatureSpecification", name: "Science Laboratory", value: true },
          {
            "@type": "LocationFeatureSpecification",
            name: "Playground & Assembly Courtyard",
            value: true,
          },
          { "@type": "LocationFeatureSpecification", name: "CCTV Surveillance", value: true },
          { "@type": "LocationFeatureSpecification", name: "Clean Drinking Water", value: true },
          { "@type": "LocationFeatureSpecification", name: "School Transport", value: true },
          {
            "@type": "LocationFeatureSpecification",
            name: "Well-Ventilated Classrooms",
            value: true,
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "admissions",
            telephone: "+91-9848228013",
            email: SCHOOL_EMAIL,
            areaServed: "IN",
            availableLanguage: ["English", "Telugu", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            telephone: "+91-7842383082",
            email: SCHOOL_EMAIL,
            areaServed: "IN",
            availableLanguage: ["English", "Telugu", "Hindi"],
          },
        ],
        knowsAbout: [
          "CBSE Curriculum",
          "Pre-Primary Education (Nursery, LKG, UKG)",
          "Primary Education (Classes 1 to 5)",
          "Upper Primary Education (Classes 6 and 7)",
          "English Medium Schooling in Mahabubnagar",
          "Science Laboratory Learning",
          "Computer Literacy",
          "Karate and Physical Education",
          "Classical Dance and Cultural Arts",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SCHOOL_NAME,
        alternateName: "UCS Mahabubnagar",
        description:
          "Official website of Universal Central School (UCS), Mahabubnagar, Telangana — CBSE, English Medium education from Nursery to Class 7 since 1994.",
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#school`,
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildWebPageJsonLd({
  type = "WebPage",
  name,
  description,
  path,
  image,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ImageGallery";
  name: string;
  description: string;
  path: string;
  image?: string;
}) {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#school`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "main p", "#faq"],
    },
    ...(image
      ? {
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: `${SITE_URL}${image}`,
          },
        }
      : {}),
  };
}

export function buildFaqJsonLd(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildAcademicsProgramsJsonLd() {
  const programs = [
    {
      name: "Pre-Primary Wing (Nursery, LKG, UKG)",
      description:
        "Activity-based phonics, early vocabulary, sensory and fine motor coordination, number rhymes, and social confidence.",
    },
    {
      name: "Primary Wing (Classes 1 to 5)",
      description:
        "Core literacy, reading fluency, mathematical fundamentals, environmental studies, science observations, and English, Hindi, and Telugu language study.",
    },
    {
      name: "Upper Primary Wing (Classes 6 and 7)",
      description:
        "Experimental science with laboratory demonstrations, algebraic thinking, geometry, logical reasoning, presentations, and Olympiad preparation.",
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Academic Wings at Universal Central School",
    itemListElement: programs.map((program, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "EducationalOccupationalProgram",
        name: program.name,
        description: program.description,
        provider: {
          "@id": `${SITE_URL}/#school`,
        },
        educationalProgramMode: "Full-time",
      },
    })),
  };
}

export function buildAchievementsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Universal Central School Student Achievements Archive",
    itemListElement: ACHIEVEMENTS.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "CreativeWork",
        name: item.title,
        description: `${item.achievement} — ${item.context}`,
        image: item.images[0] ? `${SITE_URL}${item.images[0]}` : undefined,
        about: {
          "@type": "Event",
          name: item.event,
          location: item.location
            ? {
                "@type": "Place",
                name: item.location,
              }
            : undefined,
        },
      },
    })),
  };
}

export function buildAlumniJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: "Donuru Ananya Reddy, IAS",
        description:
          "Universal Central School (UCS) alumna who visited the school classrooms in Mahabubnagar to interact with students and encourage their learning.",
        alumniOf: {
          "@id": `${SITE_URL}/#school`,
        },
        image: `${SITE_URL}/images/ucs/alumni/alumna-classroom-interaction.webp`,
      },
      {
        "@type": "VideoObject",
        name: "Donuru Ananya Reddy, IAS Classroom Interaction at Universal Central School",
        description:
          "UCS alumna Donuru Ananya Reddy, IAS interacting with young learners and reviewing student notebooks inside a classroom at Universal Central School, Mahabubnagar.",
        thumbnailUrl: `${SITE_URL}/images/ucs/alumni/alumna-student-guidance.webp`,
        contentUrl: `${SITE_URL}/videos/ucs/alumni/alumna-student-interaction.mp4`,
        uploadDate: "2025-01-01",
      },
    ],
  };
}

export function buildImageObjectsJsonLd(
  images: { src: string; name: string; caption: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: images.map((img, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "ImageObject",
        contentUrl: `${SITE_URL}${img.src}`,
        name: img.name,
        caption: img.caption,
      },
    })),
  };
}
