export const TOPICS = ["Code", "Design", "Life"] as const;

export type Topic = (typeof TOPICS)[number];

export const TOPIC_BACKGROUNDS: Record<Topic, string> = {
  Code: "bg-purple",
  Design: "bg-pink selection:bg-ink selection:text-pink",
  Life: "bg-yellow",
};
