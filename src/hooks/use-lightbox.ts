import { useRef, useState, type MouseEvent, type SyntheticEvent } from "react";
import { flushSync } from "react-dom";

function isOutside(dialog: HTMLDialogElement, event: MouseEvent) {
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  const isBeside = event.clientX < left || event.clientX > right;
  const isAboveOrBelow = event.clientY < top || event.clientY > bottom;

  return isBeside || isAboveOrBelow;
}

export function useLightbox() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function open() {
    const root = document.documentElement;
    const scrollbarGap = window.innerWidth - root.offsetWidth;
    root.style.setProperty("--scrollbar-gap", `${scrollbarGap}px`);

    flushSync(() => setIsOpen(true));
    dialogRef.current?.showModal();
  }

  async function dismiss() {
    const dialog = dialogRef.current;
    const isLeaving = dialog?.hasAttribute("data-leaving");
    if (!dialog || isLeaving) return;

    dialog.setAttribute("data-leaving", "");
    await Promise.allSettled(
      dialog.getAnimations().map((animation) => animation.finished),
    );
    dialog.removeAttribute("data-leaving");
    dialog.close();
  }

  return {
    isOpen,
    open,
    dismiss,
    dialogProps: {
      ref: dialogRef,
      onClose: () => setIsOpen(false),
      onCancel: (event: SyntheticEvent) => {
        event.preventDefault();
        void dismiss();
      },
      onClick: (event: MouseEvent<HTMLDialogElement>) => {
        const isBackdropClick =
          event.target === event.currentTarget &&
          isOutside(event.currentTarget, event);
        if (isBackdropClick) void dismiss();
      },
    },
  };
}
