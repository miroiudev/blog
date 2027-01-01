interface RaysProps {
  className?: string;
}

export function Rays({ className }: RaysProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={12}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 73 42 79M24 24 57 53M74 7 79 41" />
    </svg>
  );
}
