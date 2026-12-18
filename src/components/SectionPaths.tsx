"use client";

import { useEffect, useLayoutEffect } from "react";
import { pathForSection, scrollToSection, sectionFromPath } from "@/content/paths";
import { useActiveSection } from "./useActiveSection";

/**
 * Keeps the address in step with the page: opening /about scrolls to About,
 * and scrolling to a section changes the address to match, without a #.
 */
export function SectionPaths() {
  const active = useActiveSection();

  // Arriving on /about (typed, shared or from another page) jumps to that section.
  // It waits a frame, so the browser's own scroll restore on load can't undo it.
  useLayoutEffect(() => {
    const id = sectionFromPath(location.pathname);
    if (!id) return;
    scrollToSection(id, "instant");
    const frame = requestAnimationFrame(() => scrollToSection(id, "instant"));
    return () => cancelAnimationFrame(frame);
  }, []);

  // As the visitor scrolls, the address follows the section in view.
  useEffect(() => {
    // Between sections (or before the page has settled) nothing is in view: only the very top means "/".
    if (!active && scrollY > innerHeight * 0.6) return;
    const path = pathForSection(active);
    if (sectionFromPath(location.pathname) !== null && location.pathname !== path) {
      history.replaceState(history.state, "", path + location.search);
    }
  }, [active]);

  // The browser's back and forward buttons move between sections the visitor clicked.
  useEffect(() => {
    const onPop = () => {
      const id = sectionFromPath(location.pathname);
      if (id !== null) scrollToSection(id);
    };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);

  return null;
}
