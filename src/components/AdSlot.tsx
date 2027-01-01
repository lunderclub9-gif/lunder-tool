type AdSlotProps = {
  /** Placement key used for reporting and future slot configuration. */
  placement: "home-inline" | "category-inline" | "tool-below";
  /** Exact display/native-banner snippet copied from the approved Adsterra publisher dashboard. */
  code?: string;
  /** Fixed frame height matching the ad unit generated in Adsterra. */
  height: number;
};

/**
 * An isolated, lazy-loaded display-ad slot.
 *
 * The ad code is supplied only through build-time NEXT_PUBLIC_ADSTERRA_* variables.
 * It is intentionally rendered in a sandboxed iframe so an ad script cannot rewrite
 * the Lunder Tools document or interfere with the tool UI. No slot is rendered until
 * a real publisher code is configured.
 */
export default function AdSlot({ placement, code, height }: AdSlotProps) {
  const snippet = code?.trim();
  if (!snippet) return null;

  const srcDoc = [
    "<!doctype html>",
    '<html lang="en"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    "<style>html,body{margin:0;padding:0;width:100%;min-height:100%;overflow:hidden;background:transparent}body{display:flex;align-items:center;justify-content:center}*{box-sizing:border-box}</style>",
    "</head><body>",
    snippet,
    "</body></html>",
  ].join("");

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      className="zen-hide my-8 flex w-full justify-center overflow-hidden"
    >
      <iframe
        title="Advertisement"
        srcDoc={srcDoc}
        sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
        referrerPolicy="strict-origin-when-cross-origin"
        loading="lazy"
        scrolling="no"
        style={{ width: "100%", maxWidth: 970, height, border: 0, overflow: "hidden" }}
      />
    </aside>
  );
}
