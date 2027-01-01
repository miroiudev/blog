import type { ComponentProps, ReactNode } from "react";
import { LinkedInIcon } from "@miroiu.dev/components/illustrations/social-icons";
import { ExternalArrow } from "@miroiu.dev/components/ui/external-link";
import { XIcon } from "@miroiu.dev/features/post/illustrations/x-icon";
import { cn } from "@miroiu.dev/utils/cn";
import { CopyButton } from "@miroiu.dev/components/ui/copy-button";

const PILL_CLASS_NAME =
  "flex items-center gap-1.5 rounded-[22px] border-2 border-ink px-2.5 py-1.75 text-[13px] font-extrabold shadow-[2px_2px_0_var(--ink)] hover:shadow-[3px_3px_0_var(--ink)] max-[481px]:gap-1 max-[481px]:px-2.25 md:px-3.5 md:py-2 md:text-[15px] touch:min-h-11 touch:min-w-11";

interface ShareLinkProps extends ComponentProps<"a"> {
  children: ReactNode;
}

function ShareLink({ className, children, ...props }: ShareLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener"
      className={cn(
        PILL_CLASS_NAME,
        "group/link max-[411px]:min-w-12 max-[411px]:justify-center",
        className,
      )}
      {...props}
    >
      {children}
      <ExternalArrow />
    </a>
  );
}

interface ShareLinksProps {
  title: string;
  url: string;
}

export function ShareLinks({ title, url }: ShareLinksProps) {
  const linkedInParams = new URLSearchParams({ url });
  const xParams = new URLSearchParams({ text: title, url });

  return (
    <div className="flex flex-col items-center gap-3 md:items-start lg:flex-row lg:items-center">
      <strong className="text-[15px] font-bold">Share this post</strong>
      <div className="flex flex-wrap items-center gap-2.5 max-md:justify-center max-[481px]:gap-1.75">
        <CopyButton
          text={url}
          label="Copy link"
          className={cn(PILL_CLASS_NAME, "bg-yellow data-copied:bg-mint")}
        />
        <ShareLink
          href={`https://www.linkedin.com/sharing/share-offsite/?${linkedInParams}`}
          aria-label="Share on LinkedIn"
          className="bg-blue"
        >
          <LinkedInIcon className="h-4.75 w-4.25 shrink-0" />
          <span className="group-hover/link:underline max-[411px]:hidden">
            LinkedIn
          </span>
        </ShareLink>
        <ShareLink
          href={`https://x.com/intent/tweet?${xParams}`}
          aria-label="Share on X"
          className="bg-purple"
        >
          <XIcon className="h-4.75 w-4.25 shrink-0" />
        </ShareLink>
      </div>
    </div>
  );
}
