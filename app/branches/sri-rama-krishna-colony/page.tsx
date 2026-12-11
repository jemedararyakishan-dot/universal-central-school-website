import type { Metadata } from "next";
import BranchPage from "@/components/BranchPage";
import { BRANCHES, buildPageMetadata } from "@/lib/seo";

const branch = BRANCHES[1];
const description =
  "Universal Central School Yenugonda (Sri Rama Krishna Colony), Mahabubnagar: CBSE, English medium, Nursery to Class 7. Timings, map and phone +91 78423 83082.";

export const metadata: Metadata = buildPageMetadata({
  title: "Yenugonda Branch | CBSE School in Mahabubnagar",
  description,
  path: branch.pagePath,
  keywords: [
    "Universal Central School Yenugonda",
    "CBSE school Yenugonda Mahabubnagar",
    "Sri Rama Krishna Colony school Mahabubnagar",
  ],
});

export default function YenugondaBranchPage() {
  return <BranchPage branch={branch} placeName="Yenugonda" description={description} />;
}
