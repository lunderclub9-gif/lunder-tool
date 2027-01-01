import type { ReactNode } from "react";
import { Github } from "@/components/icons";
import { SITE } from "@/lib/site";

export type FeedbackUi = { contactGithub: string };
export type Kind = "idea" | "bug" | "praise" | "other";

/**
 * A transparent link to this fork's public source repository.
 * No message is sent to the upstream owner's API or any third-party feedback server.
 */
export default function Feedback({
  ui,
  variant = "footer",
  label,
  className,
  children,
}: {
  ui: FeedbackUi;
  locale: string;
  tool?: { slug: string; name: string };
  variant?: "footer" | "tool" | "link";
  kind?: Kind;
  label?: string;
  className?: string;
  children?: ReactNode;
}) {
  const content = children ?? label ?? ui.contactGithub;
  const style = className ?? (variant === "footer"
    ? "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface-card px-2.5 text-xs font-medium text-text-primary shadow-xs transition-colors hover:border-border-hover focus-visible:shadow-focus focus-visible:outline-none"
    : "inline-flex items-center gap-1.5 rounded-md text-[12px] font-medium text-text-secondary underline-offset-2 transition-colors hover:text-text-primary hover:underline focus-visible:shadow-focus focus-visible:outline-none touch:min-h-11");

  return (
    <a href={SITE.repo} target="_blank" rel="noopener noreferrer" className={style}>
      {variant !== "link" && <Github size={14} aria-hidden="true" />}
      {content}
    </a>
  );
}
