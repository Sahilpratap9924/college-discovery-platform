"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CollegeFilters } from "@/components/college/CollegeFilters";
import { CollegeGrid } from "@/components/college/CollegeGrid";
import { CollegeSearch } from "@/components/college/CollegeSearch";
import { Pagination } from "@/components/ui/Pagination";
import { useColleges } from "@/hooks/useColleges";
import type { CollegeFiltersState } from "@/types";

const defaults: CollegeFiltersState = {
  search: "", state: "", city: "", minFees: "", maxFees: "",
  minRating: "", courseType: "", sortBy: "rating", sortOrder: "desc",
};

function fromParams(sp: URLSearchParams): { filters: CollegeFiltersState; page: number } {
  return {
    page: Math.max(1, parseInt(sp.get("page") ?? "1", 10) || 1),
    filters: {
      search: sp.get("search") ?? "",
      state: sp.get("state") ?? "",
      city: sp.get("city") ?? "",
      minFees: sp.get("minFees") ?? "",
      maxFees: sp.get("maxFees") ?? "",
      minRating: sp.get("minRating") ?? "",
      courseType: sp.get("courseType") ?? "",
      sortBy: (sp.get("sortBy") as CollegeFiltersState["sortBy"]) ?? "rating",
      sortOrder: (sp.get("sortOrder") as "asc" | "desc") ?? "desc",
    },
  };
}

export default function CollegesPage() {
  const router = useRouter();
  const [filters, setFilters] = useState<CollegeFiltersState>(defaults);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = fromParams(params);
    setFilters(initial.filters);
    setPage(initial.page);
  }, []);

  // sync to URL
  useEffect(() => {
    const p = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v) p.set(k, String(v)); });
    if (page > 1) p.set("page", String(page));
    const qs = p.toString();
    router.replace(qs ? `/colleges?${qs}` : "/colleges", { scroll: false });
  }, [filters, page, router]);

  const patch = useCallback((upd: Partial<CollegeFiltersState>) => {
    setFilters((cur) => ({ ...cur, ...upd }));
    setPage(1);
  }, []);

  const reset = useCallback(() => { setFilters(defaults); setPage(1); }, []);

  const { data, isLoading, isError } = useColleges(filters, page);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <header className="mb-5">
        <h1 className="text-2xl font-bold">Discover Colleges</h1>
        <p className="text-sm text-gray-500">Search, filter, and compare {data?.total ?? "…"} colleges.</p>
      </header>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        <CollegeFilters filters={filters} onChange={patch} onReset={reset} />

        <div className="space-y-4">
          <CollegeSearch value={filters.search} onChange={(v) => patch({ search: v })} />

          {isError ? (
            <div className="bg-white border rounded-xl p-6 text-sm text-red-600">
              Something went wrong loading colleges.
            </div>
          ) : (
            <>
              <CollegeGrid colleges={data?.colleges ?? []} loading={isLoading} onClear={reset} />
              <Pagination page={page} totalPages={data?.totalPages ?? 1} onChange={setPage} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
