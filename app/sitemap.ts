import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const FALLBACK_LAST_MODIFIED = new Date("2026-12-09T00:00:00.000Z");

function getLastModified(relativePaths: string[]): Date {
  let latestMs = 0;

  for (const relPath of relativePaths) {
    try {
      const fullPath = path.join(process.cwd(), relPath);
      const stat = fs.statSync(fullPath);
      if (stat.mtimeMs > latestMs) {
        latestMs = stat.mtimeMs;
      }
    } catch {
      // Ignore missing paths in case of different working directories
    }
  }

  return latestMs > 0 ? new Date(latestMs) : FALLBACK_LAST_MODIFIED;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: getLastModified([
        "app/page.tsx",
        "components/AlumniSpotlight.tsx",
        "components/LifeShowcaseCarousel.tsx",
        "lib/seo.ts",
      ]),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_URL}/school.png`,
        `${SITE_URL}/classroom.jpeg`,
        `${SITE_URL}/activity.jpeg`,
        `${SITE_URL}/ucs-logo.png`,
        `${SITE_URL}/images/ucs/alumni/alumna-classroom-interaction.webp`,
        `${SITE_URL}/images/ucs/alumni/alumna-student-guidance.webp`,
      ],
    },
    {
      url: `${SITE_URL}/admissions`,
      lastModified: getLastModified(["app/admissions/page.tsx", "app/admissions/AdmissionsClient.tsx"]),
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${SITE_URL}/school.png`],
    },
    {
      url: `${SITE_URL}/academics`,
      lastModified: getLastModified(["app/academics/page.tsx"]),
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/classroom.jpeg`],
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: getLastModified(["app/about/page.tsx"]),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${SITE_URL}/school.png`,
        `${SITE_URL}/ucs-logo.png`,
        `${SITE_URL}/images/ucs/historical-flag-hoisting-early-years.webp`,
        `${SITE_URL}/images/ucs/historical-school-day-celebrations-2006.webp`,
        `${SITE_URL}/images/ucs/historical-student-gathering-early-years.webp`,
        `${SITE_URL}/images/ucs/school-assembly-students-saluting.webp`,
      ],
    },
    {
      url: `${SITE_URL}/student-life`,
      lastModified: getLastModified(["app/student-life/page.tsx"]),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${SITE_URL}/activity.jpeg`,
        `${SITE_URL}/school.png`,
        `${SITE_URL}/images/ucs/facilities/school-library-students-reading.webp`,
        `${SITE_URL}/images/ucs/computer-lab-students-using-computers.webp`,
        `${SITE_URL}/images/ucs/school-assembly-students-saluting.webp`,
        `${SITE_URL}/images/ucs/facilities/sports-ground-cone-coordination-activity.webp`,
        `${SITE_URL}/images/ucs/science-lab-anatomical-model-demonstration.webp`,
        `${SITE_URL}/images/ucs/science-lab-flower-model-demonstration.webp`,
        `${SITE_URL}/images/ucs/science-lab-respiratory-system-demonstration-portrait-alternative.webp`,
        `${SITE_URL}/images/ucs/science-lab-skeleton-demonstration.webp`,
      ],
    },
    {
      url: `${SITE_URL}/achievements`,
      lastModified: getLastModified([
        "app/achievements/page.tsx",
        "app/achievements/AchievementsClient.tsx",
        "data/achievements.ts",
      ]),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${SITE_URL}/achievements/skk-olympiad.jpg`,
        `${SITE_URL}/achievements/abacus-championship.jpg`,
        `${SITE_URL}/achievements/ramanujan-math-test.jpg`,
        `${SITE_URL}/achievements/bharat-ko-jano-quiz.jpg`,
        `${SITE_URL}/achievements/pillalamari-balotsavam-1.jpg`,
        `${SITE_URL}/achievements/pillalamari-balotsavam-2.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified: getLastModified(["app/gallery/page.tsx", "app/gallery/GalleryClient.tsx"]),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/school.png`,
        `${SITE_URL}/classroom.jpeg`,
        `${SITE_URL}/activity.jpeg`,
        `${SITE_URL}/images/ucs/computer-lab-students-using-computers.webp`,
        `${SITE_URL}/images/ucs/school-assembly-students-saluting.webp`,
        `${SITE_URL}/images/ucs/science-lab-anatomical-model-demonstration.webp`,
        `${SITE_URL}/images/ucs/science-lab-flower-model-demonstration.webp`,
        `${SITE_URL}/images/ucs/science-lab-respiratory-system-demonstration-portrait-alternative.webp`,
        `${SITE_URL}/images/ucs/science-lab-skeleton-demonstration.webp`,
        `${SITE_URL}/achievements/skk-olympiad.jpg`,
        `${SITE_URL}/achievements/abacus-championship.jpg`,
        `${SITE_URL}/achievements/bharat-ko-jano-quiz.jpg`,
        `${SITE_URL}/achievements/ramanujan-math-test.jpg`,
        `${SITE_URL}/achievements/pillalamari-balotsavam-1.jpg`,
        `${SITE_URL}/achievements/pillalamari-balotsavam-2.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/alumni`,
      lastModified: getLastModified(["app/alumni/page.tsx", "components/AlumniSpotlight.tsx"]),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        `${SITE_URL}/images/ucs/alumni/alumna-classroom-interaction.webp`,
        `${SITE_URL}/images/ucs/alumni/alumna-student-guidance.webp`,
      ],
      videos: [
        {
          title: "Donuru Ananya Reddy, IAS Classroom Interaction at Universal Central School",
          thumbnail_loc: `${SITE_URL}/images/ucs/alumni/alumna-student-guidance.webp`,
          description:
            "Universal Central School alumna Donuru Ananya Reddy, IAS conversing with young learners and reviewing notebooks in the classroom in Mahabubnagar.",
          content_loc: `${SITE_URL}/videos/ucs/alumni/alumna-student-interaction.mp4`,
          family_friendly: "yes",
        },
      ],
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: getLastModified(["app/contact/page.tsx", "app/contact/ContactClient.tsx"]),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/school.png`],
    },
    {
      url: `${SITE_URL}/branches/mettugadda`,
      lastModified: getLastModified([
        "app/branches/mettugadda/page.tsx",
        "components/BranchPage.tsx",
        "lib/seo.ts",
      ]),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/school.png`],
    },
    {
      url: `${SITE_URL}/branches/sri-rama-krishna-colony`,
      lastModified: getLastModified([
        "app/branches/sri-rama-krishna-colony/page.tsx",
        "components/BranchPage.tsx",
        "lib/seo.ts",
      ]),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/school.png`],
    },
  ];
}
