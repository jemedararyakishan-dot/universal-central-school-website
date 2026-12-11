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
  title: "Nursery, LKG & UKG Admission in Mahabubnagar | UCS",
  description:
    "Nursery, LKG, UKG and Class 1–7 admission at Universal Central School, a CBSE English medium school in Mahabubnagar. Mettugadda and Yenugonda campuses.",
  path: "/admissions",
  keywords: [
    "Universal Central School admissions",
    "School admissions in Mahabubnagar",
    "Nursery admission in Mahabubnagar",
    "LKG UKG admission Mahabubnagar",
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
