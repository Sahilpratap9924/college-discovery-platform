"use client";

import { Skeleton } from "@/components/ui/Skeleton";
import type { CollegeCardData } from "@/types";
import { CollegeCard } from "./CollegeCard";
import { useSavedIds } from "@/hooks/useSaved";

export function CollegeGrid({
  colleges,
  loading,
  onClear,
}: {
  colleges: CollegeCardData[];
  loading: boolean;
  onClear?: () => void;
}) {
  const savedIds = useSavedIds();

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl border p-4 space-y-3">
            <Skeleton className="aspect-video w-full" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        ))}
      </div>
    );
  }
  if (colleges.length === 0) {
    return (
      <div className="text-center py-16 bg-white border rounded-xl">
        <p className="text-gray-600">No colleges match your filters.</p>
        {onClear && (
          <button
            onClick={onClear}
            className="mt-3 text-sm text-brand-600 hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>
    );
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {colleges.map((c) => (
        <CollegeCard key={c.id} c={c} saved={savedIds.has(c.id)} />
      ))}
    </div>
  );
}
