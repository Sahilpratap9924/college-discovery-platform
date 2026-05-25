"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck, MapPin, BarChart3 } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { RatingStars } from "@/components/ui/RatingStars";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { CollegeCardData } from "@/types";
import { useToggleSave } from "@/hooks/useSaved";
import { useCompare } from "@/hooks/useCompare";

export function CollegeCard({ c, saved }: { c: CollegeCardData; saved: boolean }) {
  const toggle = useToggleSave();
  const compare = useCompare();
  const inCompare = compare.ids.includes(c.id);
  return (
    <div className="bg-white rounded-xl border overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <Link href={`/colleges/${c.id}`} className="relative aspect-video bg-gray-100 block">
        {c.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.imageUrl} alt={c.name} className="w-full h-full object-cover" loading="lazy" />
        ) : null}
      </Link>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/colleges/${c.id}`} className="font-semibold leading-snug hover:text-brand-600">
            {c.name}
          </Link>
          <button
            aria-label={saved ? "Unsave" : "Save"}
            onClick={() => toggle.mutate(c.id)}
            disabled={toggle.isPending}
            className="text-gray-400 hover:text-brand-600 shrink-0"
          >
            {saved ? <BookmarkCheck className="text-brand-600" /> : <Bookmark />}
          </button>
        </div>
        <div className="text-xs text-gray-500 inline-flex items-center gap-1">
          <MapPin size={12} /> {c.location}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge>{c.type === "public" ? "Public" : "Private"}</Badge>
          {c.topCourse && <Badge className="bg-gray-100 text-gray-700">{c.topCourse}</Badge>}
        </div>
        <div className="flex items-center justify-between mt-1">
          <RatingStars rating={c.rating} />
          <span className="text-sm font-semibold">{formatINR(c.avgFees)}<span className="text-xs font-normal text-gray-500">/yr</span></span>
        </div>
        <div className="mt-2 flex gap-2">
          <Link href={`/colleges/${c.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">View</Button>
          </Link>
          <Button
            size="sm"
            variant={inCompare ? "secondary" : "outline"}
            onClick={() => (inCompare ? compare.remove(c.id) : compare.add(c.id))}
            disabled={!inCompare && compare.full}
            title={!inCompare && compare.full ? `Max ${compare.max} colleges` : ""}
          >
            <BarChart3 size={14} /> {inCompare ? "Added" : "Compare"}
          </Button>
        </div>
      </div>
    </div>
  );
}
