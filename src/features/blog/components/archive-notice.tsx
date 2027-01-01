import type { ReactNode } from "react";
import { cn } from "@miroiu.dev/utils/cn";

interface ArchiveNoticeProps {
  illustration: ReactNode;
  title: string;
  children: ReactNode;
  className?: string;
}

export function ArchiveNotice({
  illustration,
  title,
  children,
  className,
}: ArchiveNoticeProps) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col justify-center text-center",
        className,
      )}
    >
      <div className="mx-auto mb-heading w-[clamp(194px,22vw,260px)]">
        {illustration}
      </div>
      <div role="status">
        <h3 className="font-display text-[clamp(30px,3vw,40px)]/[1.12] font-extrabold tracking-[-0.04em]">
          {title}
        </h3>
        <p className="mt-2.25 text-balance">{children}</p>
      </div>
    </div>
  );
}
