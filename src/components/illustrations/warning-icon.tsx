interface WarningIconProps {
  className?: string;
}

export function WarningIcon({ className }: WarningIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="var(--coral)"
      stroke="var(--ink)"
      strokeWidth={2.2}
      strokeLinecap="round"
    >
      <path d="M10 4Q12 1 14 4L22 18Q23 21 20 21H4Q1 21 2 18Z" />
      <path d="M12 9v5m0 3v.1" />
    </svg>
  );
}
