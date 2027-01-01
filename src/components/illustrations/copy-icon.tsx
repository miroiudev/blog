interface CopyIconProps {
  className?: string;
}

export function CopyIcon({ className }: CopyIconProps) {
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
      <g strokeWidth="2.1">
        <path d="M14 3.8 5 2.4Q3 2 2.8 4L1.5 14Q1.3 16 4 16.3" />
        <g transform="rotate(6 14 14)">
          <path d="M9 6.5h8l4 4V20q0 2-2 2H9q-2 0-2-2V8.5q0-2 2-2ZM16 7v4.5h4.5M11 16h6" />
        </g>
      </g>
    </svg>
  );
}
