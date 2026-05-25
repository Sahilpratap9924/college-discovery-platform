"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "compare:ids";
const MAX = 3;

function read(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as unknown;
    if (!Array.isArray(arr)) return [];
    return arr.filter((v): v is string => typeof v === "string").slice(0, MAX);
  } catch {
    return [];
  }
}

export function useCompare() {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIds(read());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(KEY, JSON.stringify(ids));
  }, [ids, ready]);

  const add = useCallback((id: string) => {
    setIds((cur) => {
      if (cur.includes(id)) return cur;
      if (cur.length >= MAX) return cur;
      return [...cur, id];
    });
  }, []);

  const remove = useCallback((id: string) => {
    setIds((cur) => cur.filter((x) => x !== id));
  }, []);

  const setAll = useCallback((next: string[]) => {
    setIds(next.slice(0, MAX));
  }, []);

  const clear = useCallback(() => setIds([]), []);

  return { ids, add, remove, setAll, clear, full: ids.length >= MAX, ready, max: MAX };
}
