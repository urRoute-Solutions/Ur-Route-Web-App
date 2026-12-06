import { type NextRequest } from "next/server";
import { ok, handleError } from "@/lib/http";
import { NotFoundError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import { tripRepository } from "@/repositories/trip.repository";

export const runtime = "nodejs";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const trip = await tripRepository.findByIdWithDetails(id);
    if (!trip) throw new NotFoundError("Trip");

    const [grouped, recentReviews] = await Promise.all([
      prisma.review.groupBy({
        by: ["rating"],
        where: { operatorId: trip.operator.id },
        _count: { rating: true },
      }),
      prisma.review.findMany({
        where: { operatorId: trip.operator.id },
        orderBy: { createdAt: "desc" },
        take: 6,
        select: {
          id: true,
          rating: true,
          comment: true,
          createdAt: true,
          user: { select: { fullName: true } },
        },
      }),
    ]);

    const distribution: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let totalCount = 0;
    let weightedSum = 0;
    for (const row of grouped) {
      const r = Math.min(5, Math.max(1, row.rating)) as 1 | 2 | 3 | 4 | 5;
      distribution[r] += row._count.rating;
      totalCount += row._count.rating;
      weightedSum += r * row._count.rating;
    }

    const averageRating =
      totalCount > 0 ? Number((weightedSum / totalCount).toFixed(1)) : trip.operator.rating;

    return ok({
      trip,
      reviewSummary: {
        averageRating,
        totalCount,
        distribution,
        recent: recentReviews.map((r) => ({
          id: r.id,
          rating: r.rating,
          comment: r.comment,
          createdAt: r.createdAt.toISOString(),
          authorName: r.user.fullName,
        })),
      },
    });
  } catch (error) {
    return handleError(error);
  }
}
