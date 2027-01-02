"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import portrait from "@miroiu.dev/assets/images/portrait.webp";
import { PORTRAIT_PLACEHOLDER } from "@miroiu.dev/constants/portrait-placeholder";
import { cn } from "@miroiu.dev/utils/cn";

const SLOW_LOAD_DELAY = 150;

interface PortraitImageProps extends Omit<
  ImageProps,
  | "src"
  | "placeholder"
  | "onLoad"
  | "preload"
  | "loading"
  | "fetchPriority"
  | "decoding"
> {
  blurClassName: string;
}

export function PortraitImage({
  alt,
  className,
  blurClassName,
  ...props
}: PortraitImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!ref.current?.complete) setIsSlow(true);
    }, SLOW_LOAD_DELAY);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <Image
        src={PORTRAIT_PLACEHOLDER}
        alt=""
        width={portrait.width}
        height={portrait.height}
        loading="eager"
        unoptimized
        className={cn(
          className,
          blurClassName,
          "select-none motion-safe:transition-opacity motion-safe:duration-500 noscript:hidden",
          isLoaded ? "opacity-0" : "animate-portrait-preview",
        )}
      />
      <Image
        {...props}
        ref={ref}
        src={portrait}
        alt={alt}
        preload
        fetchPriority="high"
        decoding="sync"
        onLoad={() => setIsLoaded(true)}
        className={cn(
          "select-none motion-safe:transition-[filter] motion-safe:duration-500",
          className,
          isSlow && !isLoaded && blurClassName,
        )}
      />
    </>
  );
}
