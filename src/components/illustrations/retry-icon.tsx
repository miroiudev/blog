interface RetryIconProps {
  className?: string;
}

export function RetryIcon({ className }: RetryIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 10a9 9 0 1 1 1 7M3 3v7h7" />
    </svg>
  );
}
