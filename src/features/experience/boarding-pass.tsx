import { TravelScene } from "@miroiu.dev/components/illustrations/travel-scene";
import { ExternalLink } from "@miroiu.dev/components/ui/external-link";
import { cn } from "@miroiu.dev/utils/cn";
import { Barcode } from "./barcode";

export function BoardingPass() {
  return (
    <article className="group/ticket grid overflow-clip rounded-feature border-[2.5px] border-ink bg-mint shadow-feature [overflow-clip-margin:9px] md:grid-cols-[1.55fr_1fr]">
      <div className="px-(--ticket-padding) pb-7.5 [--ticket-padding:21px] md:pb-(--ticket-padding) md:[--ticket-padding:clamp(26px,3vw,46px)]">
        <TicketHeader />

        <p className="flex w-fit items-center gap-1.5 rounded-feature border-2 border-ink bg-paper px-3 py-1 text-[13px] font-[750] md:gap-2 md:text-[15px]">
          <span
            aria-hidden
            className="size-3 rounded-full border-2 border-ink bg-[#1ab676]"
          />
          Since October 2023
        </p>

        <h3 className="mt-4 mb-1.75 font-display text-[clamp(34px,9vw,44px)] leading-[1.12] font-extrabold tracking-[-0.035em] md:mt-4.5 md:text-[clamp(32px,3.8vw,54px)]">
          <ExternalLink href="https://www.tourpaq.com/" underline="hover">
            Tourpaq
          </ExternalLink>
        </h3>
        <strong className="text-[clamp(17px,1.55vw,22px)] font-bold">
          Junior Software Engineer{" "}
          <span className="whitespace-nowrap">
            at{" "}
            <ExternalLink href="https://roweb.com/ro/">
              Roweb Development
            </ExternalLink>
          </span>
        </strong>
        <p className="mt-4.5 max-w-[57ch] text-base leading-[1.55] md:text-[17px]">
          Tourpaq is a Danish platform that helps tour operators manage
          bookings, pricing and payments. I build features from the .NET APIs to
          the React interfaces travel agents use every day.
        </p>
      </div>

      <div className="relative grid content-center justify-items-center gap-2 rounded-b-[19px] bg-surface p-5.25 text-center text-sm/normal md:gap-4 md:rounded-l-none md:rounded-r-[19px] md:px-[clamp(24px,2.4vw,36px)] md:py-6 md:text-base">
        <TearLine />
        <TravelScene className="w-full max-w-57.5 md:max-w-83.75" />
        <ExternalLink href="https://roweb.com/ro/portofoliu/sistem-management-turism.html">
          Roweb’s Tourpaq case study
        </ExternalLink>
        <Barcode
          pattern="ticket"
          className="mt-2 h-6.25 w-[85%] max-w-72.5 md:h-8.5"
        />
      </div>
    </article>
  );
}

function TicketHeader() {
  return (
    <div
      aria-hidden
      className="-mx-(--ticket-padding) mb-5 flex items-center justify-between rounded-t-[19px] bg-ink px-(--ticket-padding) pt-3.25 pb-3.75 font-display text-[clamp(12px,3.8vw,16px)] leading-[1.2] font-extrabold tracking-[0.055em] text-paper uppercase md:mb-7 md:rounded-tr-none md:text-[clamp(15px,1.42vw,21px)] md:tracking-widest"
    >
      <span>Boarding pass</span>
      <span className="flex items-center gap-1.25 tracking-[0.035em] md:gap-3">
        RO
        <svg
          viewBox="0 0 124 32"
          className="w-[clamp(48px,15vw,80px)] overflow-visible md:w-[clamp(68px,8vw,124px)]"
        >
          <path
            d="M1 16H123"
            strokeDasharray="4 4"
            strokeWidth={2}
            className="stroke-paper"
          />
          <path
            d="M47 13 43 5h4l7 8h6L54 1h5l11 12h7q8 3 0 6h-7L59 31h-5l6-12h-6l-7 8h-4l4-8Z"
            strokeWidth={8}
            strokeLinejoin="round"
            paintOrder="stroke fill"
            className={cn(
              "fill-yellow stroke-ink ease-[ease-out] motion-safe:transition-[translate] motion-safe:duration-350",
              "motion-safe:group-hover/ticket:translate-x-9.5 motion-safe:group-hover/ticket:duration-750 motion-safe:group-hover/ticket:ease-[ease-in-out]",
            )}
          />
        </svg>
        DK
      </span>
    </div>
  );
}

function TearLine() {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute inset-x-0 top-[-1.5px] h-0.75 bg-[repeating-linear-gradient(to_right,var(--ink)_0_9px,transparent_9px_16px)]",
        "md:inset-y-0 md:right-auto md:left-[-1.5px] md:h-auto md:w-0.75 md:bg-[repeating-linear-gradient(to_bottom,var(--ink)_0_9px,transparent_9px_16px)]",
        "before:absolute before:top-1/2 before:-left-4.75 before:size-8.5 before:-translate-y-1/2 before:rounded-full before:border-3 before:border-ink before:bg-paper before:[clip-path:inset(0_0_0_42%)]",
        "md:before:-top-5.25 md:before:left-1/2 md:before:size-10 md:before:-translate-x-1/2 md:before:translate-y-0 md:before:[clip-path:inset(43%_0_0)]",
        "after:absolute after:top-1/2 after:-right-4.75 after:size-8.5 after:-translate-y-1/2 after:rounded-full after:border-3 after:border-ink after:bg-paper after:shadow-[inset_4px_4px_0_var(--ink)] after:[clip-path:inset(0_32%_0_0)]",
        "md:after:top-auto md:after:right-auto md:after:-bottom-5.25 md:after:left-1/2 md:after:size-10 md:after:-translate-x-1/2 md:after:translate-y-0 md:after:[clip-path:inset(0_0_28%)]",
      )}
    />
  );
}
