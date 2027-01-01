export function LightBulb() {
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
      <g transform="rotate(9 20 20)">
        <path d="M20 2v3M5 8l3 3m27-3-3 3M2 21h4m28 0h4" />
        <path
          d="M17 31c0-5-6-5-6-12a11 11 0 1 1 22 0c0 7-6 7-6 12v4q0 3-5 3t-5-3Z"
          fill="currentColor"
        />
        <path
          d="M15 29c0-5-6-5-6-12a11 11 0 1 1 22 0c0 7-6 7-6 12Z"
          className="fill-yellow"
        />
        <path d="M20 28v-8l-3-3m3 3 3-3" strokeWidth="2" />
        <path d="M14 15q1-3 4-4" className="stroke-paper" />
        <path d="M15 28h10v5q0 3-5 3t-5-3Z" className="fill-paper" />
        <path d="M15 32h10" strokeWidth="2" />
      </g>
    </svg>
  );
}
