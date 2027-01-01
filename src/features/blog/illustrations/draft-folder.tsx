import { cn } from "@miroiu.dev/utils/cn";

interface DraftFolderProps {
  className?: string;
}

export function DraftFolder({ className }: DraftFolderProps) {
  return (
    <svg
      viewBox="0 0 310 192"
      aria-hidden
      className={cn("group", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        className="fill-yellow"
        d="M29 14Q31 32 48 34Q31 36 29 54Q27 36 10 34Q27 32 29 14Z"
      />
      <path
        className="fill-mint"
        d="M282 84q2 13 14 15-12 2-14 15-2-13-14-15 12-2 14-15Z"
      />
      <path d="M40 104l-14-4m17 15-12 5" strokeWidth="4" />
      <g transform="rotate(-6 140 107)">
        <path
          fill="var(--ink)"
          d="M61 159V54q0-10 10-10h41l17 16h82q10 0 10 10v89q0 10-10 10H71q-10 0-10-10Z"
        />
        <path
          fill="#9475e8"
          d="M55 153V48q0-10 10-10h41l17 16h82q10 0 10 10v89q0 10-10 10H65q-10 0-10-10Z"
        />
        <g transform="rotate(13 143 84)">
          <path className="fill-surface" d="M88 25h89l21 21v93H88Z" />
          <path className="fill-pink" d="M177 25v21h21Z" />
          <path d="M104 43h50m-50 13h28" />
        </g>
        <path
          className="fill-purple"
          d="M55 153 49 84q-1-10 10-10h150q10 0 9 10l-3 69q0 10-10 10H65q-10 0-10-10Z"
        />
        <path d="M103 106v9m58-9v9" strokeWidth="9" />
        <path d="M120 123q12 18 24 0" strokeWidth="5" />
        <path className="stroke-pink" d="M86 123h10m73 0h10" strokeWidth="8" />
      </g>
      <path d="M197 177q-24 6-12-5t-16-3" strokeWidth="3" />
      <g className="draft-pencil-write">
        <g transform="translate(201 175) rotate(25)">
          <path
            fill="var(--ink)"
            transform="translate(4 2)"
            d="M0 0-17-35v-113q0-9 9-9H8q9 0 9 9v113Z"
          />
          <path
            className="fill-yellow"
            d="M0 0-17-35v-113q0-9 9-9H8q9 0 9 9v113Z"
          />
          <path className="fill-pink" d="M-17-129v-19q0-9 9-9H8q9 0 9 9v19Z" />
          <path className="fill-paper" d="M-17-133h34v12h-34Z" />
          <path d="M-5-120v82M6-120v82" strokeWidth="2.6" />
          <path className="fill-paper" d="M0 0-17-35l11-6 6 6 6-6 11 6Z" />
          <path fill="var(--ink)" d="M0 0-6-12H6Z" />
        </g>
      </g>
      <path d="M225 15l5 8m-19 0 8 6" strokeWidth="4" />
    </svg>
  );
}
