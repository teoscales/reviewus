import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  deleteReview,
  listReviews,
  reviewStats,
  type Review,
} from "@/lib/reviews-store";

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

export async function DELETE(request: Request) {
  const session = getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  }

  let body: { id?: string };
  try {
    body = (await request.json()) as { id?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const id = (body.id ?? "").trim();
  if (!id) {
    return NextResponse.json({ error: "Need a review id" }, { status: 400 });
  }

  const existing = (await listReviews()).find((review) => review.id === id);
  if (!existing) {
    return NextResponse.json({ error: "Review not found" }, { status: 404 });
  }
  if (existing.business_slug.toLowerCase() !== session.businessSlug) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await deleteReview(id);
  return NextResponse.json({ ok: true });
}
