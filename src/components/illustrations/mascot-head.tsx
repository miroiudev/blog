import { MARK_PATH } from "./mark-path";
import { MascotFace, type MascotFaceProps } from "./mascot-face";

export function MascotHead(props: MascotFaceProps) {
  return (
    <g transform="rotate(-7 50 50)">
      <g className="stroke-ink" strokeWidth={4.2} strokeLinejoin="round">
        <path d={MARK_PATH} transform="translate(4 5)" className="fill-ink" />
        <path d={MARK_PATH} className="fill-yellow" />
      </g>
      <MascotFace {...props} />
    </g>
  );
}
