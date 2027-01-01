import type { ReactNode } from "react";
import { cn } from "@miroiu.dev/utils/cn";
import { DraftError } from "./draft-error";

interface DraftFieldProps {
  id: string;
  label: string;
  error?: string;
  counter?: string;
  children: ReactNode;
}

export function DraftField({
  id,
  label,
  error,
  counter,
  children,
}: DraftFieldProps) {
  return (
    <div className="relative mb-1.25">
      <label htmlFor={id} className="block text-base font-extrabold">
        {label}
      </label>
      {children}
      <div className="min-h-6.75 pt-1.75">
        <DraftError id={`${id}-error`} error={error} />
      </div>
      {counter && (
        <p
          className={cn(
            "absolute top-0.5 right-0 text-[13px]/5 font-semibold whitespace-nowrap",
            error && "text-error",
          )}
        >
          {counter}
        </p>
      )}
    </div>
  );
}
