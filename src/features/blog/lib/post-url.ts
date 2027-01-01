import { SITE_URL } from "@miroiu.dev/constants/site";

export function getPostPath(slug: string) {
  return `/post/${slug}`;
}

export function getPostUrl(slug: string) {
  return `${SITE_URL}${getPostPath(slug)}`;
}
