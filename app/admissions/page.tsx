import type { Metadata } from "next";
import AdmissionsClient from "./AdmissionsClient";
import JsonLd from "@/components/JsonLd";
import {
  ADMISSIONS_FAQS,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "School Admissions in Mahabubnagar | Nursery to Grade VII",
  description:
    "Admissions open for Nursery, LKG, UKG, and Classes 1 to 7 (English Medium) at Universal Central School, Mahabubnagar — Mettugadda and Sri Rama Krishna Colony campuses.",
  path: "/admissions",
  keywords: [
    "Universal Central School admissions",
    "School admissions in Mahabubnagar",
    "Nursery admission Mahabubnagar",
    "English medium admission Mahabubnagar",
  ],
});

export default function AdmissionsPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            type: "WebPage",
            name: "Admissions — Universal Central School, Mahabubnagar",
            description:
              "Admissions steps, accepted grades (Nursery to Grade VII), and online enquiry form for Universal Central School in Mahabubnagar.",
            path: "/admissions",
            image: "/school.png",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Admissions", path: "/admissions" },
          ]),
          buildFaqJsonLd(ADMISSIONS_FAQS),
        ]}
      />
      <AdmissionsClient />
    </>
  );
}
