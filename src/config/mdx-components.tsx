import type { MDXComponents } from "mdx/types";
import { Heading } from "@miroiu.dev/components/mdx/heading";
import { TextLink } from "@miroiu.dev/components/mdx/text-link";
import { ButtonLink } from "@miroiu.dev/components/mdx/button-link";
import { Callout } from "@miroiu.dev/components/mdx/callout";
import { CodeFile } from "@miroiu.dev/components/mdx/code-file";
import { Figure } from "@miroiu.dev/components/mdx/figure";
import { Table, TableFigure } from "@miroiu.dev/components/mdx/table";
import { Takeaway } from "@miroiu.dev/components/mdx/takeaway";
import { Terminal } from "@miroiu.dev/components/mdx/terminal";
import { UrlExample } from "@miroiu.dev/components/mdx/url-example";
import { Video } from "@miroiu.dev/components/mdx/video";

const components = {
  a: TextLink,
  h2: Heading,
  pre: Terminal,
  table: Table,
  ButtonLink,
  Callout,
  CodeFile,
  Figure,
  TableFigure,
  Takeaway,
  UrlExample,
  Video,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
