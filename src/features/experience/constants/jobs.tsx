import { OnlineStore } from "@miroiu.dev/features/experience/illustrations/online-store";
import { Taxi } from "@miroiu.dev/features/experience/illustrations/taxi";

export const JOBS = [
  {
    company: "Roweb Development",
    period: <time dateTime="2023-07">Jul 2023</time>,
    role: "Software Engineering Intern",
    text: "During my internship, I built an online store and its admin dashboard with React and .NET. I added product filters and JWT authentication.",
    Illustration: OnlineStore,
    className: "[--tint:var(--purple)]",
  },
  {
    company: "Self-employed",
    period: "2020 – 2023",
    role: "Freelance Web Developer",
    text: "I built websites for small businesses. For a US client, I designed, developed and launched a taxi booking site.",
    Illustration: Taxi,
    className: "[--tint:var(--pink)]",
    periodClassName: "selection:bg-ink selection:text-pink",
  },
];
