interface ArrowLeftIconProps {
  className?: string;
}

export function ArrowLeftIcon({ className }: ArrowLeftIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12H3m8-8-8 8 8 8" />
    </svg>
  );
}
