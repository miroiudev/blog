import { BrowserCover } from "@miroiu.dev/features/blog/illustrations/covers/browser-cover";
import { CoffeeCover } from "@miroiu.dev/features/blog/illustrations/covers/coffee-cover";
import { NotebookCover } from "@miroiu.dev/features/blog/illustrations/covers/notebook-cover";
import { PenToolCover } from "@miroiu.dev/features/blog/illustrations/covers/pen-tool-cover";
import { ReactCover } from "@miroiu.dev/features/blog/illustrations/covers/react-cover";
import { SlidersCover } from "@miroiu.dev/features/blog/illustrations/covers/sliders-cover";
import { TerminalCover } from "@miroiu.dev/features/blog/illustrations/covers/terminal-cover";

export const COVERS = {
  browser: BrowserCover,
  coffee: CoffeeCover,
  notebook: NotebookCover,
  "pen-tool": PenToolCover,
  react: ReactCover,
  sliders: SlidersCover,
  terminal: TerminalCover,
};

export type Cover = keyof typeof COVERS;
