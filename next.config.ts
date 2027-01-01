import { join } from "node:path";
import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const KEEP_LAST_WORDS_PLUGIN = join(
  process.cwd(),
  "src/config/rehype-keep-last-words.mjs",
);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*": { condition: { query: "?raw" }, type: "text" },
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  options: {
    providerImportSource: "@miroiu.dev/config/mdx-components",
    remarkPlugins: [
      "remark-gfm",
      "remark-frontmatter",
      "remark-mdx-frontmatter",
    ],
    rehypePlugins: ["rehype-slug", KEEP_LAST_WORDS_PLUGIN],
  },
});

export default withMDX(nextConfig);
