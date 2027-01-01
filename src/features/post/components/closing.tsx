import { EndMark } from "@miroiu.dev/features/post/illustrations/end-mark";
import { ReadingMascot } from "@miroiu.dev/features/post/illustrations/reading-mascot";
import { cn } from "@miroiu.dev/utils/cn";
import { ShareLinks } from "./share-links";

const TAPERED_LINE =
  "h-1 flex-1 bg-current [clip-path:polygon(0_45%,96%_0,100%_20%,100%_80%,96%_100%,0_60%)]";

interface ClosingProps {
  title: string;
  url: string;
}

export function Closing({ title, url }: ClosingProps) {
  return (
    <>
      <div
        aria-hidden
        className="mx-auto my-[clamp(34px,3.8vw,56px)] flex w-[min(72%,600px)] items-center justify-center gap-[clamp(10px,2vw,24px)]"
      >
        <span className={TAPERED_LINE} />
        <EndMark className="w-[clamp(84px,9vw,116px)] overflow-visible" />
        <span className={cn(TAPERED_LINE, "-scale-x-100")} />
      </div>

      <section className="post-container mb-section flex items-center justify-center gap-9 rounded-[18px] border-[2.5px] border-ink bg-surface px-5 py-8 shadow-[4px_4px_0_var(--ink)] max-md:flex-col max-md:gap-3 max-md:px-2.5 max-md:py-6 max-md:text-center">
        <ReadingMascot className="w-36.25 md:w-[min(30%,220px)]" />
        <div>
          <h2 className="mb-4.5 font-display text-[clamp(30px,3vw,39px)]/[1.05] font-extrabold tracking-tighter">
            Thanks for reading!
          </h2>
          <ShareLinks title={title} url={url} />
        </div>
      </section>
    </>
  );
}
