"use client";

import { useRef, type ComponentProps } from "react";
import { usePauseOffscreen } from "@miroiu.dev/hooks/use-pause-offscreen";

export function AnimatedSvg(props: Omit<ComponentProps<"svg">, "ref">) {
  const ref = useRef<SVGSVGElement>(null);
  usePauseOffscreen(ref);

  return <svg ref={ref} {...props} />;
}
