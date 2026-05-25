"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import type { DiscussionSummary } from "@/types";

export default function DiscussionsPage() {
  const { data: session, status } = useSession();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const { data, isLoading, isError } = useQuery<{ discussions: DiscussionSummary[] }>({
    queryKey: ["discussions"],
    queryFn: async () => {
      const res = await fetch("/api/discussions");
      if (!res.ok) throw new Error("Failed to load discussions");
      return res.json();
    },
  });

  const createDiscussion = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/discussions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to create discussion");
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["discussions"] });
      setTitle("");
      setBody("");
      setFeedback("Question posted successfully.");
    },
    onError: (error) => {
      setFeedback(error instanceof Error ? error.message : "Unable to submit question.");
    },
  });

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFeedback(null);
    if (status !== "authenticated") {
      setFeedback("Please login to ask a question.");
      return;
    }
    if (title.trim().length < 5) {
      setFeedback("Title must be at least 5 characters.");
      return;
    }
    if (body.trim().length < 10) {
      setFeedback("Details must be at least 10 characters.");
      return;
    }
    createDiscussion.mutate();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Discussions</h1>
        <p className="text-sm text-gray-500">Ask questions, answer the community, and browse college discussions.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Ask a question</h2>
                <p className="text-sm text-gray-500">Post a discussion and get answers from the community.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 mt-5">
              <label className="block text-sm text-gray-700">
                Title
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-2 h-10 w-full rounded-md border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40"
                  placeholder="What should I know about campus life?"
                />
              </label>
              <label className="block text-sm text-gray-700">
                Details
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="mt-2 min-h-[120px] w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40"
                  placeholder="Share your question and any context here."
                />
              </label>
              {feedback && <p className="text-xs text-red-600">{feedback}</p>}
              <Button type="submit" className="w-full" disabled={createDiscussion.status === "pending"}>
                {createDiscussion.status === "pending" ? "Posting…" : "Post question"}
              </Button>
              {status !== "authenticated" && (
                <p className="text-sm text-gray-500">
                  <Link href="/login?callbackUrl=/discussions" className="text-brand-600 hover:underline">
                    Login
                  </Link>{" "}
                  to participate.
                </p>
              )}
            </form>
          </div>

          <div className="bg-white border rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3">Recent discussions</h2>
            {isLoading ? (
              <Skeleton className="h-64 w-full" />
            ) : isError ? (
              <p className="text-sm text-red-600">Unable to load discussions.</p>
            ) : data?.discussions.length ? (
              <div className="space-y-4">
                {data.discussions.map((discussion) => (
                  <Link
                    key={discussion.id}
                    href={`/discussions/${discussion.id}`}
                    className="block rounded-xl border p-4 transition hover:border-brand-500/30 hover:bg-brand-50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold">{discussion.title}</h3>
                      <span className="text-xs text-gray-500">{discussion.answerCount} answers</span>
                    </div>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">{discussion.body}</p>
                    <p className="mt-3 text-xs text-gray-500">
                      asked by {discussion.authorName} · {new Date(discussion.createdAt).toLocaleDateString()}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-600">No discussions yet. Start the conversation!</p>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="bg-white border rounded-xl p-6">
            <h3 className="font-semibold">How it works</h3>
            <p className="mt-2 text-sm text-gray-600">
              Use discussions to ask fellow students about college admissions, campus life, fees, placements and more.
            </p>
          </div>

          <div className="bg-white border rounded-xl p-6">
            <h3 className="font-semibold">Need help?</h3>
            <p className="mt-2 text-sm text-gray-600">Post your question and check back later for answers from the community.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
