interface CaughtUpIconProps {
  className?: string;
}

export function CaughtUpIcon({ className }: CaughtUpIconProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="14" cy="14" r="12" className="fill-mint" />
      <path
        d="m8 14 4 4 8-8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
