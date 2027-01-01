import { Sparkle } from "@miroiu.dev/components/illustrations/sparkle";
import { cn } from "@miroiu.dev/utils/cn";

const HAND_PATH =
  "M91 145Q84 134 94 130Q98 120 109 125L134 128Q147 127 147 135Q147 143 130 143Q132 155 124 163Q106 175 91 145Z";

interface ShyBrainProps {
  className?: string;
}

export function ShyBrain({ className }: ShyBrainProps) {
  return (
    <svg
      viewBox="0 0 300 185"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="bounce-part brain-body">
        <g transform="rotate(5 150 95)" className="sticker-shadow">
          <path
            fill="#ff94bf"
            d="M150 40C139 19 104 24 99 45Q70 46 70 75Q45 97 70 120Q73 151 106 145Q128 164 150 146Q171 166 196 145Q227 148 230 117Q257 91 228 69Q227 44 199 45Q180 10 150 40Z"
          />
          <path
            d="M150 40Q156 57 147 69M99 45Q91 62 106 67M70 75Q80 66 89 78M199 45Q205 64 190 66M228 69Q216 62 212 77M116 55Q134 56 127 72M177 52Q163 57 171 70M71 120Q75 108 88 113M230 117Q227 109 214 112M150 146Q147 139 152 134"
            strokeWidth={3}
          />
          <path d="M117 93v9M181 93v9" strokeWidth={9} className="brain-eyes" />
          <path d="M139 113q10 12 20 0M108 84l10-4m62 0 10 4" strokeWidth={3} />
          <path
            d="m98 106-4 8m13-8-4 8m93-8-4 8m13-8-4 8"
            stroke="#ed467e"
            strokeWidth={4}
            className="bounce-part brain-blush"
          />
          <g className="fill-paper">
            <path d={HAND_PATH} />
            <path d={HAND_PATH} transform="translate(300 0) scale(-1 1)" />
          </g>
          <path d="m94 130 9 2m103-2-9 2" strokeWidth={3} />
        </g>
      </g>
      <path
        fill="#ff658f"
        d="M235 27C236 7 211 9 215 26Q218 37 237 43Q259 27 250 19Q242 12 235 27Z"
        className="bounce-part brain-heart"
      />
      <path d="M53 88 36 82m22-8L44 62M248 106l20-8m-17 20 16 2" />
      <Sparkle x={64} y={29} scale={0.65} className="fill-paper" />
      <Sparkle x={258} y={65} scale={0.5} className="fill-yellow" />
    </svg>
  );
}
