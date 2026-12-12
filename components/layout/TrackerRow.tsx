import { THIS_TRACKER, TRACKERS } from "@/lib/site";

// The bar at the very top of the masthead that links the four trackers (ME, Europe, Cyber, Unveiling) to each other, as the other three
// sites' mastheads do. This site's own tab is filled (ink background) and marked aria-current="true"; the others are plain links to the
// sibling's address. A server component: it needs no script, so it adds nothing to the page's weight.

const TAB = "flex items-center whitespace-nowrap border-r border-line px-3 py-[10px] no-underline md:px-4";

export function TrackerRow() {
  return (
    <nav aria-label="Trackers" className="mb-[10px] flex items-stretch overflow-x-auto border-b border-line font-sans text-[11px] font-semibold uppercase tracking-[0.16em] [scrollbar-width:none] md:text-[12px] [&::-webkit-scrollbar]:hidden">
      {TRACKERS.map((t) =>
        t.id === THIS_TRACKER ? (
          <a key={t.id} href={t.href} aria-current="true" className={`${TAB} bg-fg text-bg hover:text-bg`}>{t.label}</a>
        ) : (
          <a key={t.id} href={t.href} className={`${TAB} text-fg hover:bg-deep hover:text-fg`}>{t.label}</a>
        ),
      )}
    </nav>
  );
}
