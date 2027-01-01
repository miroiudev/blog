interface CloseIconProps {
  className?: string;
}

export function CloseIcon({ className }: CloseIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 5 19 19M19 5 5 19" strokeWidth="9" />
      <path
        d="M5 5 19 19M19 5 5 19"
        className="stroke-paper"
        strokeWidth="4.6"
      />
    </svg>
  );
}
