"use client";

import { useEffect } from "react";
import { RSC_BOUNDARY_NEXT_DEVTOOLS_TOGGLE_EVENT } from "../lib/rsc-boundary-next-devtools";

/**
 * Clicks the main RSC Boundary pill (`button[data-rsc-devtools]`) when the
 * Next.js dev-indicator panel asks us to — same outcome as the bottom-left control.
 */
export function RscBoundaryDevtoolsBridge() {
  useEffect(() => {
    const onToggleFromNextDevtools = () => {
      const pill = document.querySelector<HTMLButtonElement>(
        "button[data-rsc-devtools]",
      );
      pill?.click();
    };

    window.addEventListener(
      RSC_BOUNDARY_NEXT_DEVTOOLS_TOGGLE_EVENT,
      onToggleFromNextDevtools,
    );
    return () => {
      window.removeEventListener(
        RSC_BOUNDARY_NEXT_DEVTOOLS_TOGGLE_EVENT,
        onToggleFromNextDevtools,
      );
    };
  }, []);

  return null;
}
