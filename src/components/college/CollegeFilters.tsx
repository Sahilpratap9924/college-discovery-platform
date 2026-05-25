"use client";

import { CollegeFiltersState } from "@/types";

const STATES = [
  "Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "West Bengal",
  "Uttar Pradesh", "Telangana", "Kerala", "Rajasthan", "Punjab",
  "Gujarat", "Jharkhand", "Uttarakhand", "Assam", "Puducherry",
];
const COURSE_TYPES = ["Engineering", "MBA", "MBBS", "B.Tech", "B.A.", "B.Com", "PGP"];

const inputCls = "h-9 px-2 rounded-md border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40";

export function CollegeFilters({
  filters,
  onChange,
  onReset,
}: {
  filters: CollegeFiltersState;
  onChange: (patch: Partial<CollegeFiltersState>) => void;
  onReset: () => void;
}) {
  return (
    <aside className="bg-white border rounded-xl p-4 space-y-3 text-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Filters</h2>
        <button onClick={onReset} className="text-xs text-brand-600 hover:underline">
          Reset
        </button>
      </div>

      <div className="space-y-1">
        <label className="text-xs text-gray-600">State</label>
        <select
          className={inputCls + " w-full"}
          value={filters.state}
          onChange={(e) => onChange({ state: e.target.value })}
        >
          <option value="">All states</option>
          {STATES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-xs text-gray-600">City</label>
        <input
          className={inputCls + " w-full"}
          value={filters.city}
          placeholder="e.g. Mumbai"
          onChange={(e) => onChange({ city: e.target.value })}
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs text-gray-600">Fees (₹/yr)</label>
        <div className="flex gap-2">
          <input
            type="number"
            min={0}
            placeholder="Min"
            className={inputCls + " w-1/2"}
            value={filters.minFees}
            onChange={(e) => onChange({ minFees: e.target.value })}
          />
          <input
            type="number"
            min={0}
            placeholder="Max"
            className={inputCls + " w-1/2"}
            value={filters.maxFees}
            onChange={(e) => onChange({ maxFees: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs text-gray-600">Min rating</label>
        <select
          className={inputCls + " w-full"}
          value={filters.minRating}
          onChange={(e) => onChange({ minRating: e.target.value })}
        >
          <option value="">Any</option>
          {[1, 2, 3, 4, 4.5].map((r) => (
            <option key={r} value={r}>{r}+</option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-xs text-gray-600">Course type</label>
        <select
          className={inputCls + " w-full"}
          value={filters.courseType}
          onChange={(e) => onChange({ courseType: e.target.value })}
        >
          <option value="">All</option>
          {COURSE_TYPES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="space-y-1 pt-2 border-t">
        <label className="text-xs text-gray-600">Sort</label>
        <div className="flex gap-2">
          <select
            className={inputCls + " w-1/2"}
            value={filters.sortBy}
            onChange={(e) => onChange({ sortBy: e.target.value as CollegeFiltersState["sortBy"] })}
          >
            <option value="rating">Rating</option>
            <option value="fees">Fees</option>
            <option value="name">Name</option>
          </select>
          <select
            className={inputCls + " w-1/2"}
            value={filters.sortOrder}
            onChange={(e) => onChange({ sortOrder: e.target.value as "asc" | "desc" })}
          >
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </select>
        </div>
      </div>
    </aside>
  );
}
