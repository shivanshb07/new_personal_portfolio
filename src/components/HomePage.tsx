import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/sections/About";
import { Band } from "@/components/sections/Band";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Highlights } from "@/components/sections/Highlights";
import { Interests } from "@/components/sections/Interests";
import { Posts } from "@/components/sections/Posts";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { SectionPaths } from "./SectionPaths";

/** The one-page site. `/`, `/home` and every section address show this. */
export function HomePage() {
  return (
    <main className="relative">
      <SectionPaths />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Experience />
      <Band />
      <Work />
      <Interests />
      <Highlights />
      <Posts />
      <Contact />
    </main>
  );
}
