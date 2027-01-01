import type { StaticImageData } from "next/image";
import { FigureCaption } from "./figure-caption";

interface VideoProps {
  src: string;
  poster: StaticImageData;
  label: string;
  caption: string;
}

export function Video({ src, poster, label, caption }: VideoProps) {
  return (
    <figure className="not-prose my-8">
      <video
        controls
        playsInline
        preload="none"
        src={src}
        poster={poster.src}
        width={poster.width}
        height={poster.height}
        aria-label={label}
        className="block h-auto w-full overflow-hidden rounded-[18px] border-[2.5px] border-ink bg-surface shadow-[4px_4px_0_var(--ink)]"
      />
      <FigureCaption>{caption}</FigureCaption>
    </figure>
  );
}
