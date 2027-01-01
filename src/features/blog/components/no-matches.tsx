import { PuzzledFolder } from "@miroiu.dev/features/blog/illustrations/puzzled-folder";
import { ArchiveNotice } from "./archive-notice";

export function NoMatches() {
  return (
    <ArchiveNotice
      illustration={<PuzzledFolder />}
      title="No matching posts"
      className="pt-heading"
    >
      Try choosing another topic.
    </ArchiveNotice>
  );
}
