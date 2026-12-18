import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = { title: "Work" };

export default function WorkSection() {
  return <HomePage />;
}
