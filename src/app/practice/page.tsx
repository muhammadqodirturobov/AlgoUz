import type { Metadata } from "next";
import PracticeCatalog from "@/components/practice/PracticeCatalog";

export const metadata: Metadata = {
  title: "Coding Practice & Online Judge | AlgoUZ",
  description:
    "Algorithmic coding challenges with automated Python test execution in Uzbek, Russian, and English.",
};

export default function PracticePage() {
  return <PracticeCatalog />;
}
