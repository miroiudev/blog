import { CoverCanvas, type CoverProps } from "./cover-canvas";

export function TerminalCover({ className }: CoverProps) {
  return (
    <CoverCanvas className={className}>
      <g transform="rotate(6 200 100)">
        <rect x="111" y="41" width="183" height="123" rx="12" fill="#fff" />
        <rect x="105" y="35" width="183" height="123" rx="12" fill="#191816" />
        <path
          d="m135 74 28 24-28 24m45 0h46"
          stroke="#77e9c2"
          strokeWidth="8"
        />
      </g>
    </CoverCanvas>
  );
}
