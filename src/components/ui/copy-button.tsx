"use client";

import { useClipboard } from "@miroiu.dev/hooks/use-clipboard";
import { CopyIcon } from "@miroiu.dev/components/illustrations/copy-icon";
import { cn } from "@miroiu.dev/utils/cn";

interface CopyButtonProps {
  text: string;
  label: string;
  className?: string;
}

export function CopyButton({ text, label, className }: CopyButtonProps) {
  const { isCopied, copy } = useClipboard();

  return (
    <button
      type="button"
      data-copied={isCopied || undefined}
      onClick={() => copy(text)}
      className={cn("group flex items-center font-extrabold", className)}
    >
      {isCopied ? (
        <span aria-hidden className="font-black">
          ✓
        </span>
      ) : (
        <CopyIcon className="w-4.75 shrink-0" />
      )}
      <span
        aria-live="polite"
        className="decoration-mint underline-offset-3 group-data-copied:decoration-4"
      >
        {isCopied ? "Copied!" : label}
      </span>
    </button>
  );
}
