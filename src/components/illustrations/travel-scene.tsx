import { cn } from "@miroiu.dev/utils/cn";

interface TravelSceneProps {
  className?: string;
}

export function TravelScene({ className }: TravelSceneProps) {
  return (
    <svg
      viewBox="0 0 360 245"
      aria-hidden
      className={cn(
        "group overflow-visible fill-none stroke-current",
        className,
      )}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="181" cy="127" r="95" className="fill-yellow" />
      <path d="M60 224h245M42 224h5m274 0h19" />
      <g className="fill-white">
        <path d="M53 113a16 16 0 0 1 15-24 23 23 0 0 1 44 2 13 13 0 0 1 10 22Z" />
        <path d="M249 171a12 12 0 0 1 12-18 17 17 0 0 1 33-1 14 14 0 0 1 17 19Z" />
      </g>
      <path
        strokeDasharray="6 10"
        strokeWidth={3}
        d="M26 184C-8 147 51 115 56 149S11 168 20 134Q29 94 137 90"
      />
      <g transform="rotate(-19 219 76)">
        <path d="M183 65 152 12h26l58 53Z" className="fill-purple" />
        <path
          d="M126 81 110 34h18l27 26h116q21 0 37 17 11 12-18 13H145Z"
          className="fill-white"
        />
        <path d="M267 61l7 13h29" className="fill-pink" />
        <path d="M190 80l-53 56h31l81-56" className="fill-purple" />
        <path d="M167 71v3m17-3v3m17-3v3m17-3v3m17-3v3" strokeWidth={7} />
      </g>
      <g transform="rotate(8 122 184)">
        <rect
          x="95"
          y="122"
          width="50"
          height="34"
          rx="8"
          className="fill-paper"
        />
        <rect
          x="105"
          y="131"
          width="30"
          height="18"
          rx="3"
          className="fill-mint"
        />
        <rect
          x="53"
          y="141"
          width="136"
          height="81"
          rx="13"
          className="fill-current"
        />
        <rect
          x="49"
          y="136"
          width="136"
          height="81"
          rx="13"
          className="fill-pink"
        />
        <path d="M69 137h11v79H69zm85 0h11v79h-11z" className="fill-paper" />
        <path
          d="M103 169v7m28-7v7"
          strokeWidth={5}
          className="blink-eyes [--blink-duration:320ms] [--blink-easing:ease-in-out]"
        />
        <path d="M110 183q7 9 14 0" strokeWidth={5} />
      </g>
      <path
        d="M323 64q2 19 20 21-18 2-20 21-2-19-20-21 18-2 20-21ZM74 12q2 14 15 16-13 2-15 16-2-14-15-16 13-2 15-16Z"
        className="fill-pink"
      />
    </svg>
  );
}
