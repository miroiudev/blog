import { SectionHeading } from "@miroiu.dev/components/ui/section-heading";
import { JOBS } from "@miroiu.dev/features/experience/constants/jobs";
import { TimelinePin } from "@miroiu.dev/features/experience/illustrations/timeline-pin";
import { cn } from "@miroiu.dev/utils/cn";

export function PreviousWork() {
  return (
    <section aria-labelledby="previous-work-heading">
      <SectionHeading id="previous-work-heading" className="mb-heading">
        Previous experience
      </SectionHeading>

      <ol className="grid gap-7.5">
        {JOBS.map(
          ({
            company,
            period,
            role,
            text,
            Illustration,
            className,
            periodClassName,
          }) => (
            <li
              key={company}
              className={cn(
                "group relative md:pl-13 lg:pl-17",
                "before:absolute before:-inset-y-3.75 before:left-4.5 before:hidden before:w-0.75 before:bg-ink first:before:top-1/2 last:before:bottom-1/2 md:before:block",
                className,
              )}
            >
              <TimelinePin />

              <div className="overflow-hidden rounded-feature border-[2.5px] border-ink bg-surface shadow-feature md:grid md:grid-cols-[28%_auto] lg:grid-cols-[clamp(212px,23vw,300px)_1fr]">
                <div className="grid place-items-center border-b-[2.5px] border-ink bg-(--tint) md:border-r-[2.5px] md:border-b-0">
                  <Illustration className="h-41 max-w-full md:h-auto md:w-[93%] md:max-w-68.75" />
                </div>

                <div className="self-center p-5.25 md:px-[clamp(24px,2.5vw,36px)] md:py-[clamp(22px,2.1vw,32px)]">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
                    <strong className="text-[15px] font-extrabold md:text-base">
                      {company}
                    </strong>
                    <span
                      className={cn(
                        "rounded-[20px] border-2 border-ink bg-(--tint) px-2.25 py-0.5 text-[13px] font-extrabold md:px-3 md:py-0.75 md:text-sm/normal",
                        periodClassName,
                      )}
                    >
                      {period}
                    </span>
                  </div>
                  <h3 className="font-display text-[clamp(23px,2vw,29px)] leading-[1.12] font-extrabold tracking-[-0.035em]">
                    {role}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.55] md:text-[clamp(16px,1.3vw,18px)]">
                    {text}
                  </p>
                </div>
              </div>
            </li>
          ),
        )}
      </ol>
    </section>
  );
}
