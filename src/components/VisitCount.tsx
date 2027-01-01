"use client";

import { useEffect, useState } from "react";
import { Eye } from "@/components/icons";
import { getPrefs, KEYS } from "@/lib/prefs";

/** A private, on-device counter. No visit data is sent to any server. */
function countMine(slug: string): number {
  if (!getPrefs().recentTools) return 0;
  try {
    const all = JSON.parse(localStorage.getItem(KEYS.visits) || "{}") as Record<string, number>;
    const mark = `lunder-tools:visited:${slug}`;
    if (!sessionStorage.getItem(mark)) {
      sessionStorage.setItem(mark, "1");
      all[slug] = (Number(all[slug]) || 0) + 1;
      localStorage.setItem(KEYS.visits, JSON.stringify(all));
    }
    return Number(all[slug]) || 0;
  } catch {
    return 0;
  }
}

export default function VisitCount({ slug, locale, ui }: { slug: string; locale: string; ui: { mine: string; all: string } }) {
  const [mine, setMine] = useState(0);

  useEffect(() => {
    setMine(countMine(slug));
  }, [slug]);

  if (!mine) return null;
  return (
    <p data-visits="" className="flex items-center gap-1.5 text-[12px] tabular-nums text-text-secondary" title="Stored only in this browser">
      <Eye size={14} aria-hidden="true" />
      {ui.mine.replace("{n}", mine.toLocaleString(locale))}
    </p>
  );
}
