import type { ComponentProps } from "react";
import { cn } from "@miroiu.dev/utils/cn";

export function FigureCaption({
  className,
  ...props
}: ComponentProps<"figcaption">) {
  return (
    <figcaption
      className={cn(
        "mx-auto mt-3.5 max-w-[62ch] text-center text-[15px]/[1.48] text-balance",
        className,
      )}
      {...props}
    />
  );
}
