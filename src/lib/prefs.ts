"use client";
// User preferences for history features, stored only in this browser ("lunder-tools:prefs").
// Read with usePrefs() in components, or getPrefs() anywhere in client code.
import { useSyncExternalStore } from "react";

export type Prefs = {
  recentTools: boolean;
  recentFiles: boolean;
  keepCopies: boolean;
  /** Downloads: ask where to save each file (save dialog, or a rename prompt where there is none). */
  askSave: boolean;
  /** Downloads: keep the name, or add the tool name or today's date (src/lib/save-file.tsx). */
  fileNames: "original" | "tool" | "date";
  /** Reopen the files a tool had open when the page is reloaded (needs keepCopies; FileDrop in src/tools/kit.tsx). */
  restoreInputs: boolean;
};
export const DEFAULT_PREFS: Prefs = { recentTools: true, recentFiles: true, keepCopies: false, askSave: false, fileNames: "original", restoreInputs: false };

const KEY = "lunder-tools:prefs";
const EVENT = "lunder-tools:prefs";

/** Every localStorage key Lunder Tools itself writes (tools may add their own; "erase everything" clears the whole origin). */
export const KEYS = {
  prefs: KEY,
  theme: "theme",
  palette: "palette",
  recentTools: "toolkit:recent",
  visits: "lunder-tools:visits",
  recentQueries: "toolkit:recent-queries",
  favourites: "toolkit:favs",
  recentFiles: "lunder-tools:recent-files",
  start: "lunder-tools:start",
  startNote: "lunder-tools:start-note",
  startTodo: "lunder-tools:start-todo",
  startModes: "lunder-tools:start-modes",
  startClocks: "lunder-tools:start-clocks",
  startCountdowns: "lunder-tools:start-countdowns",
  startOneThing: "lunder-tools:start-onething",
  focusTimer: "lunder-tools:focus-timer",
  focusMix: "lunder-tools:focus-mix",
  bookmarks: "lunder-tools:bookmarks",
  lastPage: "lunder-tools:last",
  lang: "lunder-tools:lang",
  saveStrings: "lunder-tools:save-strings",
} as const;
// IndexedDB: "lunder-tools" (recent file copies) and "lunder-tools-start" (the Start page background image).

let cache: Prefs | null = null;
export function getPrefs(): Prefs {
  if (cache) return cache;
  try {
    cache = { ...DEFAULT_PREFS, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    cache = { ...DEFAULT_PREFS };
  }
  return cache!;
}

export function setPref<K extends keyof Prefs>(k: K, v: Prefs[K]) {
  const next = { ...getPrefs(), [k]: v };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  cache = next;
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  const on = () => {
    cache = null;
    cb();
  };
  window.addEventListener(EVENT, on);
  window.addEventListener("storage", on);
  return () => {
    window.removeEventListener(EVENT, on);
    window.removeEventListener("storage", on);
  };
}
export function usePrefs(): Prefs {
  return useSyncExternalStore(subscribe, getPrefs, () => DEFAULT_PREFS);
}
