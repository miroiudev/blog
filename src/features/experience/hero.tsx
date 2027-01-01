import { Briefcase } from "@miroiu.dev/components/illustrations/briefcase";

export function Hero() {
  return (
    <div className="relative pt-9.25 md:pt-[clamp(54px,5vw,74px)] md:pr-[34%]">
      <h1 className="isolate mb-[clamp(22px,2.4vw,36px)] font-display text-[min(11.25vw,74px)] leading-[0.98] font-extrabold tracking-[-0.055em] [word-spacing:0.04em] md:text-[min(6.75vw,94px)]">
        My{" "}
        <span className="relative inline-block">
          experience.
          <svg
            viewBox="0 0 500 26"
            aria-hidden
            className="absolute top-[99%] left-0 -z-1 w-[96%] fill-none stroke-pink"
            strokeWidth={9}
            strokeLinecap="round"
          >
            <path d="M6 19Q203 -2 494 10Q370 8 143 21" />
          </svg>
        </span>
        <svg
          viewBox="0 0 82 90"
          aria-hidden
          className="mt-[-0.11em] ml-[0.14em] inline-block w-[0.78em] rotate-9 stroke-current align-top"
          strokeWidth={4}
          strokeLinejoin="round"
        >
          <path
            d="M30 3Q32 31 58 34Q33 37 30 65Q26 37 3 34Q27 31 30 3Z"
            className="fill-yellow"
          />
          <path
            d="M63 48Q65 64 79 67Q65 69 63 86Q60 69 46 67Q60 64 63 48Z"
            className="fill-purple"
          />
        </svg>
      </h1>

      <p className="text-[clamp(18px,1.52vw,22px)] leading-[1.52] tracking-[-0.02em] text-balance">
        From freelance websites to software that powers the travel industry.
      </p>

      <Briefcase className="absolute top-[calc(50%+clamp(27px,2.5vw,37px))] right-0 hidden w-[33%] -translate-y-1/2 md:block" />
    </div>
  );
}
