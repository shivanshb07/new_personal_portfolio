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

export default function Home() {
  return (
    <main id="top" className="relative">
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
