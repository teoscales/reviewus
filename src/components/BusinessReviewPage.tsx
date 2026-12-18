import { notFound } from "next/navigation";
import { ReviewGate } from "@/components/ReviewGate";
import { getBusiness } from "@/lib/businesses";

export function businessPageMetadata(slug: string) {
  const business = getBusiness(slug);
  if (!business) return { title: "Not found" };
  const headline =
    business.copy?.cs?.rateExperience ||
    business.copy?.en?.rateExperience ||
    business.tagline ||
    `Rate your experience at ${business.name}.`;
  return {
    title: `Rate ${business.name}`,
    description: headline,
  };
}

export function BusinessReviewPage({ slug }: { slug: string }) {
  const business = getBusiness(slug);
  if (!business) notFound();

  return (
    <ReviewGate
      slug={business.slug}
      businessName={business.name}
      tagline={business.tagline}
      logoSrc={business.logoSrc}
      logoFallbackSrc={business.logoFallbackSrc}
      googleReviewLink={business.googleReviewLink}
      socialLinks={business.socialLinks}
      theme={business.theme}
      copy={business.copy}
    />
  );
}
