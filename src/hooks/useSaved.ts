"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import type { CollegeCardData } from "@/types";

export function useSavedList() {
  const { status } = useSession();
  return useQuery<{ colleges: CollegeCardData[] }>({
    queryKey: ["saved"],
    queryFn: async () => {
      const res = await fetch("/api/saved");
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    enabled: status === "authenticated",
  });
}

export function useSavedIds() {
  const { data } = useSavedList();
  return new Set((data?.colleges ?? []).map((c) => c.id));
}

export function useToggleSave() {
  const qc = useQueryClient();
  const { status } = useSession();
  const router = useRouter();
  return useMutation({
    mutationFn: async (collegeId: string) => {
      if (status !== "authenticated") {
        router.push(`/login?callbackUrl=${encodeURIComponent(window.location.pathname)}`);
        throw new Error("Not authenticated");
      }
      const res = await fetch("/api/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collegeId }),
      });
      if (!res.ok) throw new Error("Failed to toggle save");
      return res.json() as Promise<{ saved: boolean }>;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["saved"] }),
  });
}

export function useUnsave() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (collegeId: string) => {
      const res = await fetch(`/api/saved/${collegeId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["saved"] }),
  });
}
