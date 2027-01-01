import { Mascot } from "@miroiu.dev/components/illustrations/mascot";

interface ReadingMascotProps {
  className?: string;
}

export function ReadingMascot({ className }: ReadingMascotProps) {
  return (
    <svg
      viewBox="0 0 246 210"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse
        cx="125"
        cy="199"
        rx="104"
        ry="7"
        stroke="none"
        fill="var(--ink)"
      />
      <path d="M52 121Q2 120 31 161M192 116Q245 112 218 161" strokeWidth="11" />
      <path
        className="fill-mint"
        d="M22 30q2 13 14 15-12 1-14 15-2-14-14-15 12-2 14-15Z"
      />
      <path
        className="fill-pink"
        d="M219 8q2 16 17 18-15 1-17 18-2-17-17-18 15-2 17-18Z"
      />
      <g transform="translate(39 10) scale(1.7)">
        <Mascot.Head>
          <Mascot.MarkShadow />
          <Mascot.Mark />
          <Mascot.Face wink="hold" />
        </Mascot.Head>
      </g>
      <path
        className="fill-purple"
        d="M62 149Q22 129 16 155q-3 27 37 40l39-10m88-36q42-21 49 6 4 26-37 40l-39-10"
      />
      <path
        className="fill-surface"
        d="M48 192Q11 176 18 153q14-13 30 10l13 27Zm151 0q36-16 29-39-14-13-30 10l-13 27Z"
      />
      <path
        className="fill-paper"
        d="M59 118Q91 115 123 133Q152 115 188 118v55H59Z"
      />
      <path className="fill-pink" d="m51 125 72 16 72-16-5 60-67 13-67-13Z" />
      <path d="M123 142v55m16-39 33-7m-33 17 19-4" />
      <path
        className="fill-surface"
        d="M41 144q14-16 27 3-6 3-4 11-2 10-18 9-12-9-5-23Zm163 0q-14-16-27 3 6 3 4 11 2 10 18 9 12-9 5-23Z"
      />
      <path d="M76 151l-8 6 8 8m20-10 8 8-8 6m-7-17-7 19" strokeWidth="3" />
    </svg>
  );
}
