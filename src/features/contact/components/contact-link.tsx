import type { ReactNode } from "react";
import { ExternalArrow } from "@miroiu.dev/components/ui/external-link";
import { cn } from "@miroiu.dev/utils/cn";

interface ContactLinkProps {
  href: string;
  icon: ReactNode;
  tileClassName: string;
  isExternal?: boolean;
  children: ReactNode;
}

export function ContactLink({
  href,
  icon,
  tileClassName,
  isExternal = false,
  children,
}: ContactLinkProps) {
  return (
    <a
      href={href}
      className="group/link flex min-h-10.5 max-w-full items-center touch:min-h-11"
    >
      <span
        className={cn(
          "mr-[clamp(10px,3cqw,16px)] grid aspect-square w-[clamp(30px,9cqw,38px)] shrink-0 place-items-center rounded-[10px] border-2 border-ink shadow-[2px_2px_var(--ink)]",
          "ease-[ease] motion-safe:transition-[translate,rotate] motion-safe:duration-180",
          "motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:rotate-0",
          "motion-safe:group-focus-visible/link:-translate-y-0.5 motion-safe:group-focus-visible/link:rotate-0",
          tileClassName,
        )}
      >
        {icon}
      </span>
      <span className="wrap-anywhere underline decoration-2 underline-offset-4">
        {children}
      </span>
      {isExternal && (
        <>
          &nbsp;
          <ExternalArrow />
        </>
      )}
    </a>
  );
}
