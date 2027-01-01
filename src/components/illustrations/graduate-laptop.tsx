import { cn } from "@miroiu.dev/utils/cn";

interface GraduateLaptopProps {
  className?: string;
}

export function GraduateLaptop({ className }: GraduateLaptopProps) {
  return (
    <svg
      viewBox="0 0 256 160"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M37 145H216M23 145h4m199 0h8" />
      <rect
        x="69"
        y="52"
        width="128"
        height="87"
        rx="10"
        className="fill-current"
      />
      <rect
        x="64"
        y="47"
        width="128"
        height="87"
        rx="10"
        className="fill-purple"
      />
      <rect
        x="74"
        y="57"
        width="108"
        height="67"
        rx="6"
        className="fill-mint"
      />
      <path d="M49 130H207q0 15-15 15H64q-15 0-15-15Z" className="fill-white" />
      <path d="M115 135h26M94 69l-6 5 6 5m10-13-5 16m10-13 6 5-6 5" />
      <path d="M110 92v7m36-7v7" strokeWidth={6} className="blink-eyes" />
      <path d="M121 105q7 9 14 0" />
      <path stroke="#ff73a7" strokeWidth={6} d="M99 104h6m46 0h6" />
      <g className="school-part graduation-cap">
        <g transform="rotate(-12 101 40)">
          <path d="M58 34v21q35 17 70 0V34" className="fill-yellow" />
          <path d="M31 30 92 8l61 22-61 20Z" className="fill-yellow" />
          <path d="M91 29 44 31v31" />
          <path d="M44 60q-7 0-7 17h14q0-17-7-17Z" className="fill-white" />
        </g>
      </g>
      <path d="M215 66l12-6m-20-4 6-14M44 104l-11-6m9 17-15 2" />
    </svg>
  );
}
