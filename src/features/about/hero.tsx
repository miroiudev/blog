import Link from "next/link";
import { Rays } from "@miroiu.dev/components/illustrations/rays";
import { RomanianFlag } from "@miroiu.dev/components/illustrations/romanian-flag";
import { Portrait } from "./portrait";

export function Hero() {
  return (
    <div className="grid items-center gap-8.5 pt-9.25 pb-section md:grid-cols-[59%_41%] md:gap-0 md:pt-[clamp(54px,5vw,74px)]">
      <div>
        <p className="flex items-center gap-3 font-display text-[21px] leading-[1.05] font-bold tracking-[-0.035em] md:text-[clamp(22px,2vw,29px)]">
          <Rays className="w-[1.14em]" />
          Hey, I’m Gabriel Miroiu!
        </p>

        <h1 className="mt-4 mb-6 font-display text-[min(12.25vw,74px)] leading-[0.98] font-extrabold tracking-[-0.055em] [word-spacing:0.04em] md:mt-5.25 md:mb-7.5 md:text-[min(6.75vw,94px)]">
          I turn ideas
          <br />
          into{" "}
          <span className="relative inline-block">
            software.
            <svg
              viewBox="0 0 337 30"
              aria-hidden
              className="absolute bottom-[-0.16em] left-0 -z-1 w-[105%] fill-none"
              stroke="#ffce32"
              strokeWidth={9}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 17Q130 -3 330 10Q170 8 58 24" />
            </svg>
          </span>
        </h1>

        <p className="text-[clamp(18px,1.52vw,22px)] leading-[1.52] tracking-[-0.02em] md:max-w-[93%] lg:max-w-[26em]">
          I’m a{" "}
          <Link
            href="/experience"
            className="font-extrabold whitespace-nowrap underline decoration-pink decoration-3 underline-offset-4 hover:decoration-ink focus-visible:decoration-ink"
          >
            Fullstack Developer
          </Link>{" "}
          based in{" "}
          <span className="whitespace-nowrap">
            Romania{" "}
            <RomanianFlag className="mr-0.5 inline-block h-3.75 w-5.25 overflow-hidden rounded-[3px] border-[1.5px] border-ink align-[-0.05em] shadow-[1px_1px_0_var(--ink)]" />
            .
          </span>{" "}
          I write about software development, design, and the lessons I learn
          along the way.
        </p>
      </div>

      <Portrait />
    </div>
  );
}
