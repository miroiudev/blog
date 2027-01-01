interface ArrowUpIconProps {
  className?: string;
}

export function ArrowUpIcon({ className }: ArrowUpIconProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 31V5M5 18 18 5l13 13" />
    </svg>
  );
}
