"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { GraduationCap, BookmarkCheck, BarChart3, LogIn, LogOut } from "lucide-react";

export function Navbar() {
  const { data: session, status } = useSession();
  return (
    <header className="bg-white border-b sticky top-0 z-30">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-14">
        <Link href="/colleges" className="flex items-center gap-2 font-semibold text-brand-600">
          <GraduationCap size={22} /> CollegeFinder
        </Link>
        <nav className="flex items-center gap-1 sm:gap-3 text-sm">
          <Link className="px-2 py-1 hover:text-brand-600" href="/colleges">Colleges</Link>
          <Link className="px-2 py-1 hover:text-brand-600" href="/predictor">Predictor</Link>
          <Link className="px-2 py-1 hover:text-brand-600" href="/discussions">Discussions</Link>
          <Link className="px-2 py-1 hover:text-brand-600 inline-flex items-center gap-1" href="/compare">
            <BarChart3 size={16} /> Compare
          </Link>
          <Link className="px-2 py-1 hover:text-brand-600 inline-flex items-center gap-1" href="/saved">
            <BookmarkCheck size={16} /> Saved
          </Link>
          {status === "authenticated" ? (
            <button
              onClick={() => signOut({ callbackUrl: "/colleges" })}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border hover:bg-gray-50"
            >
              <LogOut size={14} /> {session.user?.email?.split("@")[0]}
            </button>
          ) : (
            <Link href="/login" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-brand-600 text-white hover:bg-brand-700">
              <LogIn size={14} /> Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
