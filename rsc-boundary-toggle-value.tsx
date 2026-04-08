import {
  isRscBoundaryHighlightsActive,
  RSC_BOUNDARY_NEXT_DEVTOOLS_TOGGLE_EVENT,
} from "./lib/rsc-boundary-next-devtools";

/**
 * No hooks: dev-indicator UI is rendered under Next.js's dev-overlay React root,
 * which uses a different React instance than the app — hooks would throw
 * "Invalid hook call". We sync label via DOM + events instead.
 */
export function RscBoundaryToggleValue() {
  return (
    <button
      type="button"
      ref={(el) => {
        if (!el) {
          return () => {};
        }
        const sync = () => {
          el.textContent = isRscBoundaryHighlightsActive() ? "On" : "Off";
        };
        const bump = () => {
          requestAnimationFrame(sync);
        };
        sync();
        window.addEventListener(RSC_BOUNDARY_NEXT_DEVTOOLS_TOGGLE_EVENT, bump);
        document.addEventListener("click", bump, true);
        return () => {
          window.removeEventListener(
            RSC_BOUNDARY_NEXT_DEVTOOLS_TOGGLE_EVENT,
            bump,
          );
          document.removeEventListener("click", bump, true);
        };
      }}
      onClick={(e) => {
        e.stopPropagation();
        window.dispatchEvent(new Event(RSC_BOUNDARY_NEXT_DEVTOOLS_TOGGLE_EVENT));
      }}
      style={{
        border: "none",
        background: "none",
        padding: 0,
        margin: 0,
        cursor: "pointer",
        font: "inherit",
        color: "inherit",
        textAlign: "right",
      }}
      title="Toggle RSC Boundary highlights (same as the bottom-left RSC pill)"
    >
      Off
    </button>
  );
}
