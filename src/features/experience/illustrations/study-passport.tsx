import { cn } from "@miroiu.dev/utils/cn";

const STAR_ANGLES = Array.from({ length: 12 }, (_, index) => index * 30);

interface StudyPassportProps {
  className?: string;
}

export function StudyPassport({ className }: StudyPassportProps) {
  return (
    <svg
      viewBox="0 0 256 160"
      aria-hidden
      className={cn("overflow-visible fill-none stroke-current", className)}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        strokeDasharray="5 8"
        d="M13 105C20 69 57 77 44 99S3 74 68 48M218 44Q227 50 231 65"
      />
      <g transform="rotate(-12 106 86)">
        <rect
          x="66"
          y="22"
          width="97"
          height="125"
          rx="10"
          className="fill-current"
        />
        <rect x="61" y="18" width="97" height="125" rx="10" fill="#4355cc" />
        <path d="M73 19v123" />
        <g strokeWidth={3} className="stroke-yellow">
          <circle cx="115" cy="82" r="25" />
          <ellipse cx="115" cy="82" rx="11" ry="25" />
          <path d="M90 82h50m-44-15q19 9 38 0m-38 30q19-9 38 0M96 124h38" />
        </g>
        <g className="fill-yellow stroke-none">
          {STAR_ANGLES.map((angle) => (
            <path
              key={angle}
              transform={`rotate(${angle} 115 82)`}
              d="m115 40 1.6 3.2 3.6.5-2.6 2.5.6 3.5-3.2-1.6-3.2 1.6.6-3.5-2.6-2.5 3.6-.5Z"
            />
          ))}
        </g>
      </g>
      <g className="school-part passport-stamp">
        <g transform="rotate(13 181 106)">
          <circle cx="184" cy="109" r="40" className="fill-current" />
          <circle cx="181" cy="105" r="40" className="fill-white" />
          <circle
            cx="181"
            cy="105"
            r="33"
            strokeDasharray="3 5"
            strokeWidth={2.5}
            className="fill-paper"
          />
          <path d="M156 91h50v28h-50Z" className="fill-white" />
          <path
            fill="#f45372"
            d="M158 105h46v12h-46Z"
            className="stroke-none"
          />
        </g>
      </g>
      <path
        d="M198 16q2 15 17 17-15 2-17 17-2-15-17-17 15-2 17-17Z"
        className="fill-yellow"
      />
    </svg>
  );
}
