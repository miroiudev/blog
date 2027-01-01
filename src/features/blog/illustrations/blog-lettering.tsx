import type { ReactNode } from "react";
import { AnimatedSvg } from "@miroiu.dev/components/illustrations/animated-svg";
import { cn } from "@miroiu.dev/utils/cn";

const STAR_PATH = "M0-19Q3-3 18 0Q3 3 0 19Q-3 3-18 0Q-3-3 0-19Z";
const LETTER_B_PATH =
  "M0 7Q0 0 7 0H58C109 0 116 47 88 60C122 74 114 130 60 130H7Q0 130 0 123Z M39 29V51H52C70 51 70 29 52 29Z M39 77V101H54C74 101 74 77 54 77Z";
const LETTER_L_PATH =
  "M0 7Q0 0 7 0H37Q44 0 44 7V91H88Q95 91 95 98V123Q95 130 88 130H7Q0 130 0 123Z";
const LETTER_G_PATH =
  "M68 0Q108 0 126 32Q129 38 123 41L97 53Q92 55 88 50C71 27 41 40 41 67C41 103 80 110 89 87H70Q65 87 65 82V65Q65 60 70 60H125Q131 60 131 66C132 110 106 136 67 136C26 136 0 107 0 68C0 28 28 0 68 0Z";

const STARS = [
  { x: 71, y: 28, scale: 0.8, className: "fill-yellow", timing: "5.2s -.6s" },
  { x: 21, y: 138, scale: 0.55, className: "fill-mint", timing: "4.4s -2s" },
  {
    x: 400,
    y: 34,
    scale: 0.86,
    className: "fill-yellow",
    timing: "5.8s -3.2s",
  },
  { x: 703, y: 61, scale: 0.68, className: "fill-pink", timing: "4.8s -1.5s" },
  { x: 690, y: 164, scale: 0.52, className: "fill-purple", timing: "5.5s -4s" },
  { x: 833, y: 65, scale: 0.8, className: "fill-yellow", timing: "4.6s -.3s" },
];

const STEAM = [
  { path: "M25-12C12-25 37-30 24-44", delay: "-1.3s" },
  { path: "M49-14C34-30 62-34 47-55", delay: "-2.6s" },
  { path: "M72-12C59-25 84-30 71-44", delay: "0s" },
];

interface HitArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface LetterProps {
  transform: string;
  hitArea: HitArea;
  className: string;
  children: ReactNode;
}

function Letter({ transform, hitArea, className, children }: LetterProps) {
  return (
    <g transform={transform} className="group">
      <rect {...hitArea} className="fill-transparent stroke-none" />
      <g
        className={cn(
          "pointer-events-none origin-center transform-fill",
          "motion-safe:transition-[translate,rotate,scale] motion-safe:duration-280 motion-safe:ease-letter",
          className,
        )}
      >
        {children}
      </g>
    </g>
  );
}

interface GlyphProps {
  path: string;
  shadow: string;
  className: string;
}

function Glyph({ path, shadow, className }: GlyphProps) {
  return (
    <>
      <path
        d={path}
        fillRule="evenodd"
        transform={`translate(${shadow})`}
        className="fill-ink"
      />
      <path d={path} fillRule="evenodd" className={className} />
    </>
  );
}

function Notebook() {
  return (
    <g transform="translate(49 54) rotate(-13 50 54)" strokeWidth={3.5}>
      <rect x="5" y="5" width="87" height="108" rx="8" className="fill-ink" />
      <rect width="87" height="108" rx="8" className="fill-pink" />
      <rect width="87" height="99" rx="8" className="fill-surface" />
      <path d="M15 0V99" stroke="#ee839b" strokeWidth={2} />
      <path d="M-5 15H6M-5 32H6M-5 49H6M-5 66H6M-5 83H6" strokeWidth={5} />
      <path d="M27 21H68M27 35H70M27 49H55M27 63H45" />
      <path d="M27 81q8-11 10-4t11-1" stroke="#8d74f6" />
      <g transform="translate(104 -5) rotate(44)">
        <path
          d="M0 0Q0-6 6-6H13Q19-6 19 0V78L10 98 0 78Z"
          className="fill-yellow"
        />
        <path d="M0 6V0Q0-6 6-6H13Q19-6 19 0V6Z" className="fill-pink" />
        <path d="M0 14H19M0 78H19L10 98Z" className="fill-paper" />
        <path d="M6 90H13L10 98Z" className="fill-ink" />
        <path d="M6 22V69" stroke="white" strokeWidth={2} />
      </g>
    </g>
  );
}

