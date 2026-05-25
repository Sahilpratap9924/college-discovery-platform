"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { CollegeFiltersState, CollegesResponse } from "@/types";

function buildQS(filters: CollegeFiltersState, page: number, debouncedSearch: string) {
  const p = new URLSearchParams();
  p.set("page", String(page));
  p.set("limit", "10");
  if (debouncedSearch) p.set("search", debouncedSearch);
  if (filters.state) p.set("state", filters.state);
  if (filters.city) p.set("city", filters.city);
  if (filters.minFees) p.set("minFees", filters.minFees);
  if (filters.maxFees) p.set("maxFees", filters.maxFees);
  if (filters.minRating) p.set("minRating", filters.minRating);
  if (filters.courseType) p.set("courseType", filters.courseType);
  p.set("sortBy", filters.sortBy);
  p.set("sortOrder", filters.sortOrder);
  return p.toString();
}

export function useColleges(filters: CollegeFiltersState, page: number) {
  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(filters.search), 300);
    return () => clearTimeout(t);
  }, [filters.search]);

  const qs = buildQS(filters, page, debouncedSearch);
  return useQuery<CollegesResponse>({
    queryKey: ["colleges", qs],
    queryFn: async () => {
      const res = await fetch(`/api/colleges?${qs}`);
      if (!res.ok) throw new Error("Failed to load colleges");
      return res.json();
    },
    placeholderData: (prev) => prev,
  });
}
