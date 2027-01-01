import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@miroiu.dev/components/illustrations/arrow-up-right-icon";
import { buttonVariants } from "@miroiu.dev/components/ui/button";
import { cn } from "@miroiu.dev/utils/cn";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
}

export function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants(), "not-prose gap-3.5 text-[17px]")}
    >
      {children}
      <ArrowUpRightIcon className="size-[1.15em]" />
    </Link>
  );
}
