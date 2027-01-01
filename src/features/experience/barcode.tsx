import { cn } from "@miroiu.dev/utils/cn";

// Alternating bar and gap widths, in pixels.
const PATTERNS = {
  ticket: [2, 2, 4, 3, 1, 3, 2, 2, 5, 3, 1, 2, 3, 5],
  badge: [2, 2, 1, 2, 4, 3, 1, 2],
};

function toGradient(widths: number[]) {
  let position = 0;

  const stops = widths.map((width, index) => {
    const color = index % 2 === 0 ? "currentColor" : "transparent";
    const start = position;
    position += width;

    return `${color} ${start}px ${position}px`;
  });

  return `repeating-linear-gradient(90deg, ${stops.join(", ")})`;
}

interface BarcodeProps {
  pattern: keyof typeof PATTERNS;
  className?: string;
}

export function Barcode({ pattern, className }: BarcodeProps) {
  return (
    <span
      aria-hidden
      className={cn("block", className)}
      style={{ backgroundImage: toGradient(PATTERNS[pattern]) }}
    />
  );
}
