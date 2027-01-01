import type { Metadata } from "next";
import { CurrentRole } from "@miroiu.dev/features/experience/current-role";
import { Education } from "@miroiu.dev/features/experience/education";
import { Hero } from "@miroiu.dev/features/experience/hero";
import { PreviousWork } from "@miroiu.dev/features/experience/previous-work";
import { TechStack } from "@miroiu.dev/features/experience/tech-stack";

export const metadata: Metadata = {
  title: "Experience",
};

export default function ExperiencePage() {
  return (
    <div className="page-container flex flex-col gap-section pb-section">
      <Hero />
      <CurrentRole />
      <PreviousWork />
      <TechStack />
      <Education />
    </div>
  );
}
