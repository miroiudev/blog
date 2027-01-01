import { getPosts } from "./posts";

// Cache Components rejects an empty generateStaticParams. This slug has no post, so it renders the 404 page.
const PLACEHOLDER_PARAMS = [{ slug: "__placeholder__" }];

export function getPostParams() {
  const params = getPosts().map(({ slug }) => ({ slug }));
  const hasPosts = params.length > 0;

  return hasPosts ? params : PLACEHOLDER_PARAMS;
}
