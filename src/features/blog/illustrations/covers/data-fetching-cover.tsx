import { CoverFrame, type CoverProps } from "./cover-frame";

const SYNC_ARROW_PATH =
  "M212 43q37-28 68 10l10-6-3 32-32-10 10-6q-18-27-53-20Z";

export function DataFetchingCover({ className }: CoverProps) {
  return (
    <CoverFrame strokeWidth={3.6} className={className}>
      <path
        d="M56 83q2 14 15 16-13 2-15 16-2-14-15-16 13-2 15-16Z"
        fill="#fffdf8"
      />
      <path
        d="M322 41q2 17 18 19-16 2-18 19-2-17-18-19 16-2 18-19Z"
        fill="#ffda50"
      />
      <path
        d="M88 46 77 35m23 4-4-15M320 146l16 7m-24 4 9 13"
        strokeWidth="4"
      />
      <g transform="rotate(-8 144 99)">
        <path
          d="M86 63v74a58 21 0 0 0 116 0V63a58 21 0 0 0-116 0"
          transform="translate(5 6)"
          fill="#191816"
        />
        <path d="M86 63v74a58 21 0 0 0 116 0V63" fill="#83ecc0" />
        <path d="M86 100a58 21 0 0 0 116 0v-37H86Z" fill="#ff96c9" />
        <ellipse cx="144" cy="63" rx="58" ry="21" fill="#fffaf1" />
        <ellipse cx="144" cy="63" rx="38" ry="9" fill="#ffda50" />
        <path d="M111 96v5m37-1v5" strokeWidth="6" />
        <path d="M122 105q6 9 13 1" />
        <path d="M102 129l6 3m6 2 6 2" strokeWidth="5" />
      </g>
      <path d={SYNC_ARROW_PATH} transform="translate(0 4)" fill="#191816" />
      <path d={SYNC_ARROW_PATH} fill="#ffda50" />
      <g transform="rotate(6 251 128)">
        <rect x="198" y="95" width="115" height="80" rx="11" fill="#191816" />
        <rect x="192" y="89" width="115" height="80" rx="11" fill="#191816" />
        <g stroke="#86e4ff" strokeWidth="3.5">
          <ellipse cx="249" cy="129" rx="34" ry="12" />
          <ellipse
            cx="249"
            cy="129"
            rx="34"
            ry="12"
            transform="rotate(60 249 129)"
          />
          <ellipse
            cx="249"
            cy="129"
            rx="34"
            ry="12"
            transform="rotate(-60 249 129)"
          />
        </g>
        <circle cx="249" cy="129" r="8" fill="#ffda50" />
        <path d="M180 165h138v4q0 11-11 11H191q-11 0-11-11Z" fill="#fffaf1" />
        <path d="M237 171h22" />
      </g>
    </CoverFrame>
  );
}
