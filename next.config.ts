import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const RENAMED_POSTS = {
  "3-must-know-rendering-optimizations-in-react":
    "3-simple-ways-to-speed-up-react-rendering",
  "master-data-fetching-in-react-with-this-easy-guide":
    "a-better-way-to-fetch-data-in-react",
  "master-react-say-goodbye-to-7-costly-mistakes-forever":
    "7-react-mistakes-and-how-to-fix-them",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  redirects() {
    return Object.entries(RENAMED_POSTS).map(([oldSlug, newSlug]) => ({
      source: `/post/${oldSlug}`,
      destination: `/post/${newSlug}`,
      permanent: true,
    }));
  },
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
    rehypePlugins: ["rehype-slug"],
  },
});

export default withMDX(nextConfig);
