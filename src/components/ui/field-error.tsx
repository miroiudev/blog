import type { ComponentProps } from "react";
import { WarningIcon } from "@miroiu.dev/components/illustrations/warning-icon";
import { cn } from "@miroiu.dev/utils/cn";

export function FieldError({
  className,
  children,
  ...props
}: ComponentProps<"p">) {
  return (
    <p
      role="alert"
      className={cn(
        "mt-2 flex items-start gap-1.75 text-sm/[1.4] font-[650] wrap-anywhere text-error",
        className,
      )}
      {...props}
    >
      <WarningIcon className="w-5 shrink-0" />
      {children}
    </p>
  );
}
