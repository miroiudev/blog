import { AlarmClock } from "@miroiu.dev/features/experience/illustrations/alarm-clock";
import { BugMagnifier } from "@miroiu.dev/features/experience/illustrations/bug-magnifier";
import { InsurancePolicy } from "@miroiu.dev/features/experience/illustrations/insurance-policy";
import { PaintRoller } from "@miroiu.dev/features/experience/illustrations/paint-roller";

export const RESPONSIBILITIES = [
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
