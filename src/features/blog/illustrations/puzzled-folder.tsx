import { cn } from "@miroiu.dev/utils/cn";

interface PuzzledFolderProps {
  className?: string;
}

export function PuzzledFolder({ className }: PuzzledFolderProps) {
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
        d="M37 20Q39 38 56 40Q39 42 37 60Q35 42 18 40Q35 38 37 20Z"
      />
      <path
        className="fill-mint"
        d="M268 85Q270 98 282 100Q270 102 268 115Q266 102 254 100Q266 98 268 85Z"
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
          <path d="M104 43h50m-50 13h72m-72 13h48" />
        </g>
        <path
          className="fill-purple"
          d="M55 153 49 84q-1-10 10-10h150q10 0 9 10l-3 69q0 10-10 10H65q-10 0-10-10Z"
        />
        <path d="M102 107v10" strokeWidth="9" />
        <path d="M116 139q9-10 19-4" strokeWidth="4" />
        <path d="m93 94 13-4" strokeWidth="4" />
      </g>
      <g className="folder-lens-scan">
        <path d="m200 126 16 15" strokeWidth="14" />
        <path d="m216 143 32 30" strokeWidth="25" />
        <path d="m213 140 32 30" strokeWidth="24" />
        <path d="m213 140 32 30" strokeWidth="17" className="stroke-yellow" />
        <circle cx="176" cy="104" r="44" fill="var(--ink)" />
        <circle cx="173" cy="101" r="43" className="fill-pink" />
        <circle cx="173" cy="101" r="33" className="fill-surface" />
        <ellipse cx="176" cy="102" rx="11" ry="17" fill="var(--ink)" />
        <circle cx="180" cy="95" r="4" fill="white" stroke="none" />
        <path
          d="M149 99q1-12 12-18"
          className="stroke-purple"
          strokeWidth="5"
        />
      </g>
      <g transform="rotate(14 236 38)">
        <path d="M221 27c0-20 33-20 33 0 0 14-17 11-17 22" strokeWidth="13" />
        <path
          d="M221 27c0-20 33-20 33 0 0 14-17 11-17 22"
          className="stroke-yellow"
          strokeWidth="6"
        />
        <circle cx="237" cy="65" r="5.5" className="fill-yellow" />
      </g>
    </svg>
  );
}
