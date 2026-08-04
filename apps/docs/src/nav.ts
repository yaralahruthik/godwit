export interface NavEntry {
  href: string;
  label: string;
}

/**
 * The single source of truth for the docs sidebar. Every entry here should
 * resolve to a page that exists and is listed in `build.rollupOptions.input`.
 */
export const NAV: NavEntry[] = [
  { href: "/index.html", label: "Introduction" },
  { href: "/getting-started.html", label: "Getting started" },
  { href: "/task-states.html", label: "Task states" },
  { href: "/keyboard-shortcuts.html", label: "Keyboard shortcuts" },
];
