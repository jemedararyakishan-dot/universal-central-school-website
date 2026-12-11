import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import JsonLd from "@/components/JsonLd";
import {
  CONTACT_FAQS,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact UCS | School near Mettugadda & Yenugonda",
  description:
    "Contact Universal Central School, Mahabubnagar: Mettugadda +91 98482 28013, Sri Rama Krishna Colony, Yenugonda +91 78423 83082. Open Mon–Sat 8–6.",
  path: "/contact",
  keywords: [
    "Universal Central School phone number",
    "Universal Central School Mettugadda address",
    "Universal Central School Sri Rama Krishna Colony Yenugonda",
    "School near Mettugadda",
    "School near Yenugonda",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            type: "ContactPage",
            name: "Contact Universal Central School — Mahabubnagar, Telangana",
            description:
              "Official contact details, campus branch locations, Google Maps links, and written enquiry form for Universal Central School in Mahabubnagar.",
            path: "/contact",
            image: "/school.png",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
          ]),
          buildFaqJsonLd(CONTACT_FAQS),
        ]}
      />
      <ContactClient />
    </>
  );
}
