import type { ComponentProps } from "react";

export function Star(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M50 3Q54 45 97 50Q55 56 50 97Q44 55 3 50Q45 44 50 3Z" />
    </svg>
  );
}
