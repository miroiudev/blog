interface CalendarIconProps {
  className?: string;
}

export function CalendarIcon({ className }: CalendarIconProps) {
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
      <g transform="rotate(-6 12 12)">
        <path d="M6 4.5h12q3.5 0 3.5 3.5v7.5l-6 6H6q-3.5 0-3.5-3.5V8q0-3.5 3.5-3.5ZM15.5 21.5V18q0-2.5 2.5-2.5h3.5M7.5 2v5m9-5v5M3 10h18" />
        <circle cx="8.5" cy="15.5" r="1.7" fill="var(--ink)" stroke="none" />
      </g>
    </svg>
  );
}
