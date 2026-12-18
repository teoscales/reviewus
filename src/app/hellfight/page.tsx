import {
  BusinessReviewPage,
  businessPageMetadata,
} from "@/components/BusinessReviewPage";

export const dynamic = "force-dynamic";

export const metadata = businessPageMetadata("hellfight");

export default function HellfightReviewPage() {
  return <BusinessReviewPage slug="hellfight" />;
}
