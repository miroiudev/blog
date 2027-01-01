import type { ReactNode } from "react";

interface UrlExampleProps {
  children: ReactNode;
}

export function UrlExample({ children }: UrlExampleProps) {
  return (
    <p>
      <code>{children}</code>
    </p>
  );
}
