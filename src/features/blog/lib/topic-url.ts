import { TOPICS, type Topic } from "@miroiu.dev/features/blog/constants/topics";

export type CategoryParam = string | string[] | undefined;

export function parseTopic(category: CategoryParam) {
  return TOPICS.find((topic) => topic.toLowerCase() === category) ?? null;
}

export function getTopicPath(topic: Topic | null) {
  return topic ? `/?category=${topic.toLowerCase()}` : "/";
}
