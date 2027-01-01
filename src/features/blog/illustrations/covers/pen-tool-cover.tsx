import { CoverCanvas, type CoverProps } from "./cover-canvas";

export function PenToolCover({ className }: CoverProps) {
  return (
    <CoverCanvas lowStarY={96} className={className}>
      <path d="M61 144C141 144 123 67 200 67S260 144 339 144" strokeWidth="4" />
      <path d="M105 67h190" />
      <g fill="#ffdb4d">
        <circle cx="105" cy="67" r="7" />
        <circle cx="295" cy="67" r="7" />
      </g>
      <path
        fill="white"
        d="M53 136h16v16H53zM331 136h16v16h-16zM190 57h20v20h-20z"
      />
      <g transform="translate(197 86) rotate(-17)">
        <path d="M0 0-42 64l17 19h50l17-19Z" fill="#fff9ee" />
        <path d="M0 0v42" />
        <circle cy="48" r="7" fill="#ff8fc4" />
        <rect x="-33" y="80" width="66" height="17" fill="#aea0ff" rx="5" />
        <path d="M-26 97v24h52V97" fill="#191816" />
      </g>
    </CoverCanvas>
  );
}
