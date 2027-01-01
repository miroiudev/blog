interface SparkleProps {
  x: number;
  y: number;
  scale: number;
  className?: string;
}

export function Sparkle({ x, y, scale, className }: SparkleProps) {
  return (
    <path
      d="M0-20Q3-3 19 0Q3 3 0 20Q-3 3-19 0Q-3-3 0-20Z"
      transform={`translate(${x} ${y}) scale(${scale})`}
      strokeWidth={2.7 / scale}
      className={className}
    />
  );
}
