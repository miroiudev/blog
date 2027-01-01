import type { ComponentProps } from "react";
import { Flower } from "@miroiu.dev/components/illustrations/flower";

export function Heading({ children, ...props }: ComponentProps<"h2">) {
  return (
    <h2 {...props}>
      <Flower className="mt-0.75 w-6.5 shrink-0 rotate-10 md:mt-0 md:w-[1em]" />
      <span>{children}</span>
    </h2>
  );
}
