import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { sectionIds } from "@/content/paths";
import { sections } from "@/content/site";

// /work has its own folder, because the project pages live under it.
const here = ["home", ...sectionIds.filter((id) => id !== "work")];

/** Only these addresses exist. Anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return here.map((section) => ({ section }));
}

export async function generateMetadata({ params }: PageProps<"/[section]">): Promise<Metadata> {
  const { section } = await params;
  const heading = sections.find((s) => s.id === section);
  return heading ? { title: heading.nav } : {};
}

export default function SectionPage() {
  return <HomePage />;
}
