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
  mapsSearch: "https://www.google.com/maps/search/Universal+Central+School+Mahabubnagar",
} as const;

export const BRANCHES = [
  {
    id: "mettugadda",
    name: "Universal Central School — Mettugadda Branch",
    shortName: "Mettugadda Branch",
    locality: "Mettugadda, Mahabubnagar",
    fullAddress: "Universal Central School, Mettugadda, Mahabubnagar, Telangana, India",
    telephone: "+91-9848228013",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Universal+Central+School+Mettugadda+Mahabubnagar",
  },
  {
    id: "srk-colony",
    name: "Universal Central School — Sri Ramakrishna Colony Branch",
    shortName: "Sri Ramakrishna Colony (Yenugonda)",
    locality: "Sri Ramakrishna Colony, Yenugonda, Mahabubnagar",
    fullAddress:
      "Universal Central School, Sri Ramakrishna Colony, Yenugonda, Mahabubnagar, Telangana, India",
    telephone: "+91-7842383082",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Universal+Central+School+Sri+Ramakrishna+Colony+Yenugonda+Mahabubnagar",
  },
] as const;

export interface FAQItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FAQItem[] = [
  {
    question: "What is Universal Central School (UCS)?",
    answer:
      "Universal Central School (UCS) is an established English Medium school in Mahabubnagar, Telangana, founded in 1994. It serves over 1,800 students from Nursery to Grade VII, combining strong academic foundations with karate, classical dance, sports, and cultural activities.",
  },
  {
    question: "Where is Universal Central School located in Mahabubnagar?",
    answer:
      "Universal Central School operates two campuses in Mahabubnagar, Telangana: the Mettugadda Branch and the Sri Ramakrishna Colony Branch in Yenugonda.",
  },
  {
    question: "When was Universal Central School established?",
    answer:
      "Universal Central School was established in 1994 and has more than 30 years of educational continuity in Mahabubnagar.",
  },
  {
    question: "Which classes and medium of instruction does UCS offer?",
    answer:
      "UCS offers English Medium education from Pre-Primary (Nursery, LKG, UKG) through Primary (Classes 1 to 5) and Upper Primary (Classes 6 and 7).",
  },
  {
    question: "What facilities and co-curricular activities are available at UCS?",
    answer:
      "Verified campus facilities include a school library, computer laboratory, science laboratory with practical model demonstrations, playground and morning assembly courtyard, well-ventilated classrooms, clean drinking water, and CCTV surveillance. Co-curricular programmes include karate, classical and cultural dance, sports, and regional showcases such as Pillalamari Balotsavam.",
  },
  {
    question: "How can parents enquire about school admissions in Mahabubnagar?",
    answer:
      "Parents can submit an online enquiry on the Admissions page, use the website enquiry assistant, call the school office at +91 9848228013 or +91 7842383082, email info@universalcentralschool.in, or visit either the Mettugadda or Sri Ramakrishna Colony campus during regular school hours.",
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
      "Families may enquire for either the Mettugadda Branch or the Sri Ramakrishna Colony (Yenugonda) Branch in Mahabubnagar, Telangana.",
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
    title,
    description,
    keywords: [
      "Universal Central School",
      "Universal Central School Mahabubnagar",
      "UCS Mahabubnagar",
      "Schools in Mahabubnagar",
      "English medium school in Mahabubnagar",
      "Primary education in Mahabubnagar",
      "School admissions in Mahabubnagar",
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
      images: [image.url],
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
        alternateName: [SCHOOL_SHORT_NAME, "Universal Central School Mahabubnagar"],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/ucs-logo.png`,
          width: 160,
          height: 160,
        },
        image: `${SITE_URL}/school.png`,
        foundingDate: "1994",
        description:
          "Universal Central School (UCS) is an English Medium school in Mahabubnagar, Telangana, established in 1994, guiding over 1,800 learners from Nursery to Grade VII across its Mettugadda and Sri Ramakrishna Colony campuses.",
        email: SCHOOL_EMAIL,
        telephone: [...SCHOOL_TELEPHONES_E164],
        sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.youtube],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mahabubnagar",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        areaServed: {
          "@type": "City",
          name: "Mahabubnagar",
          containedInPlace: {
            "@type": "State",
            name: "Telangana",
          },
        },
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
            name: "Universal Central School — Sri Ramakrishna Colony Branch",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Sri Ramakrishna Colony, Yenugonda",
              addressLocality: "Mahabubnagar",
              addressRegion: "Telangana",
              addressCountry: "IN",
            },
            telephone: "+91-7842383082",
            hasMap: BRANCHES[1].mapsUrl,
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
          "Pre-Primary Education (Nursery, LKG, UKG)",
          "Primary Education (Classes 1 to 5)",
          "Upper Primary Education (Classes 6 and 7)",
          "English Medium Schooling",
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
        description:
          "Official website of Universal Central School (UCS), Mahabubnagar, Telangana — Nursery to Grade VII English Medium education since 1994.",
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
        description: item.context,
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
