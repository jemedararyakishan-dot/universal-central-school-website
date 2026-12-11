import type { Metadata } from "next";
import BranchPage from "@/components/BranchPage";
import { BRANCHES, buildPageMetadata } from "@/lib/seo";

const branch = BRANCHES[0];
const description =
  "Universal Central School Mettugadda, Mahabubnagar: CBSE, English medium, Nursery to Class 7 since 1994. Address, timings, map and phone +91 98482 28013.";

export const metadata: Metadata = buildPageMetadata({
  title: "UCS Mettugadda | CBSE School near Mettugadda, Mahabubnagar",
  description,
  path: branch.pagePath,
  keywords: [
    "Universal Central School Mettugadda",
    "CBSE school Mettugadda Mahabubnagar",
    "school near Teachers Colony Road Mahabubnagar",
    "School near Mettugadda",
  ],
});

export default function MettugaddaBranchPage() {
  return <BranchPage branch={branch} placeName="Mettugadda" description={description} />;
}
