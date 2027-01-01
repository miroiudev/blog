import { Briefcase } from "@miroiu.dev/features/experience/illustrations/briefcase";
import { HeadlineSparkles } from "@miroiu.dev/features/experience/illustrations/headline-sparkles";
import { HeadlineUnderline } from "@miroiu.dev/features/experience/illustrations/headline-underline";

export function Hero() {
  return (
    <div className="relative pt-9.25 md:pt-[clamp(54px,5vw,74px)] md:pr-[34%]">
      <h1 className="isolate mb-[clamp(22px,2.4vw,36px)] font-display text-[min(11.25vw,74px)] leading-[0.98] font-extrabold tracking-[-0.055em] [word-spacing:0.04em] md:text-[min(6.75vw,94px)]">
        My{" "}
        <span className="relative inline-block">
          experience.
          <HeadlineUnderline className="absolute top-[99%] left-0 -z-1 w-[96%]" />
        </span>
        <HeadlineSparkles className="mt-[-0.11em] ml-[0.14em] inline-block w-[0.78em] rotate-9 align-top" />
      </h1>

      <p className="text-[clamp(18px,1.52vw,22px)] leading-[1.52] tracking-[-0.02em] text-balance">
        From freelance websites to software that powers the travel industry.
      </p>

      <Briefcase className="absolute top-[calc(50%+clamp(27px,2.5vw,37px))] right-0 hidden w-[33%] -translate-y-1/2 md:block" />
    </div>
  );
}
