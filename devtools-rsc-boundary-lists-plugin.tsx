import {
  MenuItem,
  MenuItemLabel,
  MenuItemValue,
  Panel,
  PanelContent,
  PanelHeader,
} from "next/devtools";
import { RscBoundaryListsContent } from "./rsc-boundary-lists-content";

export function DevTool() {
  return (
    <MenuItem
      title="List client component roots and server regions (fiber scan)"
      data-demo-rsc-boundary-lists-menu-item
    >
      <MenuItemLabel>RSC Boundaries</MenuItemLabel>
      <MenuItemValue>
        <Panel data-demo-rsc-boundary-lists-panel>
          <PanelHeader>Boundaries</PanelHeader>
          <PanelContent>
            <RscBoundaryListsContent />
          </PanelContent>
        </Panel>
      </MenuItemValue>
    </MenuItem>
  );
}
