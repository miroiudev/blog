import { requireEnv } from "@miroiu.dev/utils/require-env";

export const SITE_URL = requireEnv(
  "NEXT_PUBLIC_SITE_URL",
  process.env.NEXT_PUBLIC_SITE_URL,
);
export const SITE_NAME = requireEnv(
  "NEXT_PUBLIC_SITE_NAME",
  process.env.NEXT_PUBLIC_SITE_NAME,
);
export const SITE_DESCRIPTION = requireEnv(
  "NEXT_PUBLIC_SITE_DESCRIPTION",
  process.env.NEXT_PUBLIC_SITE_DESCRIPTION,
);
export const AUTHOR_NAME = requireEnv(
  "NEXT_PUBLIC_AUTHOR_NAME",
  process.env.NEXT_PUBLIC_AUTHOR_NAME,
);
