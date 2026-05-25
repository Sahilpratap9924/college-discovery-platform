import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = params.id;
  if (!id || typeof id !== "string") {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  const college = await prisma.college.findUnique({
    where: { id },
    include: {
      courses: { select: { id: true, name: true, duration: true, fees: true, seats: true } },
      recruiters: { select: { id: true, name: true, logoUrl: true } },
      reviews: {
        orderBy: { createdAt: "desc" },
        take: 20,
        select: {
          id: true,
          rating: true,
          text: true,
          createdAt: true,
          user: { select: { name: true, image: true } },
        },
      },
    },
  });
  if (!college) return NextResponse.json({ error: "College not found" }, { status: 404 });
  return NextResponse.json({ college: { ...college, topCourse: college.courses[0]?.name ?? null } });
}
