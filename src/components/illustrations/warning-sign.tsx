interface WarningSignProps {
  className?: string;
}

export function WarningSign({ className }: WarningSignProps) {
  return (
    <svg
      viewBox="-2 -2 52 48"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        className="fill-yellow"
        d="M20 6Q24-1 28 6l18 30q3 6-4 6H6q-7 0-4-6Z"
      />
      <path strokeWidth="5" d="M24 15v11m0 7v.1" />
    </svg>
  );
}
