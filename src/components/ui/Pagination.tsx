"use client";
import { cn } from "@/lib/utils";

export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
}) {
  if (totalPages <= 1) return null;
  const pages: (number | "…")[] = [];
  const push = (v: number | "…") => pages.push(v);
  const window = 1;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - window && i <= page + window)) push(i);
    else if (pages[pages.length - 1] !== "…") push("…");
  }
  return (
    <div className="flex items-center justify-center gap-1 mt-6">
      <button
        className="px-3 py-1.5 text-sm rounded border disabled:opacity-50"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
      >
        Prev
      </button>
      {pages.map((p, i) =>
        p === "…" ? (
          <span key={i} className="px-2 text-gray-400">
            …
          </span>
        ) : (
          <button
            key={i}
            onClick={() => onChange(p)}
            className={cn(
              "px-3 py-1.5 text-sm rounded border",
              p === page ? "bg-brand-600 text-white border-brand-600" : "hover:bg-gray-50",
            )}
          >
            {p}
          </button>
        ),
      )}
      <button
        className="px-3 py-1.5 text-sm rounded border disabled:opacity-50"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
      >
        Next
      </button>
    </div>
  );
}
