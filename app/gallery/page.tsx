import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";
import JsonLd from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Photo Gallery | Universal Central School, Mahabubnagar",
  description:
    "Photos of Universal Central School, a CBSE school in Mahabubnagar: classrooms, science and computer labs, assembly, activities and achievements.",
  path: "/gallery",
  keywords: [
    "Universal Central School photos",
    "Mahabubnagar school gallery",
    "UCS campus classrooms and science lab",
  ],
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            type: "ImageGallery",
            name: "Photo Gallery — Universal Central School, Mahabubnagar",
            description:
              "Visual photo archive of Universal Central School campus, classrooms, science and computer labs, activities, and achievements.",
            path: "/gallery",
            image: "/school.png",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ]),
        ]}
      />
      <GalleryClient />
    </>
  );
}
