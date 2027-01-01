import { CoverCanvas, type CoverProps } from "./cover-canvas";

export function BrowserCover({ className }: CoverProps) {
  return (
    <CoverCanvas className={className}>
      <g transform="rotate(-7 200 107)">
        <rect x="117" y="42" width="171" height="126" rx="11" fill="#191816" />
        <rect x="110" y="35" width="171" height="126" rx="11" fill="#fff9ee" />
        <path d="M110 64h171" />
        <circle cx="125" cy="50" r="4" fill="salmon" />
        <circle cx="139" cy="50" r="4" fill="gold" />
        <circle cx="153" cy="50" r="4" fill="#64dbb6" />
        <path
          strokeWidth="7"
          d="m174 97-17 14 17 14m42-28 17 14-17 14m-13-37-15 46"
        />
      </g>
      <g transform="translate(252 108) rotate(-17) scale(1.13)">
        <path d="m4 3 33 33-15 1 11 19-9 5-10-20-10 11Z" fill="#ffdc4c" />
      </g>
    </CoverCanvas>
  );
}
