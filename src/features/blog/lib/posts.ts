import "server-only";
import type { MDXContent } from "mdx/types";
import { COVERS, type Cover } from "@miroiu.dev/features/blog/constants/covers";
import { TOPICS, type Topic } from "@miroiu.dev/features/blog/constants/topics";

const WORDS_PER_MINUTE = 200;
const NON_PROSE = /^---[^]*?\n---\n|^import .*$|<[^>]+>/gm;
const WORD = /[\p{L}\p{N}’']+/gu;

interface Frontmatter {
  title: string;
  description: string;
  excerpt?: string;
  topic: Topic;
  cover: Cover;
  publishedAt: string;
  updatedAt?: string;
}

interface PostModule {
  default: MDXContent;
  frontmatter: Frontmatter;
}

export interface Post extends Required<Frontmatter> {
  slug: string;
  readingMinutes: number;
  Content: MDXContent;
}

const postModules = import.meta.glob<PostModule>("/content/posts/*.mdx", {
  eager: true,
});

const postSources = import.meta.glob<string>("/content/posts/*.mdx", {
  eager: true,
  query: "?raw",
  import: "default",
});

function validateFrontmatter(path: string, frontmatter: Frontmatter) {
  const { title, description, topic, cover, publishedAt } = frontmatter;
  const hasText = Boolean(title && description);
  const hasValidDate = !Number.isNaN(Date.parse(publishedAt));
  const isValid =
    hasText && hasValidDate && TOPICS.includes(topic) && cover in COVERS;

  if (!isValid) throw new Error(`Invalid frontmatter in ${path}`);
}

function countReadingMinutes(source: string) {
  const body = source.replace(NON_PROSE, "");
  const words = body.match(WORD)?.length ?? 0;

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function createPost([path, module]: [string, PostModule]): Post {
  const { frontmatter, default: Content } = module;
  validateFrontmatter(path, frontmatter);

  return {
    ...frontmatter,
    slug: path.replace(/^.*\/|\.mdx$/g, ""),
    excerpt: frontmatter.excerpt ?? frontmatter.description,
    updatedAt: frontmatter.updatedAt ?? frontmatter.publishedAt,
    readingMinutes: countReadingMinutes(postSources[path]),
    Content,
  };
}

const posts = Object.entries(postModules)
  .map(createPost)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getPosts() {
  return posts;
}

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
