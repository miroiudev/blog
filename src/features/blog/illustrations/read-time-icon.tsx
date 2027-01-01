interface ReadTimeIconProps {
  className?: string;
}

export function ReadTimeIcon({ className }: ReadTimeIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="13" r="8.3" />
      <path d="M2 6Q3 3.2 6.2 2M17.8 2Q21 3.2 22 6M6.5 19.5 5 22m12.5-2.5L19 22M12 8.5V13l3.3 1.8" />
    </svg>
  );
}
