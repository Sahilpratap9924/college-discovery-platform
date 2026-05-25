import { NextResponse } from "next/server";
import { z } from "zod";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const querySchema = z.object({
  exam: z.string().trim().min(1).max(100),
  rank: z.coerce.number().int().min(1).max(200000),
});

function examCourseKeywords(exam: string) {
  const normalized = exam.toLowerCase();
  if (normalized.includes("jee") || normalized.includes("cuet")) {
    return ["engineering", "technology", "b.tech", "btech", "computer science", "electronics"];
  }
  if (normalized.includes("neet")) {
    return ["medical", "mbbs", "nursing", "pharmacy", "dentistry"];
  }
  if (normalized.includes("clat") || normalized.includes("law")) {
    return ["law", "legal", "lawrence", "advocacy"];
  }
  if (normalized.includes("cat") || normalized.includes("management") || normalized.includes("mba")) {
    return ["management", "business", "mba", "bba", "commerce"];
  }
  return [];
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid predictor input" }, { status: 400 });
  }

  const { exam, rank } = parsed.data;
  const examKeywords = examCourseKeywords(exam);

  let ratingThreshold = 2.5;
  if (rank <= 5000) ratingThreshold = 4.0;
  else if (rank <= 20000) ratingThreshold = 3.5;
  else if (rank <= 50000) ratingThreshold = 3.0;

  const where: Prisma.CollegeWhereInput = {
    rating: { gte: ratingThreshold },
  };

  if (examKeywords.length) {
    where.courses = {
      some: {
        OR: examKeywords.map((keyword) => ({ name: { contains: keyword, mode: "insensitive" } })),
      },
    };
  }

  const orderBy: Prisma.CollegeOrderByWithRelationInput[] = [
    { rating: "desc" },
    { avgFees: "asc" },
  ];

  let rows = await prisma.college.findMany({
    where,
    orderBy,
    take: 6,
    select: {
      id: true,
      name: true,
      location: true,
      state: true,
      city: true,
      type: true,
      rating: true,
      avgFees: true,
      imageUrl: true,
      logoUrl: true,
      courses: { take: 1, select: { name: true } },
    },
  });

  if (rows.length === 0 && examKeywords.length) {
    delete where.courses;
    rows = await prisma.college.findMany({
      where,
      orderBy,
      take: 6,
      select: {
        id: true,
        name: true,
        location: true,
        state: true,
        city: true,
        type: true,
        rating: true,
        avgFees: true,
        imageUrl: true,
        logoUrl: true,
        courses: { take: 1, select: { name: true } },
      },
    });
  }

  const colleges = rows.map((college) => ({
    id: college.id,
    name: college.name,
    location: college.location,
    state: college.state,
    city: college.city,
    type: college.type,
    rating: college.rating,
    avgFees: college.avgFees,
    imageUrl: college.imageUrl,
    logoUrl: college.logoUrl,
    topCourse: college.courses[0]?.name ?? null,
  }));

  const explanation = `These recommendations are matched to your ${exam} rank of ${rank} by prioritizing high-rated colleges with affordable fees, with a focus on programs aligned to your exam.`;

  return NextResponse.json({ colleges, explanation });
}