function CoffeeMug() {
  return (
    <g transform="translate(715 83) rotate(10 52 42)" strokeWidth={3.7}>
      <path
        d="M84 26C145-8 157 72 87 68L88 53C130 56 127 22 89 42Z"
        className="fill-purple"
      />
      <path d="M5 18V58Q5 90 53 90Q101 90 101 58V18Z" className="fill-ink" />
      <path d="M0 13V53Q0 85 48 85Q96 85 96 53V13Z" className="fill-surface" />
      <ellipse cx="48" cy="13" rx="48" ry="12" className="fill-yellow" />
      <ellipse cx="48" cy="16" rx="37" ry="7" fill="#714331" />
      <path
        d="M33 42 22 51 33 60M63 42 74 51 63 60M52 38 44 64"
        strokeWidth={5}
      />
      {STEAM.map(({ path, delay }) => (
        <path
          key={path}
          d={path}
          className="motion-safe:animate-steam-rise"
          style={{ animationDelay: delay }}
        />
      ))}
    </g>
  );
}

interface BlogLetteringProps {
  className?: string;
}

export function BlogLettering({ className }: BlogLetteringProps) {
  return (
    <AnimatedSvg
      viewBox="0 0 860 200"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Notebook />
      <path d="M183 65 165 51M179 83 159 80M185 100 170 107" strokeWidth={5} />

      <g strokeWidth={5}>
        <Letter
          transform="translate(194 33) rotate(-8 54 65)"
          hitArea={{ x: -3, y: -3, width: 116, height: 142 }}
          className="motion-safe:group-engaged:-translate-x-0.75 motion-safe:group-engaged:-translate-y-2.5 motion-safe:group-engaged:-rotate-6"
        >
          <Glyph path={LETTER_B_PATH} shadow="5 7" className="fill-purple" />
        </Letter>
        <Letter
          transform="translate(314 39) rotate(5 47 65)"
          hitArea={{ x: -2, y: -3, width: 104, height: 142 }}
          className="motion-safe:group-engaged:-translate-y-2 motion-safe:group-engaged:scale-x-96 motion-safe:group-engaged:scale-y-110 motion-safe:group-engaged:-rotate-7"
        >
          <Glyph path={LETTER_L_PATH} shadow="6 6" className="fill-yellow" />
        </Letter>
        <Letter
          transform="translate(471 96) rotate(-8)"
          hitArea={{ x: -69, y: -69, width: 141, height: 146 }}
          className="motion-safe:group-engaged:-translate-y-1.75 motion-safe:group-engaged:scale-104 motion-safe:group-engaged:rotate-9"
        >
          <circle cx="5" cy="7" r="67" className="fill-ink" />
          <circle r="67" className="fill-pink" />
          <path d="M-17-20v17" strokeWidth={12} />
          <path
            d="M17-20v17"
            strokeWidth={12}
            className="group-engaged:opacity-0"
          />
          <path
            d="M8-9Q17-21 27-9"
            strokeWidth={7}
            className="opacity-0 group-engaged:opacity-100"
          />
          <path d="M-33 11C-22 42 21 42 33 11" strokeWidth={7} />
        </Letter>
        <Letter
          transform="translate(544 34) rotate(7 65 68)"
          hitArea={{ x: -2, y: -3, width: 143, height: 145 }}
          className="motion-safe:group-engaged:letter-rock motion-safe:group-engaged:translate-x-0.5 motion-safe:group-engaged:-translate-y-1.75 motion-safe:group-engaged:rotate-2"
        >
          <Glyph path={LETTER_G_PATH} shadow="6 6" className="fill-mint" />
        </Letter>
      </g>

      <CoffeeMug />

      {STARS.map(({ x, y, scale, className: color, timing }) => {
        const [animationDuration, animationDelay] = timing.split(" ");

        return (
          <path
            key={`${x}-${y}`}
            d={STAR_PATH}
            transform={`translate(${x} ${y}) scale(${scale})`}
            className={cn(color, "motion-safe:animate-float")}
            style={{ animationDuration, animationDelay }}
          />
        );
      })}
    </AnimatedSvg>
  );
}
