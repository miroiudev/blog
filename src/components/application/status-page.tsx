import type { ReactNode } from "react";
import { cn } from "@miroiu.dev/utils/cn";

interface RootProps {
  children: ReactNode;
}

function Root({ children }: RootProps) {
  return (
    <div className="page-container flex min-h-[calc(75svh-var(--page-top-gap))] flex-col items-center justify-center pb-section text-center max-[601px]:min-h-[calc(68svh-var(--page-top-gap))] max-[601px]:pb-page-top">
      {children}
    </div>
  );
}

interface TitleProps {
  label: string;
  className?: string;
  children: ReactNode;
}

function Title({ label, className, children }: TitleProps) {
  return (
    <h1
      aria-label={label}
      className={cn(
        "font-display font-extrabold tracking-[-0.06em] text-balance [word-spacing:0.04em]",
        className,
      )}
    >
      {children}
    </h1>
  );
}

interface HighlightProps {
  children: ReactNode;
}

function Highlight({ children }: HighlightProps) {
  return (
    <span className="relative isolate inline-block after:absolute after:inset-x-[-0.03em] after:bottom-[-0.01em] after:-z-1 after:h-[0.13em] after:-rotate-3 after:rounded-[95%_15%_80%_20%] after:bg-pink">
      {children}
    </span>
  );
}

interface MessageProps {
  className?: string;
  children: ReactNode;
}

function Message({ className, children }: MessageProps) {
  return (
    <p
      className={cn(
        "mt-5 mb-7 text-[clamp(17px,1.65vw,22px)] text-balance",
        className,
      )}
    >
      {children}
    </p>
  );
}

export const StatusPage = { Root, Title, Highlight, Message };
