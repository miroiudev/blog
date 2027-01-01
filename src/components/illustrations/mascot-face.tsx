interface MascotFaceProps {
  winks?: boolean;
}

export function MascotFace({ winks = false }: MascotFaceProps) {
  return (
    <>
      <g
        className="fill-none stroke-ink"
        strokeWidth={6.3}
        strokeLinecap="round"
      >
        <path d="M37 45v7" />
        <path d="M59 45v7" className={winks ? "mascot-eye" : undefined} />
        {winks && (
          <path
            d="M53 51Q59 43 65 51"
            strokeWidth={4.3}
            className="mascot-wink"
          />
        )}
        <path
          d="M41 60Q48 68 55 60"
          strokeWidth={3.7}
          className={winks ? "mascot-smile" : undefined}
        />
      </g>
      <g
        fill="#ff7899"
        className={winks ? "mascot-cheeks stroke-none" : "stroke-none"}
      >
        <ellipse cx="28" cy="57" rx="5" ry="3" />
        <ellipse cx="68" cy="57" rx="5" ry="3" />
      </g>
    </>
  );
}
