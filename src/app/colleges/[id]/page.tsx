"use client";

import { useQuery } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { CollegeDetailView } from "@/components/college/CollegeDetail";
import { Skeleton } from "@/components/ui/Skeleton";
import type { CollegeDetail } from "@/types";

export default function CollegeDetailPage({ params }: { params: { id: string } }) {
  const { data, isLoading, error } = useQuery<{ college: CollegeDetail }>({
    queryKey: ["college", params.id],
    queryFn: async () => {
      const res = await fetch(`/api/colleges/${params.id}`);
      if (res.status === 404) throw new Error("not_found");
      if (!res.ok) throw new Error("failed");
      return res.json();
    },
  });

  if (error?.message === "not_found") notFound();

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
        <Skeleton className="h-56 w-full" />
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }
  if (!data) return null;
  return <CollegeDetailView college={data.college} />;
}
