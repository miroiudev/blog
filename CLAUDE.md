# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Use Bun (`bun@1.4.0`), not npm.

```sh
bun install
cp .env.example .env        # every variable is required; a missing one fails the build
bun run dev
bun run lint                # lint:fix to apply fixes
bun run format:check        # format to write
bun run build               # needs network access: fonts come from Google Fonts
bun run generate:stickers   # regenerates src/assets/images/tech-stickers from src/assets/images/tech
```

There is no test suite. Run `lint`, `format:check` and `build` before pushing; `build` is also the type check and validates post frontmatter.

## Architecture

Personal blog and portfolio on the Next.js App Router, with `cacheComponents`, `partialPrefetching` and `reactCompiler` enabled. The import alias `@miroiu.dev/*` maps to `src/*`.

Routes in `src/app` stay thin: metadata, JSON-LD and composition. The UI and logic live in `src/features/<name>`, split into `components`, `illustrations`, `constants`, `lib` and `hooks` as needed. `features/blog` owns the post data and the archive on the homepage; `features/post` is the layout of a single post and reads from `features/blog/lib`.

### Post pipeline

- `content/posts/<slug>.mdx` is the only source for a post. `features/blog/lib/posts.ts` loads every file twice with `import.meta.glob`: as a compiled module, and as raw text through the `?raw` Turbopack rule in `next.config.ts`, used to count reading time. It validates the frontmatter and throws if it is invalid.
- The homepage, post pages, social images, sitemap and RSS feed all derive from `getPosts()` / `getPost()`.
- The frontmatter `description` is shown in the post header, so do not repeat it in the body. `cover` must be a key of `features/blog/constants/covers.ts`; the README lists all the fields.
- MDX components are registered in `src/config/mdx-components.tsx` (set by `providerImportSource`), not in the default `src/mdx-components.tsx`. Components any post can use go in `src/components/mdx`; those for a single post go in `features/post/components` and are imported by that post.
- Remark and rehype plugins are referenced by name or path in `next.config.ts`. `rehype-keep-last-words.mjs` is a local one that prevents a lone last word in paragraphs and list items.

### Rendering

- `/` reads `?category=` on the server and renders per request, so the first HTML already holds the filtered posts. `export const instant = false` allows this without a loading state. Topic filters are links; only "Load more" runs in the browser.
- `/post/[slug]` is generated from `getPostParams()`, which returns a placeholder slug when there are no posts because Cache Components rejects an empty `generateStaticParams`.
- `error.tsx` and `global-error.tsx` share `ServerError` from `src/components/application`. The global one uses a full reload and a plain `<a>`, because client navigation would keep the crashed root layout on screen.

### Styling

Tailwind CSS v4, configured in CSS only, with `src/styles/globals.css` as the entry point.

- Colour values live in `styles/theme/light.css` and are exposed as tokens in `globals.css`. Do not put component-specific CSS in `globals.css`.
- Breakpoints are custom: `sm` 701px, `md` 761px, `lg` 981px. Custom variants: `touch`, `current-or-pending`, and `group-engaged` (hover, focus or press on a parent `group`).
- Illustration animations go in `styles/animations/<drawing>.css`, imported from `styles/animations.css`. Keyframe names are global, so check for an existing one first.
- Continuous animations must pause off screen: use `AnimatedSvg` instead of `<svg>`, or `usePauseOffscreen` in a client component.
- `cn` (tailwind-merge) drops a `leading-*` class followed by a font size, so write them together: `text-[20px]/[1.2]`.
- Set a custom delay on `motion-safe:animate-*` with inline `style`; an `[animation-delay:…]` class is reset by the animation shorthand.

## Conventions

- Write self-explanatory code instead of comments: extract conditions into named variables.
- `interface` for props and object shapes (`extends`, not `&`); `type` for primitives and unions.
- Do not repeat the feature name inside its folder: `features/about/components/hero.tsx` exports `Hero`, not `AboutHero`.
- No inline `<svg>` in pages or sections; extract a component. Only reusable drawings go in `src/components/illustrations`; the rest stay in their feature.
- Component variants use `cva`.
- Commit messages follow Conventional Commits.
