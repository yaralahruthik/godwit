import { NAV } from "./nav.ts";
import "./styles.css";

function renderSidebar(): void {
  const mount = document.querySelector("#sidebar");
  if (!mount) return;

  const here = window.location.pathname.replace(/\/$/, "/index.html");

  const list = document.createElement("ul");
  for (const entry of NAV) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = entry.href;
    link.textContent = entry.label;
    if (here.endsWith(entry.href)) {
      link.setAttribute("aria-current", "page");
    }
    item.append(link);
    list.append(item);
  }

  mount.append(list);
}

renderSidebar();
