import type { ReactNode } from "react";

export interface CoverProps {
  className?: string;
}

interface CoverFrameProps extends CoverProps {
  strokeWidth?: number;
  children: ReactNode;
}

export function CoverFrame({
  strokeWidth = 3.3,
  className,
  children,
}: CoverFrameProps) {
  return (
    <svg
      viewBox="0 0 400 200"
      aria-hidden
      className={className}
      fill="none"
      stroke="#191816"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}
