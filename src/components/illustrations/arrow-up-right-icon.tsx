interface ArrowUpRightIconProps {
  className?: string;
}

export function ArrowUpRightIcon({ className }: ArrowUpRightIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  );
}
