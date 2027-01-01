"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { buttonVariants } from "@miroiu.dev/components/ui/button";
import { cn } from "@miroiu.dev/utils/cn";

interface NavbarLinkProps {
  href: string;
  section?: string;
  children: ReactNode;
}

interface RootProps extends NavbarLinkProps {
  className?: string;
}

function Root({ href, section, className, children }: RootProps) {
  const pathname = usePathname();
  const isInSection = Boolean(section && pathname.startsWith(section));
  const isCurrent = pathname === href || isInSection;

  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      className={cn(
        "group forced-colors:aria-[current=page]:underline forced-colors:aria-[current=page]:decoration-3 forced-colors:aria-[current=page]:underline-offset-3",
        className,
      )}
    >
      {children}
    </Link>
  );
}

function PendingMarker() {
  const { pending } = useLinkStatus();

  return pending && <span hidden data-link-pending />;
}

export function Text({ href, section, children }: NavbarLinkProps) {
  return (
    <Root
      href={href}
      section={section}
      className={cn(
        "relative touch:inline-flex touch:min-h-11 touch:min-w-11 touch:items-center touch:justify-center",
        "after:absolute after:-bottom-1.5 after:left-[-6%] after:h-2 after:w-[112%] after:-rotate-3 after:rounded-[100%_20%] after:bg-pink touch:after:bottom-1 forced-colors:after:hidden",
        "after:scale-x-0 after:transition-[scale] after:duration-180 after:ease-[ease] hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none",
      )}
    >
      {children}
    </Root>
  );
}

export function Button({ href, children }: NavbarLinkProps) {
  return (
    <Root
      href={href}
      className={cn(
        buttonVariants(),
        "gap-2.75 whitespace-nowrap active:bg-pink",
        "max-md:gap-2 max-md:px-2.5 max-md:py-1.75 max-md:text-sm",
        "current-or-pending:translate-0.75! current-or-pending:shadow-[1px_1px_0_var(--ink)]!",
        "current-or-pending:bg-pink current-or-pending:selection:bg-ink current-or-pending:selection:text-pink",
      )}
    >
      {children}
      <PendingMarker />
    </Root>
  );
}
