import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const saved = await prisma.savedCollege.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      college: {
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
      },
    },
  });
  const colleges = saved.map((s) => ({
    id: s.college.id,
    name: s.college.name,
    location: s.college.location,
    state: s.college.state,
    city: s.college.city,
    type: s.college.type,
    rating: s.college.rating,
    avgFees: s.college.avgFees,
    imageUrl: s.college.imageUrl,
    logoUrl: s.college.logoUrl,
    topCourse: s.college.courses[0]?.name ?? null,
  }));
  return NextResponse.json({ colleges });
}

const bodySchema = z.object({ collegeId: z.string().min(1).max(64) });

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const { collegeId } = parsed.data;

  const college = await prisma.college.findUnique({ where: { id: collegeId }, select: { id: true } });
  if (!college) return NextResponse.json({ error: "College not found" }, { status: 404 });

  const existing = await prisma.savedCollege.findUnique({
    where: { userId_collegeId: { userId: session.user.id, collegeId } },
  });
  if (existing) {
    await prisma.savedCollege.delete({ where: { id: existing.id } });
    return NextResponse.json({ saved: false });
  }
  await prisma.savedCollege.create({ data: { userId: session.user.id, collegeId } });
  return NextResponse.json({ saved: true });
}
