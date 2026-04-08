import { MenuItem, MenuItemLabel, MenuItemValue } from "next/devtools";
import { RscBoundaryToggleValue } from "./rsc-boundary-toggle-value";

export function DevTool() {
  return (
    <MenuItem
      title="Toggle RSC Boundary highlights on or off (text control)"
      data-demo-rsc-boundary-toggle-menu-item
    >
      <MenuItemLabel>RSC Highlights</MenuItemLabel>
      <MenuItemValue>
        <RscBoundaryToggleValue />
      </MenuItemValue>
    </MenuItem>
  );
}
