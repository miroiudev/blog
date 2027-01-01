import type { CSSProperties } from "react";
import Image from "next/image";
import { SectionHeading } from "@miroiu.dev/components/ui/section-heading";
import { TECHNOLOGY_GROUPS } from "@miroiu.dev/features/experience/constants/technologies";
import { cn } from "@miroiu.dev/utils/cn";
import { StickerFilters } from "./sticker-filters";

const TAPE =
  "before:absolute before:-top-3.5 before:left-1/2 before:h-6.5 before:w-25 before:-translate-x-1/2 before:-rotate-5 even:before:rotate-5 before:bg-[#ffe297e8] before:bg-[repeating-linear-gradient(90deg,#85531909_0_1px,transparent_1px_4px)] before:shadow-[inset_0_0_0_1px_#925c1529] before:[clip-path:polygon(0_0,100%_0,97%_25%,100%_50%,97%_75%,100%_100%,0_100%,3%_75%,0_50%,3%_25%)]";

const CENTERED_TRAILING_PAIR =
  "[&:nth-last-child(2):nth-child(3n+1)]:col-start-3";

export function TechStack() {
  return (
    <section aria-labelledby="tech-stack-heading">
      <SectionHeading id="tech-stack-heading" className="mb-heading">
        My tech stack
      </SectionHeading>

      <StickerFilters />

      <div className="grid gap-x-6.5 gap-y-8.5 pt-3 md:grid-cols-2">
        {TECHNOLOGY_GROUPS.map(
          ({ title, technologies, columns, className }) => (
            <div
              key={title}
              className={cn(
                "relative rounded-feature border-[2.5px] border-ink bg-[radial-gradient(#19181626_1px,transparent_1.2px)] bg-size-[15px_15px] p-5.25 shadow-feature md:p-[clamp(20px,2vw,28px)]",
                TAPE,
                className,
              )}
            >
              <h3 className="mt-1 mb-5.5 font-display text-[clamp(23px,2vw,29px)] leading-[1.12] font-extrabold tracking-[-0.035em]">
                {title}
              </h3>

              <ul className="grid grid-cols-12 gap-x-0.5 gap-y-4 min-[361px]:gap-x-1 md:gap-y-4.5">
                {technologies.map(({ name, logo, scale = 1, hasFineLines }) => (
                  <li
                    key={name}
                    className={cn(
                      "group flex flex-col items-center gap-2.5 text-center text-[12.5px] leading-[1.2] font-[750] tracking-[-0.02em] text-balance min-[361px]:text-[13px] md:text-sm lg:text-[15px]",
                      columns === 2
                        ? "col-span-6"
                        : ["col-span-4", CENTERED_TRAILING_PAIR],
                    )}
                  >
                    <Image
                      src={logo}
                      alt=""
                      sizes="50px"
                      className={cn(
                        "m-1.25 size-8.5 scale-(--logo-scale) -rotate-9 object-contain group-even:rotate-8 group-nth-[3n]:-rotate-4 min-[361px]:size-9.5 lg:size-11",
                        "ease-[ease-out] motion-safe:transition-[rotate,scale] motion-safe:duration-200 motion-safe:group-hover:scale-[calc(var(--logo-scale)*1.1)] motion-safe:group-hover:rotate-0",
                        hasFineLines
                          ? "filter-[url(#fine-lines)_url(#die-cut)_drop-shadow(2px_3px_0_var(--ink))]"
                          : "filter-[url(#die-cut)_drop-shadow(2px_3px_0_var(--ink))]",
                      )}
                      style={{ "--logo-scale": scale } as CSSProperties}
                    />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ),
        )}
      </div>
    </section>
  );
}
