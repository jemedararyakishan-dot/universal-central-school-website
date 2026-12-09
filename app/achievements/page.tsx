import type { Metadata } from "next";
import AchievementsClient from "./AchievementsClient";
import JsonLd from "@/components/JsonLd";
import {
  buildAchievementsJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Student Achievements & Honours | Mahabubnagar",
  description:
    "Official student achievement archive for Universal Central School, Mahabubnagar — SKK International Olympiad State 1st Prize, Abacus Champions, Ramanujan Maths Talent Test, and Pillalamari Balotsavam.",
  path: "/achievements",
  keywords: [
    "Universal Central School achievements",
    "SKK Olympiad winners Mahabubnagar",
    "Abacus champions Mahabubnagar",
  ],
  image: {
    url: "/achievements/skk-olympiad.jpg",
    width: 1280,
    height: 720,
    alt: "Universal Central School students recognized at the SKK International Olympiad",
  },
});

export default function AchievementsPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            type: "CollectionPage",
            name: "Student Achievements — Universal Central School, Mahabubnagar",
            description:
              "Verified archive of academic, mathematics, quiz, and cultural honours by Universal Central School students.",
            path: "/achievements",
            image: "/achievements/skk-olympiad.jpg",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Achievements", path: "/achievements" },
          ]),
          buildAchievementsJsonLd(),
        ]}
      />
      <AchievementsClient />
    </>
  );
}
