import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@miroiu.dev/utils/cn";

export const buttonVariants = cva([
  "relative flex w-fit items-center rounded-[10px] border-[2.5px] border-ink bg-yellow px-[22px] py-[11px] font-[850] touch:min-h-11",
  "shadow-[4px_4px_0_var(--ink)] transition-all duration-160 ease-[ease] motion-reduce:transition-none",
  "hover:shadow-[6px_6px_0_var(--ink)] motion-safe:hover:-translate-0.5",
  "active:shadow-[1px_1px_0_var(--ink)] motion-safe:active:translate-[3px]",
  // Keep the resting edge clickable while the button moves.
  "hover:after:absolute hover:after:-inset-[7px] hover:after:rounded-[inherit]",
]);

interface ButtonProps
  extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {}

export function Button({ className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants(), className)}
      {...props}
    />
  );
}
