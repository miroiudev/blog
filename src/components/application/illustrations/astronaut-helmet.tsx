import { Mascot } from "@miroiu.dev/components/illustrations/mascot";

export function AstronautHelmet() {
  return (
    <g className="helmet-tilt">
      <g transform="rotate(-5 400 160)">
        <path d="M458 76 489 26" strokeWidth={7} />
        <circle cx="490" cy="24" r="13" className="fill-pink" />

        <path d="M333 236v29q0 20 67 20t67-20v-29" className="fill-current" />
        <path d="M330 230v29q0 20 67 20t67-20v-29" className="fill-paper" />
        <path d="M345 253v11m13-8v11m13-8v11" strokeWidth={4} />
        <circle cx="438" cy="267" r="4" strokeWidth={3} className="fill-mint" />
        <circle cx="452" cy="262" r="4" strokeWidth={3} className="fill-pink" />

        <circle cx="404" cy="156" r="110" className="fill-current" />
        <circle cx="400" cy="150" r="110" className="fill-paper" />
        <g className="fill-yellow">
          <rect x="278" y="126" width="32" height="65" rx="13" />
          <rect x="490" y="126" width="32" height="65" rx="13" />
        </g>
        <path d="M290 146v22m220-22v22" strokeWidth={4} />

        <rect
          x="304"
          y="73"
          width="192"
          height="163"
          rx="77"
          strokeWidth={6}
          className="fill-mint"
        />
        <g className="stroke-paper">
          <path d="M320 135Q329 99 366 91m10-2h10" strokeWidth={8} />
          <path d="M471 190l-7 9m15-22-1 3" strokeWidth={6} />
        </g>

        <g transform="translate(336 92) scale(1.33)">
          <Mascot.Head>
            <Mascot.MarkShadow />
            <Mascot.Mark />
            <Mascot.Face wink="eye" />
          </Mascot.Head>
        </g>
      </g>
    </g>
  );
}
