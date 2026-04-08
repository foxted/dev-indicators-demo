import type { ClientComponentInfo, ServerRegionInfo } from "rsc-boundary";

type Tab = "client" | "server";

interface ScanSnapshot {
  clients: { name: string; domCount: number }[];
  servers: { displayLabel: string; source: ServerRegionInfo["source"] }[];
}

async function runFiberScan(): Promise<ScanSnapshot> {
  const { scanFiberTree, getServerRegions } = await import(
    "rsc-boundary/dist/fiber-utils.js"
  );
  const clientComponents: ClientComponentInfo[] = scanFiberTree();
  const serverRegions: ServerRegionInfo[] = getServerRegions(clientComponents);
  return {
    clients: clientComponents.map((c) => ({
      name: c.name,
      domCount: c.domNodes.length,
    })),
    servers: serverRegions.map((s) => ({
      displayLabel: s.displayLabel,
      source: s.source,
    })),
  };
}

function applyButtonStyle(el: HTMLButtonElement, active: boolean) {
  el.style.flex = "1";
  el.style.padding = "8px 6px";
  el.style.border = "none";
  el.style.borderBottom = active
    ? "2px solid var(--color-gray-1000, #111)"
    : "2px solid transparent";
  el.style.background = "transparent";
  el.style.cursor = "pointer";
  el.style.font = "inherit";
  el.style.fontSize = "12px";
  el.style.fontWeight = active ? "600" : "400";
  el.style.color = "var(--color-gray-1000, #111)";
}

/**
 * No hooks — same dual-React constraint as {@link RscBoundaryToggleValue}.
 * Builds tabs + list with DOM APIs inside a ref callback.
 */
