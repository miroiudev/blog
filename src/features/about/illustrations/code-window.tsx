import type { ComponentProps } from "react";

export function CodeWindow(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect
        x="4"
        y="12"
        width="91"
        height="74"
        rx="17"
        fill="#ff92cc"
        strokeWidth={3.6}
      />
      <path
        d="m30 37-13 12 13 12m39-24 13 12-13 12M57 28 43 70"
        strokeWidth={6}
      />
    </svg>
  );
}
