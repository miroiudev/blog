import { AnimatedSvg } from "@miroiu.dev/components/illustrations/animated-svg";
import { cn } from "@miroiu.dev/utils/cn";

const PLANE_OUTLINE = "M1 43 112 1 77 92 51 74 31 96 30 59Z";

interface MailFlightProps {
  className?: string;
}

export function MailFlight({ className }: MailFlightProps) {
  return (
    <AnimatedSvg
      viewBox="0 0 1000 126"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-ink", className)}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M25 81C165 -20 246 135 390 88S500 2 465 22C430 -8 390 56 504 89S675 10 831 70"
        strokeDasharray="9 10"
        className="motion-safe:animate-trail-drift"
      />

      <g className="fill-yellow">
        <path
          d="M167 13Q168 31 184 32Q168 33 167 51Q165 33 150 32Q165 31 167 13Z"
          transform="translate(24 -7)"
        />
        <path d="M727 75Q728 89 742 91Q728 92 727 107Q725 92 712 91Q725 89 727 75Z" />
      </g>
      <path
        d="M588 21Q590 33 601 34Q590 36 588 48Q587 36 575 34Q587 33 588 21Z"
        className="fill-pink"
      />

      <g className="fill-paper">
        <path d="M266 45Q264 32 279 32C283 9 315 10 318 32Q335 28 337 45Z" />
        <path
          d="M967 94Q968 81 955 81Q947 58 927 79Q913 78 912 94Z"
          transform="translate(28 9)"
        />
      </g>

      <g
        className="motion-safe:animate-float"
        style={{ animationDuration: "4.8s" }}
      >
        <g transform="translate(833 8) rotate(7 58 53)" strokeWidth={4}>
          <path
            d={PLANE_OUTLINE}
            transform="translate(3 5)"
            className="fill-ink"
          />
          <path d={PLANE_OUTLINE} className="fill-yellow" />
          <path d="M30 59 112 1 43 68 31 96Z" className="fill-pink" />
          <path d="M31 96 43 68 51 74Z" className="fill-purple" />
          <path d="M43 68 77 92" />
          <path d="m67 59 -1 4m15 -11 -1 4m-9 10q5 4 8 -2" strokeWidth={3.5} />
        </g>
      </g>
    </AnimatedSvg>
  );
}
