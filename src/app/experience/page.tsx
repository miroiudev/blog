import type { Metadata } from "next";
import { CurrentRole } from "@miroiu.dev/features/experience/components/current-role";
import { Education } from "@miroiu.dev/features/experience/components/education";
import { Hero } from "@miroiu.dev/features/experience/components/hero";
import { PreviousWork } from "@miroiu.dev/features/experience/components/previous-work";
import { TechStack } from "@miroiu.dev/features/experience/components/tech-stack";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "From freelance websites to software that powers the travel industry.",
  alternates: { canonical: "/experience" },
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
