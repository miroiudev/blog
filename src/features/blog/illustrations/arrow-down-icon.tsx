interface ArrowDownIconProps {
  className?: string;
}

export function ArrowDownIcon({ className }: ArrowDownIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v18m-7-7 7 7 7-7" />
    </svg>
  );
}
