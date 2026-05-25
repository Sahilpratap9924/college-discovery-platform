"use client";

import { useState, type FormEvent } from "react";
import { CollegeGrid } from "@/components/college/CollegeGrid";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import type { CollegeCardData } from "@/types";

const exams = ["JEE Main", "NEET", "CUET", "CLAT", "CAT", "Other"];

export default function PredictorPage() {
  const [exam, setExam] = useState(exams[0]);
  const [rank, setRank] = useState("1000");
  const [results, setResults] = useState<CollegeCardData[]>([]);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setExplanation(null);
    setResults([]);

    const parsedRank = Number(rank);
    if (!parsedRank || parsedRank < 1) {
      setError("Please enter a valid rank.");
      return;
    }

    setIsLoading(true);
    try {
      const query = new URLSearchParams({ exam, rank: String(parsedRank) });
      const res = await fetch(`/api/predictor?${query.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not generate recommendations.");
      } else {
        setResults(data.colleges ?? []);
        setExplanation(data.explanation ?? null);
      }
    } catch (err) {
      setError("Unable to fetch predictions. Try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <header>
        <h1 className="text-2xl font-bold">College Predictor</h1>
        <p className="text-sm text-gray-500">Enter your exam and rank to get recommended colleges from the dataset.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="bg-white border rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold">Your profile</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm text-gray-700">
              Exam
              <select value={exam} onChange={(e) => setExam(e.target.value)} className="mt-2 h-10 w-full rounded-md border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40">
                {exams.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm text-gray-700">
              Rank
              <input
                type="number"
                min="1"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                className="mt-2 h-10 w-full rounded-md border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              />
            </label>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Finding colleges…" : "Get recommendations"}
            </Button>
          </form>
        </div>

        <div className="space-y-4">
          {explanation && (
            <div className="bg-white border rounded-xl p-5 text-sm text-gray-700">
              {explanation}
            </div>
          )}

          <div className="bg-white border rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3">Recommended colleges</h2>
            {isLoading ? (
              <Skeleton className="h-72 w-full" />
            ) : results.length > 0 ? (
              <CollegeGrid colleges={results} loading={false} />
            ) : (
              <p className="text-gray-600">Submit your exam and rank to see college recommendations.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
