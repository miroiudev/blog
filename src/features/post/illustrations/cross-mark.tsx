export function CrossMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(-8 20 20)">
        <path d="M12 12 30 30M30 12 12 30" strokeWidth="12" />
        <path d="M10 10 28 28M28 10 10 28" strokeWidth="11" />
        <path
          d="M10 10 28 28M28 10 10 28"
          className="stroke-coral"
          strokeWidth="6"
        />
      </g>
    </svg>
  );
}
