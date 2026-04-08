import { DevTool as RscBoundaryListsDevTool } from "./devtools-rsc-boundary-lists-plugin";
import { DevTool as RscBoundaryToggleDevTool } from "./devtools-rsc-boundary-toggle-plugin";

export default function DevIndicators() {
  return [
    <RscBoundaryToggleDevTool key="rsc-boundary-toggle" />,
    <RscBoundaryListsDevTool key="rsc-boundary-lists" />,
  ];
}
