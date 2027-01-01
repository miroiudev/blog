"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@miroiu.dev/utils/cn";
import { MARK_PATH } from "./mark-path";

const VISIBLE_RATIO = 0.65;

interface WavingMascotProps {
  className?: string;
}

export function WavingMascot({ className }: WavingMascotProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [isWaving, setIsWaving] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= VISIBLE_RATIO) setIsWaving(true);
        else if (!entry.isIntersecting) setIsWaving(false);
      },
      { threshold: [0, VISIBLE_RATIO] },
    );
    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 334 246"
      aria-hidden
      className={cn("group overflow-visible fill-none stroke-ink", className)}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="stroke-paper" strokeWidth={11}>
        <path d="M182 103Q248 167 264 90" />
        <path d="M92 154Q88 177 76 201M166 152Q163 179 174 200M66 103C13 99 10 151 53 157" />
      </g>

      <g className="fill-surface">
        <path d="M62 192L88 197 84 219H21Q19 204 35 200L53 201Z" />
        <path d="M159 198 181 190 195 199Q225 193 225 220H162Z" />
      </g>
      <path
        d="M56 189 92 196 89 205 52 198Z M154 195 185 185 189 194 157 204Z"
        className="fill-pink"
      />
      <path
        d="M22 215H86V223H21ZM161 215H225V223H162Z"
        className="fill-purple"
      />
      <path d="m44 200 3 6m6-7 3 6m142-6-3 6m-7-8-3 6" strokeWidth={3} />
      <path
        d="M40 143Q53 130 62 142L74 154Q77 166 62 166L54 163Q44 169 39 161Q35 154 40 143Z"
        className="fill-surface"
      />

      <g transform="translate(39 10) scale(1.7) rotate(-7 50 50)">
        <path
          d={MARK_PATH}
          className="fill-yellow stroke-paper"
          strokeWidth={10}
        />
        <path d={MARK_PATH} className="fill-yellow" strokeWidth={4.2} />
        <path d="M37 45v7M59 45v7" strokeWidth={6.3} />
        <path d="M41 60Q48 68 55 60" strokeWidth={3.7} />
        <g className="stroke-none" fill="#ff7899">
          <ellipse cx="28" cy="57" rx="5" ry="3" />
          <ellipse cx="68" cy="57" rx="5" ry="3" />
        </g>
      </g>

      <g transform="translate(48 0)">
        <g
          className={cn(
            "origin-[216px_92px] motion-safe:group-hover:animate-wave",
            isWaving && "motion-safe:animate-wave",
          )}
          onAnimationEnd={() => setIsWaving(false)}
        >
          <path
            d="M203 88Q190 80 188 63Q188 54 195 56L203 64 198 39Q197 29 207 32L214 54 217 26Q221 17 229 25L228 54 239 34Q247 29 250 38L240 63 254 52Q262 49 264 59L247 82Q239 94 222 94Z"
            className="fill-paper"
          />
          <path d="M203 64Q220 65 218 79M227 60l-3 5" />
          <rect
            x="196"
            y="85"
            width="40"
            height="15"
            rx="7"
            transform="rotate(15 216 92)"
            className="fill-pink"
          />
        </g>
        <path
          d="M177 39Q171 30 173 21M167 45l-8-10M253 90l10-9M256 101q11-3 17-11"
          className="stroke-yellow"
        />
      </g>

      <g className="stroke-none">
        <path
          d="M14 13Q16 32 35 34Q16 36 14 55Q12 36 -7 34Q12 32 14 13Z"
          className="fill-pink motion-safe:animate-sparkle"
          style={{ animationDuration: "3.2s" }}
        />
        <path
          d="M268 147Q270 167 290 169Q270 171 268 191Q266 171 246 169Q266 167 268 147Z"
          className="fill-purple motion-safe:animate-sparkle"
          style={{ animationDuration: "3.8s" }}
        />
        <path
          d="M113 9Q115 22 128 24Q115 26 113 39Q111 26 98 24Q111 22 113 9Z"
          className="fill-mint motion-safe:animate-sparkle"
          style={{ animationDuration: "2.9s" }}
        />
      </g>
    </svg>
  );
}
