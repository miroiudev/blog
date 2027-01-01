import type { ReactNode } from "react";
import { cn } from "@miroiu.dev/utils/cn";

interface WinkClassNames {
  eye: string;
  wink: string;
  smile?: string;
  cheeks?: string;
}

const WINK_CLASS_NAMES = {
  hold: {
    eye: "mascot-eye",
    wink: "mascot-wink",
    smile: "mascot-smile",
    cheeks: "mascot-cheeks",
  },
  once: {
    eye: "mascot-eye-once",
    wink: "mascot-wink-once",
    smile: "mascot-smile",
  },
  eye: {
    eye: "mascot-eye",
    wink: "mascot-wink",
  },
} satisfies Record<string, WinkClassNames>;

const MOUTH_PATHS = {
  happy: "M41 60Q48 68 55 60",
  sad: "M41 65Q48 58 55 65",
};

const MARK_PATH =
  "M8 83V19Q8 13 14 13H29Q33 13 35 17L48 39L61 17Q63 13 67 13H82Q88 13 88 19V83Q88 87 84 87H66Q62 87 62 83V64L52 79Q48 85 44 79L34 64V83Q34 87 30 87H12Q8 87 8 83Z";

interface HeadProps {
  children: ReactNode;
}

function Head({ children }: HeadProps) {
  return (
    <g
      transform="rotate(-7 50 50)"
      className="stroke-ink"
      strokeWidth={4.2}
      strokeLinejoin="round"
    >
      {children}
    </g>
  );
}

function Mark() {
  return <path d={MARK_PATH} className="fill-yellow" />;
}

function MarkShadow() {
  return <path d={MARK_PATH} transform="translate(4 5)" className="fill-ink" />;
}

function MarkOutline() {
  return (
    <path d={MARK_PATH} className="fill-yellow stroke-paper" strokeWidth={10} />
  );
}

interface FaceProps {
  mood?: keyof typeof MOUTH_PATHS;
  wink?: keyof typeof WINK_CLASS_NAMES;
}

function Face({ mood = "happy", wink }: FaceProps) {
  const classNames: WinkClassNames | undefined = wink && WINK_CLASS_NAMES[wink];

  return (
    <>
      <g
        className="fill-none stroke-ink"
        strokeWidth={6.3}
        strokeLinecap="round"
      >
        <path d="M37 45v7" />
        <path d="M59 45v7" className={classNames?.eye} />
        {classNames && (
          <path
            d="M53 51Q59 43 65 51"
            strokeWidth={4.3}
            className={classNames.wink}
          />
        )}
        <path
          d={MOUTH_PATHS[mood]}
          strokeWidth={3.7}
          className={classNames?.smile}
        />
      </g>
      <g fill="#ff7899" className={cn("stroke-none", classNames?.cheeks)}>
        <ellipse cx="28" cy="57" rx="5" ry="3" />
        <ellipse cx="68" cy="57" rx="5" ry="3" />
      </g>
    </>
  );
}

interface LimbsProps {
  className?: string;
}

function Limbs({ className }: LimbsProps) {
  return (
    <>
      <path
        d="M92 154Q88 177 76 201M166 152Q163 179 174 200M66 103C13 99 10 151 53 157"
        strokeWidth={11}
        className={className}
      />
      <g className="fill-surface">
        <path d="M62 192L88 197 84 219H21Q19 204 35 200L53 201Z" />
        <path d="M159 198 181 190 195 199Q225 193 225 220H162Z" />
      </g>
      <path
        d="M56 189 92 196 89 205 52 198Z M154 195 185 185 189 194 157 204Z"
        className="fill-pink"
      />
      <path
        d="M22 215H86V223H21ZM161 215H225V223H162Z"
        className="fill-purple"
      />
      <path d="m44 200 3 6m6-7 3 6m142-6-3 6m-7-8-3 6" strokeWidth={3} />
      <path
        d="M40 143Q53 130 62 142L74 154Q77 166 62 166L54 163Q44 169 39 161Q35 154 40 143Z"
        className="fill-surface"
      />
    </>
  );
}

export const Mascot = {
  Head,
  Mark,
  MarkOutline,
  MarkShadow,
  Face,
  Limbs,
};
