interface TipIconProps {
  className?: string;
}

export function TipIcon({ className }: TipIconProps) {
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
        d="M17 33C16 26 9 25 9 16a15 15 0 0 1 30 0c0 9-7 10-8 17Z"
      />
      <path d="M18 37h12m-9 5h6M3 9 1 7m44 2 2-2M3 23l-2 2m44-2 2 2M19 14v2m10-2v2m-8 5q3 4 6 0" />
    </svg>
  );
}
