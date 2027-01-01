import { CoverCanvas, type CoverProps } from "./cover-canvas";

export function SlidersCover({ className }: CoverProps) {
  return (
    <CoverCanvas className={className}>
      <g transform="rotate(10 200 100)">
        <rect x="127" y="34" width="155" height="138" rx="19" fill="#191816" />
        <rect x="120" y="28" width="155" height="138" rx="19" fill="#fff9ee" />
        <path d="M142 62h111m-111 34h111m-111 34h111" strokeWidth="6" />
        <g fill="#ff96bb">
          <circle cx="175" cy="62" r="12" />
          <circle cx="227" cy="96" r="12" />
          <circle cx="188" cy="130" r="12" />
        </g>
      </g>
    </CoverCanvas>
  );
}
