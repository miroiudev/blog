interface EndMarkProps {
  className?: string;
}

export function EndMark({ className }: EndMarkProps) {
  return (
    <svg
      viewBox="0 0 124 48"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        className="fill-yellow"
        d="M13 11Q14 23 25 24Q14 25 13 37Q12 25 1 24Q12 23 13 11Z M111 11Q112 23 123 24Q112 25 111 37Q110 25 99 24Q110 23 111 11Z"
      />
      <g transform="rotate(10 62 24)">
        <path
          fill="var(--ink)"
          transform="translate(2.5 2.5)"
          d="M58 2h8v12l9-8 5 6-8 8h12v8H72l8 8-5 6-9-8v12h-8V34l-9 8-5-6 8-8H40v-8h12l-8-8 5-6 9 8Z"
        />
        <path
          fill="var(--illustration-pink)"
          d="M58 2h8v12l9-8 5 6-8 8h12v8H72l8 8-5 6-9-8v12h-8V34l-9 8-5-6 8-8H40v-8h12l-8-8 5-6 9 8Z"
        />
      </g>
    </svg>
  );
}
