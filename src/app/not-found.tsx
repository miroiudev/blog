import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@miroiu.dev/components/illustrations/arrow-left-icon";
import { buttonVariants } from "@miroiu.dev/components/ui/button";
import { LostInOrbit } from "@miroiu.dev/features/errors/illustrations/lost-in-orbit";
import { cn } from "@miroiu.dev/utils/cn";

export const metadata: Metadata = {
  title: "404 — Page not found",
};

export default function NotFoundPage() {
  return (
    <div className="page-container flex min-h-[75svh] flex-col items-center justify-center pt-[clamp(46px,6vh,80px)] pb-section text-center max-[601px]:min-h-[68svh] max-[601px]:py-15">
      <LostInOrbit className="mb-[clamp(28px,4vh,44px)] w-full max-w-192.5" />

      <h1
        aria-label="404 — Page not found"
        className="font-display text-[clamp(40px,5.3vw,78px)] leading-[0.98] font-extrabold tracking-[-0.06em] text-balance [word-spacing:0.04em] max-[601px]:text-[min(10.2vw,52px)]"
      >
        Page not{" "}
        <span className="relative isolate inline-block after:absolute after:inset-x-[-0.03em] after:bottom-[-0.01em] after:-z-1 after:h-[0.13em] after:-rotate-3 after:rounded-[95%_15%_80%_20%] after:bg-pink">
          found.
        </span>
      </h1>

      <p className="mt-5 mb-7 text-[clamp(17px,1.65vw,22px)] text-balance max-[601px]:max-w-[28ch]">
        Looks like this link drifted out of orbit.
      </p>

      <Link href="/" className={cn(buttonVariants(), "group gap-3.5")}>
        <ArrowLeftIcon className="size-5.25 ease-[ease] motion-safe:transition-[translate] motion-safe:duration-200 motion-safe:group-hover:-translate-x-1" />
        Back to blog
      </Link>
    </div>
  );
}
