import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(_req: Request, { params }: { params: { collegeId: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!params.collegeId) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  await prisma.savedCollege.deleteMany({
    where: { userId: session.user.id, collegeId: params.collegeId },
  });
  return NextResponse.json({ success: true });
}
