import { Mascot } from "@miroiu.dev/components/illustrations/mascot";

function Bandage() {
  return (
    <g transform="translate(459 149) rotate(37)" strokeWidth={4}>
      <rect
        x="-41"
        y="-14"
        width="82"
        height="28"
        rx="14"
        className="fill-peach"
      />
      <rect
        x="-13"
        y="-14"
        width="26"
        height="28"
        rx="4"
        className="fill-paper"
      />
      <path d="M-28-4h.3m4 8h.3M24-4h.3m4 8h.3" />
    </g>
  );
}

export function BandagedMascot() {
  return (
    <g transform="rotate(-3 400 205)">
      <rect
        x="297"
        y="103"
        width="220"
        height="226"
        rx="103"
        className="fill-current"
      />
      <rect
        x="290"
        y="96"
        width="220"
        height="226"
        rx="103"
        className="fill-mint"
      />
      <rect
        x="315"
        y="122"
        width="170"
        height="174"
        rx="80"
        className="fill-paper"
      />
      <path
        d="M324 144q14-20 41-28m-51 49 2-5"
        strokeWidth={7}
        className="stroke-paper"
      />

      <g transform="translate(328 133) scale(1.48)">
        <Mascot.Head>
          <Mascot.MarkShadow />
          <Mascot.Mark />
          <Mascot.Face mood="sad" wink="eye" />
        </Mascot.Head>
      </g>
      <Bandage />
    </g>
  );
}
