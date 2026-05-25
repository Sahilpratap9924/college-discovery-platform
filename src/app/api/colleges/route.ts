import { NextResponse } from "next/server";
import { z } from "zod";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const querySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  search: z.string().trim().max(120).optional().default(""),
  state: z.string().trim().max(80).optional().default(""),
  city: z.string().trim().max(80).optional().default(""),
  minFees: z.coerce.number().int().min(0).optional(),
  maxFees: z.coerce.number().int().min(0).optional(),
  minRating: z.coerce.number().min(0).max(5).optional(),
  courseType: z.string().trim().max(80).optional().default(""),
  sortBy: z.enum(["rating", "fees", "name"]).default("rating"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export async function GET(req: Request) {
  const url = new URL(req.url);
  const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid query params" }, { status: 400 });
  }
  const q = parsed.data;
  const where: Prisma.CollegeWhereInput = {};
  if (q.search) where.name = { contains: q.search, mode: "insensitive" };
  if (q.state) where.state = { equals: q.state, mode: "insensitive" };
  if (q.city) where.city = { equals: q.city, mode: "insensitive" };
  if (q.minRating !== undefined) where.rating = { gte: q.minRating };
  if (q.minFees !== undefined || q.maxFees !== undefined) {
    where.avgFees = {
      ...(q.minFees !== undefined ? { gte: q.minFees } : {}),
      ...(q.maxFees !== undefined ? { lte: q.maxFees } : {}),
    };
  }
  if (q.courseType) {
    where.courses = { some: { name: { contains: q.courseType, mode: "insensitive" } } };
  }

  const orderBy: Prisma.CollegeOrderByWithRelationInput =
    q.sortBy === "fees" ? { avgFees: q.sortOrder } : q.sortBy === "name" ? { name: q.sortOrder } : { rating: q.sortOrder };

  const [total, rows] = await Promise.all([
    prisma.college.count({ where }),
    prisma.college.findMany({
      where,
      orderBy,
      skip: (q.page - 1) * q.limit,
      take: q.limit,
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
    }),
  ]);

  const colleges = rows.map((c) => ({
    id: c.id,
    name: c.name,
    location: c.location,
    state: c.state,
    city: c.city,
    type: c.type,
    rating: c.rating,
    avgFees: c.avgFees,
    imageUrl: c.imageUrl,
    logoUrl: c.logoUrl,
    topCourse: c.courses[0]?.name ?? null,
  }));

  return NextResponse.json({
    colleges,
    total,
    page: q.page,
    totalPages: Math.max(1, Math.ceil(total / q.limit)),
  });
}
