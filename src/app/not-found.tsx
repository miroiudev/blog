import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@miroiu.dev/components/illustrations/arrow-left-icon";
import { buttonVariants } from "@miroiu.dev/components/ui/button";
import { StatusPage } from "@miroiu.dev/components/application/status-page";
import { LostInOrbit } from "@miroiu.dev/components/application/illustrations/lost-in-orbit";
import { cn } from "@miroiu.dev/utils/cn";

const TITLE = "404 — Page not found";

export const metadata: Metadata = {
  title: TITLE,
};

export default function NotFoundPage() {
  return (
    <StatusPage.Root>
      <LostInOrbit className="mb-[clamp(28px,4vh,44px)] w-full max-w-192.5" />

      <StatusPage.Title
        label={TITLE}
        className="text-[clamp(40px,5.3vw,78px)]/[0.98] max-[601px]:text-[min(10.2vw,52px)]"
      >
        Page not <StatusPage.Highlight>found.</StatusPage.Highlight>
      </StatusPage.Title>

      <StatusPage.Message className="max-[601px]:max-w-[28ch]">
        Looks like this link drifted out of orbit.
      </StatusPage.Message>

      <Link href="/" className={cn(buttonVariants(), "group gap-3.5")}>
        <ArrowLeftIcon className="size-5.25 ease-[ease] motion-safe:transition-[translate] motion-safe:duration-200 motion-safe:group-hover:-translate-x-1" />
        Back to blog
      </Link>
    </StatusPage.Root>
  );
}
