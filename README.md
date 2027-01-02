[![miroiu.dev blog: Notes on code, design, and life](./src/app/opengraph-image.png)](https://www.miroiu.dev)

# miroiu.dev

My personal blog and portfolio. The homepage opens straight into the posts, and the other pages cover my [experience](https://www.miroiu.dev/experience), [who I am](https://www.miroiu.dev/about) outside work, and [how to reach me](https://www.miroiu.dev/contact).

Built with Next.js, React, TypeScript, Tailwind CSS, and MDX.

## Run it locally

You need [Bun](https://bun.sh) and Node.js 20.9 or later.

```sh
bun install
cp .env.example .env
bun run dev
```

Open [localhost:3000](http://localhost:3000). The variables in `.env` are required, so set them on your host too.

Before pushing, run `bun run lint`, `bun run format:check`, and `bun run build`.

## Add a post

Create `content/posts/<slug>.mdx`. The filename becomes the URL: `/post/<slug>`.

```mdx
---
title: My new post
description: Shown in the post header, search results, and RSS.
topic: Code
cover: react
publishedAt: "2027-01-02"
---

Write the post here.
```

- `topic` is `Code`, `Design`, or `Life`.
- `cover` is a key from [`covers.ts`](./src/features/blog/constants/covers.ts). To add one, draw it in `src/features/blog/illustrations/covers` and register it there.
- `excerpt` (optional) replaces the description on the post card.
- `updatedAt` (optional) is the date of the last edit.

Reading time, the social image, the sitemap, and the RSS feed are generated from the file. Callouts, figures, named code files, and the other components available in every post are listed in [`mdx-components.tsx`](./src/config/mdx-components.tsx).

## Project structure

```text
content/posts      Posts in MDX
src/app            Routes, metadata, sitemap, and RSS
src/features       Code for each page: about, blog, contact, experience, post
src/components     Shared UI, MDX components, navigation, and illustrations
src/styles         Theme, prose, and animations
```
