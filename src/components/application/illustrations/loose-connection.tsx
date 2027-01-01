import { AnimatedSvg } from "@miroiu.dev/components/illustrations/animated-svg";
import { cn } from "@miroiu.dev/utils/cn";
import { BandagedMascot } from "./bandaged-mascot";
import { Digit } from "./digit";

const PLUG_CLASS_NAME =
  "ease-plug motion-safe:transition-[translate] motion-safe:duration-320";

function Plug() {
  return (
    <g
      className={cn(PLUG_CLASS_NAME, "motion-safe:group-hover:translate-x-2.5")}
    >
      <g transform="translate(296 46) rotate(9)">
        <path
          d="M41-12H65q9 0 9 6t-9 6H41Zm0 23h24q9 0 9 6t-9 6H41Z"
          transform="translate(0 -5)"
          strokeWidth={4}
          className="fill-paper"
        />
        <rect
          x="-24"
          y="-13"
          width="32"
          height="26"
          rx="6"
          className="fill-paper"
        />
        <g className="fill-yellow">
          <path d="M0 0q0-30 30-30h17v60H30Q0 30 0 0Z" />
          <rect x="38" y="-34" width="13" height="68" rx="5" />
        </g>
        <path d="M14-7v14m10-16V9" strokeWidth={4} />
      </g>
    </g>
  );
}

function Socket() {
  return (
    <g
      className={cn(
        PLUG_CLASS_NAME,
        "motion-safe:group-hover:-translate-x-2.5",
      )}
    >
      <g transform="translate(502 45) rotate(-10)">
        <rect
          x="-10"
          y="-13"
          width="32"
          height="26"
          rx="6"
          className="fill-paper"
        />
        <g className="fill-pink">
          <path d="M0 0Q0-30-30-30h-24v60h24Q0 30 0 0Z" />
          <rect x="-61" y="-34" width="14" height="68" rx="5" />
        </g>
        <path d="M-19-7V7m-11-16V9" strokeWidth={4} />
      </g>
    </g>
  );
}

function LightningBolt() {
  return (
    <g className="origin-[400px_48px] motion-safe:animate-voltage motion-safe:group-hover:animate-voltage-surge">
      <path d="M409 5 381 48h18l-7 33 32-48h-19Z" className="fill-yellow" />
      <path d="M380 20l-7-10m53 55 8 8" strokeWidth={4} />
    </g>
  );
}

interface LooseConnectionProps {
  className?: string;
}

export function LooseConnection({ className }: LooseConnectionProps) {
  return (
    <AnimatedSvg
      viewBox="0 0 800 346"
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
        d="M151 209C-15 237 29 306 65 270S-7 171 68 101Q130 40 310 47M490 47C705 0 798 94 738 175S726 285 776 237"
        strokeWidth={10}
      />
      <Plug />
      <Socket />
      <LightningBolt />

      <path
        d="M52 27Q55 51 77 53Q55 56 52 79Q49 56 27 53Q49 51 52 27Z"
        className="fill-yellow"
      />
      <path
        d="M742 290Q744 310 762 312Q744 314 742 334Q740 314 722 312Q740 310 742 290Z"
        className="fill-mint"
      />

      <Digit
        value={5}
        transform="translate(98 98) rotate(-7 96 109)"
        className="fill-pink"
      />
      <Digit
        value={0}
        transform="translate(505 98) rotate(7 96 109)"
        className="fill-purple"
      />
      <BandagedMascot />

      <path d="M86 305 73 318m27-4-4 16M691 97l7-12m5 22 14-6" />
    </AnimatedSvg>
  );
}
