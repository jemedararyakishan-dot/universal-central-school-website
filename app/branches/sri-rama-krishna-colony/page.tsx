import type { Metadata } from "next";
import BranchPage from "@/components/BranchPage";
import { BRANCHES, buildPageMetadata } from "@/lib/seo";

const branch = BRANCHES[1];
const description =
  "Universal Central School Sri Rama Krishna Colony (Yenugonda), Mahabubnagar: CBSE, English medium, Nursery to Class 7. Timings, map, phone +91 78423 83082.";

export const metadata: Metadata = buildPageMetadata({
  title: "UCS Sri Rama Krishna Colony (Yenugonda) | CBSE School",
  description,
  path: branch.pagePath,
  keywords: [
    "Universal Central School Yenugonda",
    "CBSE school Yenugonda Mahabubnagar",
    "Sri Rama Krishna Colony school Mahabubnagar",
    "School near Yenugonda",
  ],
});

export default function YenugondaBranchPage() {
  return <BranchPage
      branch={branch}
      placeName="Yenugonda"
      headingName="Sri Rama Krishna Colony, Yenugonda"
      description={description}
    />;
}
