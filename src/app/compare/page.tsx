"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CompareTable } from "@/components/college/CompareTable";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCompare } from "@/hooks/useCompare";

type Resp = {
  colleges: {
    id: string;
    name: string;
    location: string;
    type: string;
    rating: number;
    avgFees: number;
    avgPackage: number | null;
    imageUrl: string | null;
    courses: { name: string; duration: number; fees: number }[];
  }[];
};

export default function ComparePage() {
  const compare = useCompare();
  const [urlIds, setUrlIds] = useState<string | null>(null);

  useEffect(() => {
    setUrlIds(new URLSearchParams(window.location.search).get("ids"));
  }, []);

  // Apply URL ids on first load (overrides local storage)
  useEffect(() => {
    if (!compare.ready || urlIds === null) return;
    if (urlIds) {
      const ids = urlIds.split(",").map((s) => s.trim()).filter(Boolean);
      if (ids.length) compare.setAll(ids);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compare.ready, urlIds]);

  const idsKey = compare.ids.join(",");
  const { data, isLoading, isError } = useQuery<Resp>({
    queryKey: ["compare", idsKey],
    queryFn: async () => {
      if (!idsKey) return { colleges: [] };
      const res = await fetch(`/api/colleges/compare?ids=${idsKey}`);
      if (!res.ok) throw new Error("failed");
      return res.json();
    },
    enabled: compare.ready,
  });

  // silently drop ids that no longer exist
  useEffect(() => {
    if (!data) return;
    const existing = new Set(data.colleges.map((c) => c.id));
    if (compare.ids.some((id) => !existing.has(id))) {
      compare.setAll(compare.ids.filter((id) => existing.has(id)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const shareUrl =
    typeof window !== "undefined" && compare.ids.length
      ? `${window.location.origin}/compare?ids=${compare.ids.join(",")}`
      : "";

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-4">
      <header className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Compare colleges</h1>
          <p className="text-sm text-gray-500">
            {compare.ids.length}/{compare.max} selected
            {compare.full && " · max reached"}
          </p>
        </div>
        <div className="flex gap-2">
          {shareUrl && (
            <Button
              variant="outline"
              onClick={() => {
                navigator.clipboard.writeText(shareUrl);
              }}
            >
              Copy share link
            </Button>
          )}
          {compare.ids.length > 0 && (
            <Button variant="ghost" onClick={compare.clear}>Clear all</Button>
          )}
        </div>
      </header>

      {compare.ids.length === 0 ? (
        <div className="bg-white border rounded-xl p-8 text-center">
          <p className="text-gray-600">No colleges selected for comparison.</p>
          <Link href="/colleges" className="text-brand-600 hover:underline text-sm mt-2 inline-block">
            Browse colleges →
          </Link>
        </div>
      ) : isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : isError ? (
        <div className="bg-white border rounded-xl p-6 text-sm text-red-600">Failed to load.</div>
      ) : (
        <CompareTable colleges={data?.colleges ?? []} onRemove={compare.remove} />
      )}
    </div>
  );
}
