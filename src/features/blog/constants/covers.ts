import { ReactCover } from "@miroiu.dev/features/blog/illustrations/covers/react-cover";

export const COVERS = {
  react: ReactCover,
};

export type Cover = keyof typeof COVERS;
