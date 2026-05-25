"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { CollegeGrid } from "@/components/college/CollegeGrid";
import { Skeleton } from "@/components/ui/Skeleton";
import { useSavedList } from "@/hooks/useSaved";

export default function SavedPage() {
  const { status } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login?callbackUrl=/saved");
  }, [status, router]);

  const { data, isLoading } = useSavedList();

  if (status !== "authenticated") {
    return (
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Skeleton className="h-8 w-40 mb-4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-4">
      <header>
        <h1 className="text-2xl font-bold">Saved colleges</h1>
        <p className="text-sm text-gray-500">{data?.colleges.length ?? 0} saved</p>
      </header>
      <CollegeGrid colleges={data?.colleges ?? []} loading={isLoading} />
    </div>
  );
}
