import { CoverFrame, type CoverProps } from "./cover-frame";

const WARNING_PATH = "M258 87q8-14 17 0l44 74q8 14-8 14h-89q-15 0-8-14Z";

export function MistakesCover({ className }: CoverProps) {
  return (
    <CoverFrame strokeWidth={3.6} className={className}>
      <path
        d="M66 54q2 17 18 19-16 2-18 19-2-17-18-19 16-2 18-19Z"
        fill="#ffda50"
      />
      <path
        d="M332 91q2 12 13 14-11 2-13 14-2-12-13-14 11-2 13-14Z"
        fill="#fffdf8"
      />
      <path
        d="M65 132l15-3m-7 19 12-9m215-92 10-13m0 23 14-6"
        strokeWidth="4"
      />
      <g transform="rotate(-7 182 99)">
        <rect x="101" y="34" width="180" height="139" rx="14" fill="#191816" />
        <rect x="94" y="27" width="180" height="139" rx="14" fill="#191816" />
        <path d="M94 58V41q0-14 14-14h152q14 0 14 14v17Z" fill="#fffaf1" />
        <circle cx="112" cy="43" r="6" fill="#ff96c9" />
        <circle cx="131" cy="43" r="6" fill="#ffda50" />
        <circle cx="150" cy="43" r="6" fill="#83ecc0" />
        <g stroke="#86e4ff" strokeWidth="4.6">
          <ellipse cx="176" cy="112" rx="49" ry="18" />
          <ellipse
            cx="176"
            cy="112"
            rx="49"
            ry="18"
            transform="rotate(60 176 112)"
          />
          <ellipse
            cx="176"
            cy="112"
            rx="49"
            ry="18"
            transform="rotate(-60 176 112)"
          />
        </g>
        <circle cx="176" cy="112" r="10" fill="#ffda50" />
      </g>
      <g transform="rotate(10 268 141)">
        <path d={WARNING_PATH} transform="translate(5 5)" fill="#191816" />
        <path d={WARNING_PATH} fill="#ffda50" />
        <path
          d="M253 120l6 6m0-6-6 6m22-6 6 6m0-6-6 6M260 146q7-10 14 0"
          strokeWidth="4.5"
        />
        <path d="M245 136h6m31 0h6" stroke="#ff816e" strokeWidth="7" />
      </g>
      <g transform="rotate(9 265 46)">
        <circle cx="269" cy="50" r="30" fill="#191816" />
        <circle cx="265" cy="46" r="30" fill="#ff96c9" />
        <path
          d="M253 32h25v6l-13 24h-10l13-22h-15Z"
          stroke="none"
          fill="#191816"
        />
      </g>
    </CoverFrame>
  );
}
