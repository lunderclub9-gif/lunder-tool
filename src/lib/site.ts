import type { IconName } from "./tool-icons/types";

// Public identity for this independent, MIT-licensed fork.
// Update SITE.url when the final Pages domain is confirmed.
export const SITE = {
  name: "Lunder Tools",
  url: "https://lunder-tools.pages.dev",
  // Contact email is intentionally unset until the site owner supplies a working address.
  mail: null as readonly [string, string, string] | null,
  repo: "https://github.com/lunderclub9-gif/lunder-tool",
  social: [
    { name: "Lunder Tools on GitHub", href: "https://github.com/lunderclub9-gif/lunder-tool", icon: "Github" },
  ] as { name: string; href: string; icon: IconName }[],
};

// GitHub link to one tool's source file in this fork.
export const toolSourceUrl = (slug: string) => `${SITE.repo}/blob/main/src/tools/${slug}.tsx`;
