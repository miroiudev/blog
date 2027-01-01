import type { Metadata } from "next";
import { Hero } from "@miroiu.dev/features/about/hero";
import { FollowPanel } from "@miroiu.dev/features/about/follow-panel";
import { FunFacts } from "@miroiu.dev/features/about/fun-facts";

export const metadata: Metadata = {
  title: "About",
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
