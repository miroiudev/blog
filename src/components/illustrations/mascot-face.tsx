import { cn } from "@miroiu.dev/utils/cn";

interface WinkClassNames {
  eye: string;
  wink: string;
  smile: string;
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
} satisfies Record<string, WinkClassNames>;

export interface MascotFaceProps {
  wink?: keyof typeof WINK_CLASS_NAMES;
}

export function MascotFace({ wink }: MascotFaceProps) {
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
          d="M41 60Q48 68 55 60"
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
