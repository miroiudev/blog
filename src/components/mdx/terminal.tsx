import type { ComponentProps, ReactElement } from "react";
import { highlight } from "sugar-high";
import { lang } from "sugar-high/lang";
import { CodeScroller } from "./code-scroller";
import { CopyButton } from "@miroiu.dev/components/ui/copy-button";

const WINDOW_BUTTONS = ["bg-pink", "bg-yellow", "bg-mint"];

export interface TerminalProps {
  filename?: string;
  children?: ReactElement<ComponentProps<"code">>;
}

export function Terminal({ filename, children }: TerminalProps) {
  const code = String(children?.props.children ?? "").trimEnd();
  const fence = children?.props.className?.replace("language-", "") ?? "";
  const html = highlight(code, { lang: lang(fence) });

  return (
    <figure className="not-prose my-8.5 overflow-hidden rounded-[18px] border-[2.5px] border-ink bg-surface shadow-[4px_4px_0_var(--ink)]">
      <figcaption className="flex items-center gap-1 bg-purple p-2.5 text-[13px]/[1.3] md:gap-1.75 md:px-4.5 md:py-3 md:text-[15px]/[1.3] touch:flex-wrap">
        {WINDOW_BUTTONS.map((color) => (
          <span
            key={color}
            aria-hidden
            className={`size-2.75 rounded-full border-2 border-ink md:size-3.5 ${color}`}
          />
        ))}
        <b className="ml-1.75 font-extrabold">{filename}</b>
        <CopyButton
          text={code}
          label="Copy code"
          className="ml-auto gap-1.75 text-[13px] md:text-sm touch:min-h-11 touch:min-w-11 touch:justify-center **:aria-[live=polite]:group-hover:underline **:aria-[live=polite]:group-data-copied:underline"
        />
      </figcaption>
      <CodeScroller html={html} />
    </figure>
  );
}
