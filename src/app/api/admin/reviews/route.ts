import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { listReviews, reviewStats, type Review } from "@/lib/reviews-store";

export async function GET() {
  const session = getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  }

  const all = await listReviews();
  const reviews = all.filter(
    (review: Review) => review.business_slug.toLowerCase() === session.businessSlug,
  );
  const stats = reviewStats(reviews);

  return NextResponse.json({
    businessSlug: session.businessSlug,
    stats,
    reviews,
  });
}
