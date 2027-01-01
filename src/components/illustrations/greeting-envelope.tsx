import { cn } from "@miroiu.dev/utils/cn";

interface GreetingEnvelopeProps {
  className?: string;
}

export function GreetingEnvelope({ className }: GreetingEnvelopeProps) {
  return (
    <svg
      viewBox="0 0 120 90"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M17 7Q18 19 29 20Q18 21 17 33Q15 21 5 20Q15 19 17 7Z"
        transform="translate(-8 -4)"
        className="fill-yellow"
      />
      <g transform="rotate(-9 58 47)">
        <path d="M21 34 57 7Q60 5 63 7L99 34V77H21Z" className="fill-paper" />
        <rect
          x="29"
          y="15"
          width="62"
          height="48"
          rx="5"
          className="fill-pink"
        />
        <path d="M50 28v4m20-4v4M55 37q5 7 10 0" strokeWidth={4} />
        <path
          d="M21 34 60 59 99 34V74Q99 79 94 79H26Q21 79 21 74Z"
          className="fill-yellow"
        />
        <path d="M23 77 50 53M97 77 70 53" />
      </g>
      <path d="m96 12 3-8m3 14 10-6m-7 13h8" />
    </svg>
  );
}
