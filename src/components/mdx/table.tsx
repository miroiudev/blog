"use client";

import { createContext, use, type ComponentProps, type ReactNode } from "react";
import { useOverflow } from "@miroiu.dev/hooks/use-overflow";
import { FigureCaption } from "./figure-caption";

const TableLabelContext = createContext("Table");

interface TableFigureProps {
  label: string;
  caption: string;
  children: ReactNode;
}

export function TableFigure({ label, caption, children }: TableFigureProps) {
  return (
    <TableLabelContext value={label}>
      <figure className="not-prose my-8 [&>div]:my-0">
        {children}
        <FigureCaption>{caption}</FigureCaption>
      </figure>
    </TableLabelContext>
  );
}

export function Table(props: ComponentProps<"table">) {
  const label = use(TableLabelContext);
  const { ref, isOverflowing } = useOverflow<HTMLDivElement>();

  return (
    <div className="not-prose my-8">
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={isOverflowing ? 0 : undefined}
        className="overflow-auto rounded-[18px] border-[2.5px] border-ink bg-surface shadow-[4px_4px_0_var(--ink)]"
      >
        <table
          className="w-full min-w-137.5 border-collapse text-left text-base/[1.45] wrap-normal [&_:is(td,th)]:border-b-2 [&_:is(td,th)]:border-ink [&_:is(td,th)]:px-4.5 [&_:is(td,th)]:py-3.5 [&_:is(td,th)]:align-top [&_code]:font-mono [&_code]:text-[0.84em] [&_tbody_tr:last-child>*]:border-0 [&_tbody_tr:nth-child(even)]:bg-paper [&_thead]:bg-mint"
          {...props}
        />
      </div>
      {isOverflowing && (
        <span className="block pt-2.5 text-[13px]/normal font-[650]">
          Scroll sideways to see the full table ↔
        </span>
      )}
    </div>
  );
}
