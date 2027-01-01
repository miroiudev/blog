import { AlarmClock } from "@miroiu.dev/components/illustrations/alarm-clock";
import { BugMagnifier } from "@miroiu.dev/components/illustrations/bug-magnifier";
import { InsurancePolicy } from "@miroiu.dev/components/illustrations/insurance-policy";
import { PaintRoller } from "@miroiu.dev/components/illustrations/paint-roller";
import { SectionHeading } from "@miroiu.dev/components/ui/section-heading";
import { BoardingPass } from "./boarding-pass";

const RESPONSIBILITIES = [
  {
    title: "Rebuilding the back office",
    text: "I work with teammates in Romania and Denmark to rebuild Tourpaq’s older ASP.NET Web Forms screens in React and Next.js.",
    Illustration: PaintRoller,
  },
  {
    title: "Scheduling tasks",
    text: "I built a system that lets us set up background jobs in one place. Hangfire runs them on each tour operator’s own schedule.",
    Illustration: AlarmClock,
  },
  {
    title: "Connecting travel insurers",
    text: "I work on how Tourpaq exchanges data with two travel insurers, Gouda and Europæiske (ERV). For ERV, I use SOAP.",
    Illustration: InsurancePolicy,
  },
  {
    title: "Tracking down bugs",
    text: "When something breaks in production, I follow the logs to find out why. I also speed up slow SQL Server queries by rewriting them or adjusting indexes.",
    Illustration: BugMagnifier,
  },
];

export function CurrentRole() {
  return (
    <section aria-labelledby="current-role-heading">
      <SectionHeading id="current-role-heading" className="mb-heading">
        What I’m working on
      </SectionHeading>

      <BoardingPass />

      <div className="mt-8.5 grid gap-7.5 min-[601px]:mt-12 min-[601px]:gap-9.5 lg:grid-cols-2 lg:gap-x-[4%]">
        {RESPONSIBILITIES.map(({ title, text, Illustration }) => (
          <div
            key={title}
            className="group grid grid-cols-[65px_1fr] items-center gap-x-3.5 gap-y-2.5 min-[601px]:grid-cols-[clamp(84px,8vw,108px)_1fr] min-[601px]:items-start min-[601px]:gap-5"
          >
            <Illustration className="w-full" />
            <div className="contents min-[601px]:block">
              <h3 className="font-display text-[clamp(21px,1.8vw,26px)] leading-[1.12] font-extrabold tracking-[-0.035em]">
                {title}
              </h3>
              <p className="col-span-full text-base leading-[1.55] min-[601px]:mt-2.5">
                {text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
