"use client";
// Settings > Start: which page Nifkit opens to (the root URL) and what the New Tab extension shows.
// The values are read by the inline script in src/app/(root)/page.tsx.
import { useEffect, useState, type ReactNode } from "react";
import { Select } from "@/components/ui/Select";
import { loadIndex } from "@/lib/palette";
import { TARGETS, setStart, useStart, type StartPrefs, type Target } from "@/lib/start";

type Ui = Record<string, string>;
type RowProps = { id: string; title: string; desc: ReactNode; children: ReactNode };

export const EXTENSION_ZIP = "/downloads/nifkit-new-tab.zip";
const SITE_URL = "https://nifkit.com/";

function TargetPicker({ ui, locale, which, Row }: { ui: Ui; locale: string; which: "open" | "newtab"; Row: (p: RowProps) => ReactNode }) {
  const prefs = useStart();
  const [tools, setTools] = useState<{ value: string; label: string }[] | null>(null);
  const toolKey = which === "open" ? "openTool" : "newtabTool";
  const value = prefs[which];
  const tool = prefs[toolKey];
  useEffect(() => {
    if (value !== "tool" || tools) return;
    loadIndex(locale)
      .then((ix) => setTools(ix.tools.map(([slug, , name]) => ({ value: slug, label: name })).sort((a, b) => a.label.localeCompare(b.label, locale))))
      .catch(() => {});
  }, [value, tools, locale]);
  const label = which === "open" ? ui.startOpenTo : ui.startNewTab;
  return (
    <Row id={`s-start-${which}`} title={label} desc={which === "open" ? ui.startOpenToDesc : ui.startNewTabDesc}>
      <div className="flex w-full flex-col gap-2 sm:w-[220px]">
        <Select
          size="sm"
          className="w-full"
          containerClassName="block w-full"
          value={value}
          aria-label={label}
          options={TARGETS.map((t) => ({ value: t, label: ui[`startT_${t}`] ?? t }))}
          onChange={(v) => setStart({ [which]: v as Target } as Partial<StartPrefs>)}
        />
        {value === "tool" && (
          <Select
            size="sm"
            className="w-full"
            containerClassName="block w-full"
            searchable
            value={tool}
            placeholder={ui.startPickTool}
            searchPlaceholder={ui.cmdSearch}
            aria-label={ui.startPickTool}
            options={tools ?? (tool ? [{ value: tool, label: tool }] : [])}
            onChange={(v) => setStart({ [toolKey]: v } as Partial<StartPrefs>)}
          />
        )}
      </div>
    </Row>
  );
}

export default function StartSettings({ ui, locale, Row }: { ui: Ui; locale: string; Row: (p: RowProps) => ReactNode }) {
  return (
    <>
      <TargetPicker ui={ui} locale={locale} which="open" Row={Row} />
      <TargetPicker ui={ui} locale={locale} which="newtab" Row={Row} />
    </>
  );
}
