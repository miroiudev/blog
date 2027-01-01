export function CheckMark() {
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
      <g transform="rotate(5 20 20)">
        <path d="M9 22 18 31 34 11" strokeWidth="12" />
        <path d="M7 20 16 29 32 9" strokeWidth="11" />
        <path d="M7 20 16 29 32 9" className="stroke-mint" strokeWidth="6" />
      </g>
    </svg>
  );
}
