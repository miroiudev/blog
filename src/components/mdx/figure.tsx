"use client";

import { useId, type ReactNode } from "react";
import { CloseIcon } from "@miroiu.dev/components/illustrations/close-icon";
import { Flower } from "@miroiu.dev/components/illustrations/flower";
import { useLightbox } from "@miroiu.dev/hooks/use-lightbox";
import { FigureCaption } from "./figure-caption";

const ARTWORK_CLASS_NAME = "*:block *:h-auto *:w-full";

interface FigureProps {
  label: string;
  caption: string;
  children: ReactNode;
}

export function Figure({ label, caption, children }: FigureProps) {
  const titleId = useId();
  const { isOpen, open, dismiss, dialogProps } = useLightbox();

  return (
    <figure className="not-prose my-8">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={label}
        onClick={open}
        className={`block w-full overflow-hidden rounded-[18px] border-[2.5px] border-ink bg-surface shadow-[4px_4px_0_var(--ink)] ${ARTWORK_CLASS_NAME}`}
      >
        {children}
      </button>
      <FigureCaption>{caption}</FigureCaption>

      <dialog
        {...dialogProps}
        aria-labelledby={titleId}
        className="lightbox m-auto w-[min(94vw,1240px,calc(108dvh+36px))] max-w-[96vw] rounded-[20px] border-[2.5px] border-ink bg-paper p-2.5 text-ink shadow-[6px_6px_0_var(--ink)] min-[601px]:p-4"
      >
        {isOpen && (
          <>
            <div className="mb-2.5 flex items-center justify-between gap-3 min-[601px]:mb-3">
              <h2
                id={titleId}
                className="flex items-center gap-2.5 font-display text-[clamp(23px,2.4vw,30px)]/[1.1] font-extrabold tracking-tighter"
              >
                <Flower className="w-[1em] rotate-10" />
                View image
              </h2>
              <button
                type="button"
                autoFocus
                aria-label="Close image"
                onClick={dismiss}
                className="group grid size-11 shrink-0 place-items-center rounded-full border-[2.5px] border-ink bg-pink"
              >
                <CloseIcon className="w-6 -rotate-9 overflow-visible ease-out motion-safe:transition-[rotate,scale] motion-safe:duration-180 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-0 motion-safe:group-focus-visible:scale-110 motion-safe:group-focus-visible:rotate-0 motion-safe:group-active:scale-94" />
              </button>
            </div>
            <figure>
              <div
                className={`overflow-hidden rounded-xl border-[2.5px] border-ink bg-surface ${ARTWORK_CLASS_NAME}`}
              >
                {children}
              </div>
              <FigureCaption>{caption}</FigureCaption>
            </figure>
          </>
        )}
      </dialog>
    </figure>
  );
}
