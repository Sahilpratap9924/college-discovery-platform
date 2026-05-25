"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark, BookmarkCheck, ExternalLink, MapPin } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RatingStars } from "@/components/ui/RatingStars";
import { useSavedIds, useToggleSave } from "@/hooks/useSaved";
import type { CollegeDetail } from "@/types";

type Tab = "overview" | "courses" | "placements" | "reviews";

export function CollegeDetailView({ college }: { college: CollegeDetail }) {
  const [tab, setTab] = useState<Tab>("overview");
  const saved = useSavedIds().has(college.id);
  const toggle = useToggleSave();
  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "courses", label: `Courses (${college.courses.length})` },
    { id: "placements", label: "Placements" },
    { id: "reviews", label: `Reviews (${college.reviews.length})` },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <Link href="/colleges" className="text-sm text-brand-600 hover:underline">← Back</Link>

      <div className="bg-white border rounded-xl overflow-hidden">
        {college.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={college.imageUrl} alt={college.name} className="w-full h-56 object-cover" />
        )}
        <div className="p-6 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <h1 className="text-2xl font-bold">{college.name}</h1>
              <p className="text-sm text-gray-500 mt-1 inline-flex items-center gap-1">
                <MapPin size={14} /> {college.location}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={saved ? "secondary" : "outline"}
                onClick={() => toggle.mutate(college.id)}
                disabled={toggle.isPending}
              >
                {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                {saved ? "Saved" : "Save"}
              </Button>
              {college.website && (
                <a href={college.website} target="_blank" rel="noreferrer">
                  <Button variant="outline">
                    <ExternalLink size={16} /> Website
                  </Button>
                </a>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <Badge>{college.type === "public" ? "Public" : "Private"}</Badge>
            {college.establishedYear && <Badge className="bg-gray-100 text-gray-700">Est. {college.establishedYear}</Badge>}
            <RatingStars rating={college.rating} />
            <span className="text-xs text-gray-500">({college.totalReviews} reviews)</span>
            <span className="text-sm font-medium ml-auto">{formatINR(college.avgFees)}/yr</span>
          </div>
        </div>
      </div>

      <div className="flex gap-1 border-b">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 text-sm border-b-2 -mb-px transition-colors ${
              tab === t.id ? "border-brand-600 text-brand-600" : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="bg-white border rounded-xl p-6">
          <h2 className="font-semibold mb-2">About</h2>
          <p className="text-sm text-gray-700 whitespace-pre-line">
            {college.description ?? "No description available."}
          </p>
        </div>
      )}

      {tab === "courses" && (
        <div className="bg-white border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-gray-600">
              <tr>
                <th className="p-3">Course</th>
                <th className="p-3">Duration</th>
                <th className="p-3">Fees / yr</th>
                <th className="p-3">Seats</th>
              </tr>
            </thead>
            <tbody>
              {college.courses.length === 0 && (
                <tr><td className="p-4 text-gray-500" colSpan={4}>No courses listed.</td></tr>
              )}
              {college.courses.map((c) => (
                <tr key={c.id} className="border-t">
                  <td className="p-3 font-medium">{c.name}</td>
                  <td className="p-3">{c.duration} yr</td>
                  <td className="p-3">{formatINR(c.fees)}</td>
                  <td className="p-3">{c.seats ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "placements" && (
        <div className="bg-white border rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Stat label="Avg package" value={college.avgPackage ? `${college.avgPackage} LPA` : "—"} />
            <Stat label="Highest package" value={college.highestPackage ? `${college.highestPackage} LPA` : "—"} />
            <Stat label="Placement %" value={college.placementPercent ? `${college.placementPercent}%` : "—"} />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Top recruiters</h3>
            <div className="flex flex-wrap gap-2">
              {college.recruiters.length === 0 && <span className="text-sm text-gray-500">No data.</span>}
              {college.recruiters.map((r) => (
                <Badge key={r.id} className="bg-gray-100 text-gray-700">{r.name}</Badge>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "reviews" && (
        <div className="space-y-3">
          {college.reviews.length === 0 ? (
            <div className="bg-white border rounded-xl p-6 text-sm text-gray-500">No reviews yet.</div>
          ) : (
            college.reviews.map((r) => (
              <div key={r.id} className="bg-white border rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{r.user.name ?? "Anonymous"}</span>
                  <span className="text-xs text-gray-500">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <RatingStars rating={r.rating} />
                <p className="text-sm text-gray-700 mt-2">{r.text}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border bg-gray-50 p-4">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-lg font-semibold mt-1">{value}</div>
    </div>
  );
}