export function RscBoundaryListsContent() {
  return (
    <div
      ref={(host) => {
        if (!host) {
          return () => {};
        }

        let disposed = false;
        let snapshot: ScanSnapshot | null = null;
        let tab: Tab = "client";

        host.replaceChildren();

        const toolbar = document.createElement("div");
        toolbar.style.display = "flex";
        toolbar.style.gap = "8px";
        toolbar.style.marginBottom = "12px";
        toolbar.style.flexWrap = "wrap";

        const refreshBtn = document.createElement("button");
        refreshBtn.type = "button";
        refreshBtn.textContent = "Refresh scan";
        refreshBtn.className = "nextjs-user-devtools-button";

        const errorP = document.createElement("p");
        errorP.style.color = "var(--color-ansi-red, #c00)";
        errorP.style.fontSize = "13px";
        errorP.style.margin = "0 0 8px 0";

        const tabRow = document.createElement("div");
        tabRow.setAttribute("role", "tablist");
        tabRow.setAttribute("aria-label", "Boundary list");
        tabRow.style.display = "flex";
        tabRow.style.gap = "0";
        tabRow.style.marginBottom = "10px";

        const tabClientBtn = document.createElement("button");
        tabClientBtn.type = "button";
        tabClientBtn.setAttribute("role", "tab");

        const tabServerBtn = document.createElement("button");
        tabServerBtn.type = "button";
        tabServerBtn.setAttribute("role", "tab");

        tabRow.append(tabClientBtn, tabServerBtn);

        const panel = document.createElement("div");
        panel.setAttribute("role", "tabpanel");
        panel.style.maxHeight = "220px";
        panel.style.overflow = "auto";
        panel.style.fontSize = "12px";
        panel.style.lineHeight = "1.45";

        const noteP = document.createElement("p");
        noteP.style.fontSize = "10px";
        noteP.style.opacity = "0.55";
        noteP.style.marginTop = "12px";
        noteP.style.marginBottom = "0";
        const ghLink = document.createElement("a");
        ghLink.href = "https://github.com/foxted/rsc-boundary";
        ghLink.target = "_blank";
        ghLink.rel = "noreferrer noopener";
        ghLink.textContent = "rsc-boundary";
        noteP.append(
          document.createTextNode("Same fiber walk as "),
          ghLink,
          document.createTextNode(
            ". Deep import is demo-only until the package exports a supported API.",
          ),
        );

        toolbar.append(refreshBtn);
        host.append(toolbar, errorP, tabRow, panel, noteP);

        function setTabCounts() {
          const c = snapshot?.clients.length ?? 0;
          const s = snapshot?.servers.length ?? 0;
          tabClientBtn.innerHTML = "";
          tabServerBtn.innerHTML = "";
          const c1 = document.createElement("span");
          c1.textContent = "Client components";
          const c2 = document.createElement("span");
          c2.style.display = "block";
          c2.style.fontSize = "10px";
          c2.style.fontWeight = "500";
          c2.style.opacity = "0.65";
          c2.style.marginTop = "2px";
          c2.textContent = `${c} ${c === 1 ? "item" : "items"}`;
          tabClientBtn.append(c1, c2);

          const s1 = document.createElement("span");
          s1.textContent = "Server regions";
          const s2 = document.createElement("span");
          s2.style.display = "block";
          s2.style.fontSize = "10px";
          s2.style.fontWeight = "500";
          s2.style.opacity = "0.65";
          s2.style.marginTop = "2px";
          s2.textContent = `${s} ${s === 1 ? "item" : "items"}`;
          tabServerBtn.append(s1, s2);
        }

        function paintPanel() {
          panel.replaceChildren();
          const clients = snapshot?.clients ?? [];
          const servers = snapshot?.servers ?? [];

          if (tab === "client") {
            if (clients.length === 0) {
              const p = document.createElement("p");
              p.style.opacity = "0.75";
              p.textContent =
                "No client component roots found (or hydration not finished). Try Refresh.";
              panel.append(p);
            } else {
              const ul = document.createElement("ul");
              ul.style.margin = "0";
              ul.style.paddingLeft = "18px";
              for (const c of clients) {
                const li = document.createElement("li");
                const strong = document.createElement("strong");
                strong.textContent = c.name;
                li.append(strong);
                if (c.domCount !== 1) {
                  const span = document.createElement("span");
                  span.style.opacity = "0.7";
                  span.textContent = ` · ${c.domCount} roots`;
                  li.append(span);
                }
                ul.append(li);
              }
              panel.append(ul);
            }
          } else if (servers.length === 0) {
            const p = document.createElement("p");
            p.style.opacity = "0.75";
            p.textContent =
              "No server regions detected. Enable highlights and ensure the page has rendered.";
            panel.append(p);
          } else {
            const ul = document.createElement("ul");
            ul.style.margin = "0";
            ul.style.paddingLeft = "18px";
            for (const s of servers) {
              const li = document.createElement("li");
              const src =
                s.source === "explicit" ? "explicit marker" : "heuristic ~";
              const meta = document.createElement("span");
              meta.style.opacity = "0.65";
              meta.textContent = ` (${src})`;
              li.append(document.createTextNode(s.displayLabel), meta);
              ul.append(li);
            }
            panel.append(ul);
          }
        }

        function paintTabs() {
          applyButtonStyle(tabClientBtn, tab === "client");
          applyButtonStyle(tabServerBtn, tab === "server");
          tabClientBtn.setAttribute(
            "aria-selected",
            tab === "client" ? "true" : "false",
          );
          tabServerBtn.setAttribute(
            "aria-selected",
            tab === "server" ? "true" : "false",
          );
          setTabCounts();
          paintPanel();
        }

        tabClientBtn.addEventListener("click", () => {
          tab = "client";
          paintTabs();
        });
        tabServerBtn.addEventListener("click", () => {
          tab = "server";
          paintTabs();
        });

        async function refresh() {
          if (disposed) return;
          errorP.textContent = "";
          refreshBtn.disabled = true;
          refreshBtn.textContent = "Scanning…";
          try {
            const next = await runFiberScan();
            if (disposed) return;
            snapshot = next;
          } catch (e) {
            if (disposed) return;
            errorP.textContent =
              e instanceof Error ? e.message : "Scan failed";
            snapshot = null;
          } finally {
            if (!disposed) {
              refreshBtn.disabled = false;
              refreshBtn.textContent = "Refresh scan";
              paintTabs();
            }
          }
        }

        refreshBtn.addEventListener("click", () => {
          void refresh();
        });

        paintTabs();
        void refresh();

        return () => {
          disposed = true;
          host.replaceChildren();
        };
      }}
    />
  );
}
