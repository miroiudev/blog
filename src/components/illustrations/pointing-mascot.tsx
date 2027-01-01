import { cn } from "@miroiu.dev/utils/cn";
import { MARK_PATH } from "./mark-path";
import { MascotFace } from "./mascot-face";
import { MascotLimbs } from "./mascot-limbs";

const GESTURE =
  "origin-[179px_100px] sm:translate-x-3 sm:-translate-y-0.75 sm:rotate-13";

interface PointingMascotProps {
  className?: string;
}

export function PointingMascot({ className }: PointingMascotProps) {
  return (
    <svg
      viewBox="0 0 330 246"
      aria-hidden
      className={cn("group fill-none stroke-ink", className)}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse
        cx="123"
        cy="226"
        rx="107"
        ry="6"
        className="fill-ink stroke-none"
      />
      <MascotLimbs />
      <path d="M179 100Q206 147 246 123" strokeWidth={11} className={GESTURE} />

      <g transform="translate(39 10) scale(1.7) rotate(-7 50 50)">
        <g strokeWidth={4.2}>
          <path d={MARK_PATH} transform="translate(4 5)" className="fill-ink" />
          <path d={MARK_PATH} className="fill-yellow" />
        </g>
        <MascotFace winks />
      </g>

      <g className={GESTURE}>
        <g className="ease-[ease] motion-safe:transition-[translate] motion-safe:duration-240 motion-safe:group-has-[a:is(:hover,:focus-visible)]/follow:translate-x-1.25">
          <path
            d="M239 124Q237 111 247 103L250 85Q253 77 259 81Q266 86 262 103L301 99Q318 98 317 108Q317 115 304 116L284 118Q290 125 283 130Q286 138 278 141Q279 152 266 152Q249 151 238 140Z"
            className="fill-surface"
          />
          <path
            d="M283 118 272 119Q261 122 267 130L282 130M267 130Q260 137 267 141L278 141M267 141Q261 145 267 151"
            strokeWidth={3}
          />
          <path
            d="M230 120Q245 120 247 141Q247 147 237 149L231 149Q222 140 222 125Z"
            className="fill-pink"
          />
        </g>
        <path d="M291 80 300 67M309 89 324 82M305 128 318 135" />
      </g>

      <path
        d="M34 22Q35 38 51 39Q36 42 34 57Q31 42 17 39Q31 37 34 22Z"
        transform="translate(-9 -6)"
        className="fill-mint"
      />
      <path
        d="M223 18Q225 39 245 41Q226 43 223 64Q220 43 201 41Q220 38 223 18Z"
        className="fill-purple"
      />
      <path
        d="M266 176Q268 192 284 194Q268 196 266 212Q264 196 248 194Q264 192 266 176Z"
        transform="translate(4 19)"
        className="fill-yellow"
      />
    </svg>
  );
}
