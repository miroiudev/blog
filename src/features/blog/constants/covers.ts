import { DataFetchingCover } from "@miroiu.dev/features/blog/illustrations/covers/data-fetching-cover";
import { MistakesCover } from "@miroiu.dev/features/blog/illustrations/covers/mistakes-cover";
import { ReactCover } from "@miroiu.dev/features/blog/illustrations/covers/react-cover";

export const COVERS = {
  react: ReactCover,
  "data-fetching": DataFetchingCover,
  mistakes: MistakesCover,
};

export type Cover = keyof typeof COVERS;
