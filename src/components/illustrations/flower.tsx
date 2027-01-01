const PETAL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

interface FlowerProps {
  className?: string;
}

export function Flower({ className }: FlowerProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={className}
      fill="var(--illustration-pink)"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {PETAL_ANGLES.map((angle) => (
        <path
          key={angle}
          d="M42 3h16v47H42Z"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="20" className="stroke-none" />
    </svg>
  );
}
