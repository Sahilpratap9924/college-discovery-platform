"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";

export default function DiscussionDetailPage() {
  const params = useParams();
  const discussionId = params?.id;
  const { data: session, status } = useSession();
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["discussion", discussionId],
    queryFn: async () => {
      const res = await fetch(`/api/discussions/${discussionId}`);
      if (!res.ok) throw new Error("Discussion not found");
      return res.json();
    },
    enabled: Boolean(discussionId),
  });

  const postAnswer = useMutation({
    mutationFn: async () => {
      const res = await fetch(`/api/discussions/${discussionId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: answer }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to submit answer");
      return data;
    },
    onSuccess: () => {
      if (discussionId) {
        queryClient.invalidateQueries({ queryKey: ["discussion", discussionId] });
      }
      setAnswer("");
      setFeedback("Answer submitted successfully.");
    },
    onError: (error) => {
      setFeedback(error instanceof Error ? error.message : "Unable to submit answer.");
    },
  });

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFeedback(null);
    if (status !== "authenticated") {
      setFeedback("Please login to answer.");
      return;
    }
    if (answer.trim().length < 2) {
      setFeedback("Answer must be at least 2 characters.");
      return;
    }
    postAnswer.mutate();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center gap-3 text-sm text-gray-500">
        <Link href="/discussions" className="text-brand-600 hover:underline">
          ← Back to discussions
        </Link>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : isError ? (
        <div className="bg-white border rounded-xl p-6 text-sm text-red-600">Unable to load discussion.</div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white border rounded-xl p-6">
            <h1 className="text-2xl font-bold">{data.discussion.title}</h1>
            <p className="mt-3 text-sm text-gray-600">Asked by {data.discussion.authorName} · {new Date(data.discussion.createdAt).toLocaleDateString()}</p>
            <div className="mt-5 space-y-4 text-gray-700 whitespace-pre-wrap">{data.discussion.body}</div>
          </div>

          <div className="bg-white border rounded-xl p-6">
            <h2 className="text-lg font-semibold">Answers</h2>
            {data.discussion.answers.length === 0 ? (
              <p className="mt-3 text-sm text-gray-600">No answers yet. Be the first to respond.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {data.discussion.answers.map((item: any) => (
                  <div key={item.id} className="rounded-xl border bg-gray-50 p-4">
                    <p className="text-gray-800 whitespace-pre-wrap">{item.body}</p>
                    <p className="mt-3 text-xs text-gray-500">
                      {item.authorName} · {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border rounded-xl p-6">
            <h2 className="text-lg font-semibold">Add an answer</h2>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <label className="block text-sm text-gray-700">
                Your answer
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="mt-2 min-h-[140px] w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40"
                  placeholder="Share your insights or suggestions."
                />
              </label>
              {feedback && <p className="text-xs text-red-600">{feedback}</p>}
              <Button type="submit" disabled={postAnswer.status === "pending"} className="w-full">
                {postAnswer.status === "pending" ? "Submitting…" : "Submit answer"}
              </Button>
              {status !== "authenticated" && (
                <p className="text-sm text-gray-500">
                  <Link href="/login?callbackUrl=/discussions" className="text-brand-600 hover:underline">
                    Login
                  </Link>{" "}
                  to answer this question.
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
