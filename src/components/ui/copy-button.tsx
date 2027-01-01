"use client";

import { useClipboard } from "@miroiu.dev/hooks/use-clipboard";
import { CopyIcon } from "@miroiu.dev/components/illustrations/copy-icon";
import { cn } from "@miroiu.dev/utils/cn";

const COPIED_LABEL = "Copied!";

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
      <span aria-hidden className="relative w-4.75 shrink-0">
        <CopyIcon className="w-full group-data-copied:invisible" />
        {isCopied && (
          <span className="absolute inset-0 grid place-items-center leading-none font-black">
            ✓
          </span>
        )}
      </span>
      <span className="grid text-left *:col-start-1 *:row-start-1">
        {[label, COPIED_LABEL].map((text) => (
          <span key={text} aria-hidden className="invisible">
            {text}
          </span>
        ))}
        <span
          aria-live="polite"
          className="decoration-mint underline-offset-3 group-data-copied:decoration-4"
        >
          {isCopied ? COPIED_LABEL : label}
        </span>
      </span>
    </button>
  );
}
