import type { ReactNode } from "react";
import { TipIcon } from "@miroiu.dev/components/illustrations/tip-icon";
import { WarningSign } from "@miroiu.dev/components/illustrations/warning-sign";
import { cn } from "@miroiu.dev/utils/cn";

const VARIANTS = {
  tip: { Icon: TipIcon, className: "bg-mint" },
  warning: { Icon: WarningSign, className: "bg-peach" },
};

interface CalloutProps {
  type: keyof typeof VARIANTS;
  title: string;
  children: ReactNode;
}

export function Callout({ type, title, children }: CalloutProps) {
  const { Icon, className } = VARIANTS[type];

  return (
    <aside
      className={cn(
        "not-prose my-9 flex items-start gap-2.75 rounded-[18px] border-[2.5px] border-ink p-4.25 text-base shadow-[4px_4px_0_var(--ink)] md:gap-4.5 md:p-6 md:text-lg/normal",
        className,
      )}
    >
      <Icon className="w-8 shrink-0 md:w-11.75" />
      <div>
        <strong className="font-display text-[21px]/[1.2] font-extrabold tracking-[-0.03em] md:text-2xl/[1.2]">
          {title}
        </strong>
        <div className="mt-1.25">{children}</div>
      </div>
    </aside>
  );
}
