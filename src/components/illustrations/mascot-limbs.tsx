interface MascotLimbsProps {
  className?: string;
}

export function MascotLimbs({ className }: MascotLimbsProps) {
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
