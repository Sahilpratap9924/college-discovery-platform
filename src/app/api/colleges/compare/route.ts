import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const raw = url.searchParams.get("ids") ?? "";
  const ids = raw.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3);
  if (ids.length < 1) return NextResponse.json({ error: "ids required" }, { status: 400 });
  const colleges = await prisma.college.findMany({
    where: { id: { in: ids } },
    include: {
      courses: { select: { name: true, duration: true, fees: true } },
      recruiters: { select: { name: true } },
    },
  });
  // preserve query order
  const ordered = ids.map((id) => colleges.find((c) => c.id === id)).filter(Boolean);
  return NextResponse.json({ colleges: ordered });
}
