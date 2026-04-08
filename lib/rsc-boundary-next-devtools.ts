/**
 * Custom event dispatched from the Next.js Dev Tools menu so the in-app bridge
 * can trigger the same toggle as the floating RSC Boundary pill.
 *
 * @see https://github.com/foxted/rsc-boundary
 */
export const RSC_BOUNDARY_NEXT_DEVTOOLS_TOGGLE_EVENT =
  "rsc-boundary:toggle-from-next-devtools";

/** Matches `RSC_HIGHLIGHT_DATA_ATTR` in rsc-boundary (highlights only exist while toggled on). */
const RSC_HIGHLIGHT_SELECTOR = "[data-rsc-highlight]";

export function isRscBoundaryHighlightsActive(): boolean {
  if (typeof document === "undefined") return false;
  return document.querySelector(RSC_HIGHLIGHT_SELECTOR) !== null;
}
