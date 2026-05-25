import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const bodySchema = z.object({ 
  body: z.string().trim().min(2, "Answer must be at least 2 characters").max(2000, "Answer is too long") 
});

export async function GET(
  req: Request,
  { params }: { params: { discussionId: string } }
) {
  const { discussionId } = params;

  if (!discussionId) {
    return NextResponse.json({ error: "Discussion id missing" }, { status: 400 });
  }

  try {
    const discussion = await prisma.discussion.findUnique({
      where: { id: discussionId },
      include: {
        user: { select: { name: true, email: true } },
        answers: {
          orderBy: { createdAt: "asc" },
          include: { user: { select: { name: true, email: true } } },
        },
      },
    });

    if (!discussion) {
      return NextResponse.json({ error: "Discussion not found" }, { status: 404 });
    }

    return NextResponse.json({
      discussion: {
        id: discussion.id,
        title: discussion.title,
        body: discussion.body,
        authorName: discussion.user.name ?? discussion.user.email?.split("@")[0] ?? "Anonymous",
        answerCount: discussion.answers.length,
        createdAt: discussion.createdAt.toISOString(),
        answers: discussion.answers.map((answer) => ({
          id: answer.id,
          body: answer.body,
          authorName: answer.user.name ?? answer.user.email?.split("@")[0] ?? "Anonymous",
          createdAt: answer.createdAt.toISOString(),
        })),
      },
    });
  } catch (error) {
    console.error("Error fetching discussion:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(
  req: Request,
  { params }: { params: { discussionId: string } }
) {
  const { discussionId } = params;
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized. Please login to answer." }, { status: 401 });
  }

  if (!discussionId) {
    return NextResponse.json({ error: "Discussion id missing" }, { status: 400 });
  }

  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parsed = bodySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ 
        error: parsed.error.errors[0]?.message ?? "Invalid answer data" 
      }, { status: 400 });
    }

    const discussion = await prisma.discussion.findUnique({ where: { id: discussionId } });
    if (!discussion) {
      return NextResponse.json({ error: "Discussion not found" }, { status: 404 });
    }

    // Use a transaction to create the answer and update the discussion's updatedAt timestamp
    const [answer] = await prisma.$transaction([
      prisma.answer.create({
        data: {
          body: parsed.data.body,
          discussionId,
          userId: session.user.id,
        },
        include: { user: { select: { name: true, email: true } } },
      }),
      prisma.discussion.update({
        where: { id: discussionId },
        data: { updatedAt: new Date() },
      }),
    ]);

    return NextResponse.json({
      answer: {
        id: answer.id,
        body: answer.body,
        authorName: answer.user.name ?? answer.user.email?.split("@")[0] ?? "Anonymous",
        createdAt: answer.createdAt.toISOString(),
      },
    }, { status: 201 });
  } catch (error) {
    console.error("Error posting answer:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
