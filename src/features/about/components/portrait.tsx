"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import portrait from "@miroiu.dev/assets/images/portrait.webp";
import { Star } from "@miroiu.dev/components/illustrations/star";
import { CodeWindow } from "@miroiu.dev/features/about/illustrations/code-window";
import { usePauseOffscreen } from "@miroiu.dev/hooks/use-pause-offscreen";

export function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);

  return (
    <div
      ref={ref}
      className="relative mx-auto mt-[5%] mb-[1%] aspect-[1.08] w-[min(67%,310px)] md:mt-[7%] md:mb-[2%] md:w-4/5 lg:w-[74%]"
    >
      <div className="absolute inset-0 rounded-[12%] border-3 border-ink bg-purple shadow-[7px_7px_0_var(--ink)] before:absolute before:inset-0 before:rounded-[inherit] before:bg-[radial-gradient(#38276b66_1.1px,transparent_1.4px)] before:mask-[linear-gradient(145deg,transparent_35%,black)] before:bg-size-[9px_9px]">
        <div className="absolute inset-x-0 -top-1/4 -bottom-0.5 overflow-hidden rounded-[0_0_12%_12%/0_0_9.6%_9.6%]">
          <Image
            src={portrait}
            alt="Illustrated portrait of Gabriel Miroiu"
            sizes="(max-width: 760px) 440px, 510px"
            preload
            fetchPriority="high"
            decoding="sync"
            className="absolute bottom-[-1%] left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2"
          />
        </div>
      </div>

      <CodeWindow
        className="absolute top-[6%] left-[-14%] w-[29%] -rotate-13 drop-shadow-[3px_4px_0_var(--ink)] [--float-distance:5px] motion-safe:animate-float"
        style={{ animationDuration: "5.5s", animationDelay: "-0.5s" }}
      />
      <Star
        className="absolute top-[-12%] right-[-7%] w-[24%] rotate-9 fill-yellow drop-shadow-[2px_3px_0_var(--ink)] motion-safe:animate-float"
        strokeWidth={4}
        style={{ animationDuration: "4.8s", animationDelay: "-1.7s" }}
      />
      <Star
        className="absolute top-[9%] right-[12%] w-[11%] fill-white [--float-distance:3px] motion-safe:animate-float"
        strokeWidth={7}
        style={{ animationDuration: "4.2s", animationDelay: "-0.9s" }}
      />
      <Link
        href="/contact"
        className="absolute right-[-5%] bottom-[3%] flex -rotate-6 items-center gap-2.25 rounded-[40px] border-[2.5px] border-ink bg-mint px-[1em] py-[0.46em] text-[clamp(13px,1.2vw,18px)] font-[850] shadow-[3px_3px_0_var(--ink)] [--float-distance:3px] before:box-content before:size-[0.58em] before:rounded-full before:border-2 before:border-ink before:bg-[#16784f] motion-safe:animate-float lg:right-[-10%] touch:min-h-11"
        style={{ animationDuration: "6s", animationDelay: "-2.3s" }}
      >
        Open to work
      </Link>
    </div>
  );
}
