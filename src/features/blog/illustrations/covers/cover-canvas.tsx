import type { ReactNode } from "react";

const STAR_PATH = "M50 3Q54 45 97 50Q55 56 50 97Q44 55 3 50Q45 44 50 3Z";

interface StarPlacement {
  x: number;
  y: number;
  scale: number;
}

export interface CoverProps {
  className?: string;
}

interface CoverCanvasProps extends CoverProps {
  lowStarY?: number;
  children: ReactNode;
}

export function CoverCanvas({
  lowStarY = 148,
  className,
  children,
}: CoverCanvasProps) {
  const stars: StarPlacement[] = [
    { x: 53, y: 35, scale: 0.26 },
    { x: 305, y: 42, scale: 0.4 },
    { x: 80, y: lowStarY, scale: 0.18 },
  ];

  return (
    <svg
      viewBox="0 0 400 200"
      aria-hidden
      className={className}
      fill="none"
      stroke="#191816"
      strokeWidth={3.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {stars.map(({ x, y, scale }) => (
        <path
          key={`${x}-${y}`}
          d={STAR_PATH}
          transform={`translate(${x} ${y}) scale(${scale})`}
          strokeWidth={2.3 / scale}
          fill="#fffdf6"
        />
      ))}
      {children}
    </svg>
  );
}
