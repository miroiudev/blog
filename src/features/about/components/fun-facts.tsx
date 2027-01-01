import { SectionHeading } from "@miroiu.dev/components/ui/section-heading";
import { FUN_FACTS } from "@miroiu.dev/features/about/constants/fun-facts";
import { cn } from "@miroiu.dev/utils/cn";

export function FunFacts() {
  return (
    <section aria-labelledby="facts-heading">
      <SectionHeading id="facts-heading">Fun facts about me</SectionHeading>

      <div className="mt-heading grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6.5">
        {FUN_FACTS.map(({ title, text, Illustration, className }) => (
          <article
            key={title}
            className={cn(
              "group flex flex-col rounded-feature border-[2.5px] border-ink px-5.25 pt-4 pb-6 shadow-feature sm:px-[clamp(24px,2.4vw,36px)] sm:pt-5 sm:pb-8",
              className,
            )}
          >
            <Illustration className="mx-auto mt-auto mb-3 w-[min(100%,230px)] sm:mb-4 sm:w-[min(100%,265px)] lg:w-[min(100%,310px)]" />
            <div className="flex-1">
              <h3 className="font-display text-[clamp(25px,2.35vw,35px)] leading-[1.12] font-extrabold tracking-[-0.04em]">
                {title}
              </h3>
              <p className="mt-2.5 text-[clamp(17px,1.32vw,20px)] leading-[1.45] tracking-[-0.012em] text-pretty">
                {text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
