import { CoverFrame, type CoverProps } from "./cover-frame";

const GAUGE_PATH = "M201 159a57 57 0 0 1 114 0v5q0 8-8 8h-98q-8 0-8-8Z";
const BOLT_PATH = "M279 20h27l-17 26h17l-39 43 9-31h-15Z";

export function ReactCover({ className }: CoverProps) {
  return (
    <CoverFrame strokeWidth={3.6} className={className}>
      <path d="M66 87h30m-50 17h40m-17 17h20" strokeWidth="5" />
      <path
        d="M84 23q2 15 16 17-14 2-16 17-2-15-16-17 14-2 16-17Z"
        fill="#ffda50"
      />
      <path
        d="M323 118q2 15 16 17-14 2-16 17-2-15-16-17 14-2 16-17Z"
        transform="translate(15 -9)"
        fill="#fffdf8"
      />
      <path
        d="M116 143q2 11 12 13-10 2-12 13-2-11-12-13 10-2 12-13Z"
        transform="translate(-18 6)"
        fill="#ff96c9"
      />
      <g transform="rotate(-7 174 99)">
        <circle cx="181" cy="106" r="73" fill="#191816" />
        <circle cx="174" cy="99" r="73" fill="#fffaf1" />
        <circle cx="174" cy="99" r="62" fill="#191816" />
        <g stroke="#86e4ff" strokeWidth="5">
          <ellipse cx="174" cy="99" rx="50" ry="19" />
          <ellipse
            cx="174"
            cy="99"
            rx="50"
            ry="19"
            transform="rotate(60 174 99)"
          />
          <ellipse
            cx="174"
            cy="99"
            rx="50"
            ry="19"
            transform="rotate(-60 174 99)"
          />
        </g>
        <circle cx="174" cy="99" r="12" fill="#ffda50" />
      </g>
      <g transform="rotate(6 258 134)">
        <path d={GAUGE_PATH} transform="translate(5 6)" fill="#191816" />
        <path d={GAUGE_PATH} fill="#fffdf8" />
        <path d="M211 157a47 47 0 0 1 94 0Z" fill="#83ecc0" />
        <path d="M258 157v-47a47 47 0 0 1 47 47Z" fill="#ffda50" />
        <path d="M258 157l33-33q14 14 14 33Z" fill="#ff96c9" />
        <path d="M255 151l41-34-32 44Z" fill="#ff816e" />
        <circle cx="258" cy="157" r="8" fill="#191816" />
        <path d="M220 141l5 2m4-15 4 4m9-14 2 6m14-13v6m16-3-2 6" />
      </g>
      <g transform="rotate(12 282 55)">
        <path d={BOLT_PATH} transform="translate(4 4)" fill="#191816" />
        <path d={BOLT_PATH} fill="#ffda50" />
      </g>
    </CoverFrame>
  );
}
