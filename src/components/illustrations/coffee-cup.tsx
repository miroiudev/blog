interface CoffeeCupProps {
  className?: string;
}

export function CoffeeCup({ className }: CoffeeCupProps) {
  return (
    <svg
      viewBox="0 0 42 42"
      aria-hidden
      className={className}
      fill="none"
      stroke="var(--ink)"
      strokeWidth={2.4}
      strokeLinecap="round"
    >
      <path
        d="M12 10q-4-3 0-7m7 6q-4-3 0-7m7 8q-4-3 0-7"
        className="stroke-paper"
      />
      <ellipse
        cx="19"
        cy="36"
        rx="18"
        ry="3"
        className="fill-mint stroke-none"
      />
      <path
        d="M30 19C44 12 40 31 30 29"
        className="stroke-pink"
        strokeWidth={4}
      />
      <path
        d="M5 17v6a13 13 0 0 0 26 0v-6Z"
        className="fill-pink"
        strokeWidth={1.5}
      />
      <ellipse
        cx="18"
        cy="17"
        rx="12.5"
        ry="3"
        fill="#75432f"
        className="stroke-paper"
      />
      <path d="M12 25v1m12-1v1m-8 2q2 3 4 0" strokeWidth={2} />
    </svg>
  );
}
