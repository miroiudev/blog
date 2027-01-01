import type { ReactElement } from "react";
import { Terminal, type TerminalProps } from "./terminal";

interface CodeFileProps {
  name: string;
  children: ReactElement<TerminalProps>;
}

export function CodeFile({ name, children }: CodeFileProps) {
  return <Terminal filename={name}>{children.props.children}</Terminal>;
}
