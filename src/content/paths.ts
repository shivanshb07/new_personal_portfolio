import { sections } from "./site";

/**
 * Each home-page section has its own clean address, like /about or /work.
 * They all show the same one-page site, scrolled to that section.
 * /home is the top of the page, the same as /.
 */
export const sectionIds = sections.map((s) => s.id);

/** The section a path points at: "" for the top of the page, null if it isn't a home-page path. */
export function sectionFromPath(path: string): string | null {
  if (path === "/" || path === "/home") return "";
  const id = path.replace(/^\/|\/$/g, "");
  return sectionIds.includes(id) ? id : null;
}

/** The address for a section, or "/" for the top of the page. */
export function pathForSection(id: string) {
  return id ? `/${id}` : "/";
}

/** Scrolls to a section, or the top of the page for "". */
export function scrollToSection(id: string, behavior: ScrollBehavior = "smooth") {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const how: ScrollBehavior = reduce ? "instant" : behavior;
  if (!id) scrollTo({ top: 0, behavior: how });
  else document.getElementById(id)?.scrollIntoView({ behavior: how });
}
