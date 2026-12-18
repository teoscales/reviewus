import {
  BusinessReviewPage,
  businessPageMetadata,
} from "@/components/BusinessReviewPage";

export const dynamic = "force-dynamic";

export const metadata = businessPageMetadata("test");

export default function TestReviewPage() {
  return <BusinessReviewPage slug="test" />;
}
