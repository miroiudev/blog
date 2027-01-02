import type { Metadata } from "next";
import { FollowPanel } from "@miroiu.dev/features/about/components/follow-panel";
import { FunFacts } from "@miroiu.dev/features/about/components/fun-facts";
import { Hero } from "@miroiu.dev/features/about/components/hero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Gabriel Miroiu is a Fullstack Developer based in Romania, writing about software development, design, and lessons learned along the way.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="page-container min-h-[75vh]">
      <Hero />
      <FunFacts />
      <FollowPanel />
    </div>
  );
}
