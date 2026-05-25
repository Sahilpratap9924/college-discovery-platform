"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { RatingStars } from "@/components/ui/RatingStars";

type CompareCollege = {
  id: string;
  name: string;
  location: string;
  type: string;
  rating: number;
  avgFees: number;
  avgPackage: number | null;
  imageUrl: string | null;
  courses: { name: string; duration: number; fees: number }[];
};

export function CompareTable({
  colleges,
  onRemove,
}: {
  colleges: CompareCollege[];
  onRemove: (id: string) => void;
}) {
  const rows: { label: string; render: (c: CompareCollege) => React.ReactNode }[] = [
    { label: "Location", render: (c) => c.location },
    { label: "Type", render: (c) => (c.type === "public" ? "Public" : "Private") },
    { label: "Fees / yr", render: (c) => formatINR(c.avgFees) },
    {
      label: "Avg placement",
      render: (c) => (c.avgPackage ? `${c.avgPackage} LPA` : "—"),
    },
    { label: "Rating", render: (c) => <RatingStars rating={c.rating} /> },
    {
      label: "Courses",
      render: (c) =>
        c.courses.length ? (
          <ul className="space-y-1">
            {c.courses.slice(0, 4).map((cs, i) => (
              <li key={i} className="text-xs text-gray-700">
                • {cs.name} <span className="text-gray-400">({cs.duration}y)</span>
              </li>
            ))}
          </ul>
        ) : (
          "—"
        ),
    },
  ];

  return (
    <div className="overflow-x-auto bg-white border rounded-xl">
      <table className="min-w-[640px] w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left p-3 bg-gray-50 w-40">Attribute</th>
            {colleges.map((c) => (
              <th key={c.id} className="p-3 text-left align-top">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/colleges/${c.id}`} className="font-semibold hover:text-brand-600">
                    {c.name}
                  </Link>
                  <button
                    onClick={() => onRemove(c.id)}
                    aria-label="Remove"
                    className="text-gray-400 hover:text-red-600"
                  >
                    <X size={16} />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b last:border-0 align-top">
              <td className="p-3 bg-gray-50 font-medium text-gray-600">{row.label}</td>
              {colleges.map((c) => (
                <td key={c.id} className="p-3">{row.render(c)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
