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
  title: "Contact Us | Mettugadda & Sri Ramakrishna Colony, Mahabubnagar",
  description:
    "Contact Universal Central School in Mahabubnagar, Telangana. Campus locations at Mettugadda and Sri Ramakrishna Colony (Yenugonda), telephone +91 9848228013 & +91 7842383082, and Google Maps directions.",
  path: "/contact",
  keywords: [
    "Universal Central School phone number",
    "Universal Central School Mettugadda address",
    "Universal Central School Sri Ramakrishna Colony Yenugonda",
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
