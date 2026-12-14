"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { sections } from "@/content/site";

/** The id of the section crossing the middle of the screen, or "" if there is none. */
export function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((current) => (isIntersecting ? target.id : current === target.id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const { id } of sections) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => {
      observer.disconnect();
      setActive("");
    };
  }, [pathname]);

  return active;
}
