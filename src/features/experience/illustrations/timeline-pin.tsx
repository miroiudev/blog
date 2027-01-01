export function TimelinePin() {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden
      className="absolute top-1/2 left-0 hidden w-10 -translate-y-1/2 drop-shadow-[2px_2px_0_var(--ink)] md:block"
    >
      <circle
        cx="20"
        cy="20"
        r="18"
        strokeWidth={3}
        className="fill-(--tint) stroke-current"
      />
      <path
        d="M20 6Q21 19 34 20Q21 21 20 34Q19 21 6 20Q19 19 20 6"
        className="timeline-pin-star fill-current"
      />
    </svg>
  );
}
