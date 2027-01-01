import type { ComponentProps } from "react";
import { Flower } from "@miroiu.dev/components/illustrations/flower";
import { cn } from "@miroiu.dev/utils/cn";

export function SectionHeading({
  className,
  children,
  ...props
}: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "flex items-center gap-2.5 font-display text-[clamp(24px,7vw,34px)] leading-[1.05] font-extrabold tracking-tighter md:gap-3.75 md:text-[clamp(34px,3.55vw,50px)]",
        className,
      )}
      {...props}
    >
      <Flower className="w-[1em] rotate-10" />
      {children}
    </h2>
  );
}
