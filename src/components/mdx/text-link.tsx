import Link from "next/link";
import type { ComponentProps } from "react";
import { ExternalArrow } from "@miroiu.dev/components/ui/external-link";

export function TextLink({
  href = "",
  children,
  ...props
}: ComponentProps<"a">) {
  const isInternal = href.startsWith("/");
  const isExternal = /^https?:/.test(href);

  if (isInternal) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className="group/link" {...props}>
      {children}
      {isExternal && (
        <>
          &nbsp;
          <ExternalArrow />
        </>
      )}
    </a>
  );
}
