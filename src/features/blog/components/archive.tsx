import { SectionHeading } from "@miroiu.dev/components/ui/section-heading";
import type { Topic } from "@miroiu.dev/features/blog/constants/topics";
import { getPostPath } from "@miroiu.dev/features/blog/lib/post-url";
import { getPosts } from "@miroiu.dev/features/blog/lib/posts";
import { NoMatches } from "./no-matches";
import { NoPosts } from "./no-posts";
import * as PostCard from "./post-card";
import { PostGrid } from "./post-grid";
import { PublishedDate, ReadTime } from "./post-metadata";
import { TopicFilters } from "./topic-filters";

interface ArchiveProps {
  topic: Topic | null;
}

export function Archive({ topic }: ArchiveProps) {
  const allPosts = getPosts();
  const hasPosts = allPosts.length > 0;
  const posts = allPosts.filter((post) => !topic || post.topic === topic);
  const hasMatches = posts.length > 0;
  const cards = posts.map((post) => (
    <PostCard.Root key={post.slug} href={getPostPath(post.slug)}>
      <PostCard.Cover name={post.cover} topic={post.topic} />
      <PostCard.Content>
        <PostCard.Topic name={post.topic} />
        <PostCard.Title>{post.title}</PostCard.Title>
        <PostCard.Excerpt>{post.excerpt}</PostCard.Excerpt>
        <PostCard.Metadata>
          <ReadTime minutes={post.readingMinutes} />
          <PublishedDate date={post.publishedAt} />
        </PostCard.Metadata>
      </PostCard.Content>
    </PostCard.Root>
  ));

  return (
    <section className="flex flex-1 flex-col pb-section">
      <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
        <SectionHeading>Latest posts</SectionHeading>
        <TopicFilters selectedTopic={topic} isDisabled={!hasPosts} />
      </div>
      {!hasPosts && <NoPosts />}
      {hasPosts && !hasMatches && <NoMatches />}
      {hasMatches && <PostGrid key={topic} cards={cards} />}
    </section>
  );
}
