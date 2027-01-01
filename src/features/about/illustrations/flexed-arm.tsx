import { Sparkle } from "@miroiu.dev/components/illustrations/sparkle";
import { cn } from "@miroiu.dev/utils/cn";

interface FlexedArmProps {
  className?: string;
}

export function FlexedArm({ className }: FlexedArmProps) {
  return (
    <svg
      viewBox="0 0 300 185"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="bounce-part arm-flex sticker-shadow">
        <path
          fill="#ffab77"
          d="M87 64 79 48Q76 42 82 35L98 17Q102 13 109 14L132 19Q139 20 141 26L149 45Q152 53 145 56L129 63Q124 66 118 63L111 60 113 69Q120 89 116 113C127 86 158 78 181 94Q209 65 235 91L235 144Q214 167 177 164L95 168Q62 170 64 147Q66 106 87 64Z"
        />
        <path
          fill="#f78459"
          d="M67 146Q79 161 142 154Q222 151 233 125V143Q211 166 173 162L98 166Q63 168 67 146"
          className="stroke-none"
        />
        <path d="M99 48Q105 57 115 56L125 52Q131 48 126 43L114 36 109 41M120 56Q122 63 129 63M135 41 140 56M88 64Q99 70 111 60M181 94Q189 100 191 109M116 113 112 123" />
        <path
          d="M80 66Q96 74 113 64L117 82Q99 92 76 84Z"
          className="fill-purple"
        />
        <path d="M80 76Q97 83 114 74" className="stroke-paper" />
        <path d="M133 132v-6m28 6v-6" strokeWidth={6} />
        <path d="M141 138Q148 146 155 138" strokeWidth={3} />
        <path
          d="M188 12 158 45H174L166 69 202 33H184Z"
          className="bounce-part arm-bolt fill-surface"
        />
      </g>
      <path d="m52 76-16-9m22-4L44 44m28 7-5-17M246 108l16-9m-15 21 21 2" />
      <Sparkle x={30} y={130} scale={0.65} className="fill-paper" />
      <Sparkle x={228} y={47} scale={0.8} className="fill-pink" />
    </svg>
  );
}
