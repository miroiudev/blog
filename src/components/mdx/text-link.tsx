import Link from "next/link";
import type { ComponentProps } from "react";

export function TextLink({ href = "", ...props }: ComponentProps<"a">) {
  const isInternal = href.startsWith("/");

  return isInternal ? (
    <Link href={href} {...props} />
  ) : (
    <a href={href} {...props} />
  );
}
