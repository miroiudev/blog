import type { ReactNode } from "react";

interface TakeawayProps {
  title: string;
  children: ReactNode;
}

export function Takeaway({ title, children }: TakeawayProps) {
  return (
    <aside className="relative mt-12.5 mb-1.5 rounded-md border-[2.5px] border-ink bg-[#ffed9d] px-5 pt-7 pb-4.5 shadow-[4px_4px_0_var(--ink)] before:absolute before:box-content before:-top-3.5 before:left-[40%] before:h-7 before:w-1/5 before:-rotate-4 before:border-[1.5px] before:border-ink before:bg-[#ff96c9dd] before:bg-[repeating-linear-gradient(90deg,transparent_0_3px,#19181611_3px_4px)] md:px-9 md:pt-8.5 md:pb-5.5 [&_li]:my-1.25! [&_li]:text-base/[1.68] md:[&_li]:text-lg/[1.68] [&_ul]:mt-3! [&_ul]:mb-0!">
      <strong className="font-display text-2xl/[1.2] font-extrabold tracking-[-0.03em]">
        {title}
      </strong>
      {children}
    </aside>
  );
}
