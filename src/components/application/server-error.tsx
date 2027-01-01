import { RetryIcon } from "@miroiu.dev/components/illustrations/retry-icon";
import { Button } from "@miroiu.dev/components/ui/button";
import { StatusPage } from "./status-page";
import { LooseConnection } from "./illustrations/loose-connection";

const TITLE = "500 — Something went wrong";

interface ServerErrorProps {
  onRetry: () => void;
}

export function ServerError({ onRetry }: ServerErrorProps) {
  return (
    <StatusPage.Root>
      <title>{`${TITLE} | Gabriel Miroiu`}</title>

      <LooseConnection className="mb-[clamp(28px,4vh,44px)] w-full max-w-190" />

      <StatusPage.Title
        label={TITLE}
        className="text-[clamp(38px,4.9vw,70px)]/[0.98] max-[601px]:text-[clamp(34px,10.4vw,54px)]"
      >
        Something went <StatusPage.Highlight>wrong.</StatusPage.Highlight>
      </StatusPage.Title>

      <StatusPage.Message className="max-[601px]:max-w-[31ch]">
        I couldn’t load this page. Give it another try in a moment.
      </StatusPage.Message>

      <div className="flex flex-wrap items-center justify-center gap-[clamp(18px,2.4vw,36px)] max-[601px]:text-[15px]">
        <Button
          onClick={onRetry}
          className="group gap-3.5 max-[601px]:gap-2.25 max-[601px]:px-3.75"
        >
          <RetryIcon className="size-5.25 ease-[ease] motion-safe:transition-[rotate] motion-safe:duration-320 motion-safe:group-hover:-rotate-45" />
          Try again
        </Button>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Link would keep a crashed root layout on screen. */}
        <a
          href="/"
          className="py-2.5 font-[780] underline decoration-2 underline-offset-5 touch:inline-flex touch:min-h-11 touch:items-center"
        >
          Back to blog
        </a>
      </div>
    </StatusPage.Root>
  );
}
