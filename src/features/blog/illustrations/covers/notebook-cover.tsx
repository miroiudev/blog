import { CoverCanvas, type CoverProps } from "./cover-canvas";

export function NotebookCover({ className }: CoverProps) {
  return (
    <CoverCanvas className={className}>
      <g transform="rotate(-9 200 100)">
        <rect x="135" y="28" width="128" height="149" fill="#191919" rx="9" />
        <rect x="129" y="22" width="128" height="149" fill="#ffdb4a" rx="9" />
        <path d="M149 22v149" />
        <path
          d="M122 44h15m-15 26h15m-15 26h15m-15 26h15m-15 26h15"
          strokeWidth="6"
        />
        <path d="M173 54h63v47h-63z" fill="#fff" />
        <path d="M184 70h40m-40 12h26" />
      </g>
    </CoverCanvas>
  );
}
