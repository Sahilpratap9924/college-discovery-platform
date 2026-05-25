import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const bodySchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(200, "Title is too long"),
  body: z.string().trim().min(10, "Description must be at least 10 characters").max(2000, "Description is too long"),
});

export async function GET() {
  const discussions = await prisma.discussion.findMany({
    orderBy: { updatedAt: "desc" },
    include: {
      user: { select: { name: true, email: true } },
      answers: { select: { id: true } },
    },
  });

  return NextResponse.json({
    discussions: discussions.map((discussion) => ({
      id: discussion.id,
      title: discussion.title,
      body: discussion.body,
      authorName: discussion.user.name ?? discussion.user.email?.split("@")[0] ?? "Anonymous",
      answerCount: discussion.answers.length,
      createdAt: discussion.createdAt.toISOString(),
    })),
  });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ 
      error: parsed.error.errors[0]?.message ?? "Invalid question data" 
    }, { status: 400 });
  }

  const discussion = await prisma.discussion.create({
    data: {
      title: parsed.data.title,
      body: parsed.data.body,
      userId: session.user.id,
    },
  });

  return NextResponse.json({
    discussion: {
      id: discussion.id,
      title: discussion.title,
      body: discussion.body,
      authorName: session.user.name ?? session.user.email?.split("@")[0] ?? "Anonymous",
      answerCount: 0,
      createdAt: discussion.createdAt.toISOString(),
    },
  }, { status: 201 });
}
