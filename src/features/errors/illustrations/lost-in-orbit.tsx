import { cn } from "@miroiu.dev/utils/cn";
import { AstronautHelmet } from "./astronaut-helmet";

const FOUR_PATH =
  "M87 1H150L67 125H116V86H169V125H193V173H169V217H113V173H1V130Z";

interface FourProps {
  transform: string;
  className: string;
}

function Four({ transform, className }: FourProps) {
  return (
    <g transform={transform}>
      <path d={FOUR_PATH} transform="translate(6 7)" className="fill-current" />
      <path d={FOUR_PATH} className={className} />
    </g>
  );
}

interface TwinkleProps {
  transform: string;
  className: string;
  delay?: string;
}

function Twinkle({ transform, className, delay }: TwinkleProps) {
  return (
    <g transform={transform}>
      <path
        d="M0-24Q2-3 21 0Q2 3 0 24Q-2 3-21 0Q-2-3 0-24Z"
        className={cn(
          "origin-center transform-fill motion-safe:animate-twinkle",
          className,
        )}
        style={{ animationDelay: delay }}
      />
    </g>
  );
}

function Planet() {
  return (
    <g className="motion-safe:animate-drift">
      <g transform="translate(81 83) rotate(-25)">
        <circle r="38" transform="translate(3 5)" className="fill-current" />
        <circle r="38" className="fill-mint" />
        <path d="M-26-26Q-11-18 25-28M-30 20Q-11 38 29 20" strokeWidth={3} />
        <path
          d="M-37-9C-99 0-53 16 0 16S99 0 37-9V0C26 6-26 6-37 0Z"
          strokeWidth={4}
          className="fill-yellow"
        />
      </g>
    </g>
  );
}

interface LostInOrbitProps {
  className?: string;
}

export function LostInOrbit({ className }: LostInOrbitProps) {
  return (
    <svg
      viewBox="0 0 800 320"
      aria-hidden
      className={cn(
        "group overflow-visible fill-none stroke-current",
        className,
      )}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M14 207C76 253 100 210 66 202S79 325 279 266M527 80C644 6 699 139 774 88"
        strokeDasharray="8 12"
        strokeWidth={3.5}
      />
      <Planet />

      <Twinkle
        transform="translate(204 35) scale(0.76)"
        className="fill-purple"
      />
      <Twinkle
        transform="translate(541 31) scale(0.85)"
        className="fill-yellow"
        delay="-1.6s"
      />
      <Twinkle
        transform="translate(752 180) scale(1.1)"
        className="fill-pink"
      />
      <Twinkle
        transform="translate(83 298) scale(0.72)"
        className="fill-yellow"
        delay="-1.6s"
      />
      <Twinkle
        transform="translate(332 300) scale(0.61)"
        className="fill-mint"
      />
      <Twinkle
        transform="translate(697 297) scale(0.6)"
        className="fill-purple"
        delay="-1.6s"
      />
      <path
        d="m303 56-8-16m-4 27-16-9m439 64 12-10m-5 25 15-3"
        strokeWidth={4}
      />

      <Four
        transform="translate(121 69) rotate(-7 96 109)"
        className="fill-pink"
      />
      <Four
        transform="translate(485 64) rotate(7 96 109)"
        className="fill-purple"
      />
      <AstronautHelmet />
    </svg>
  );
}
