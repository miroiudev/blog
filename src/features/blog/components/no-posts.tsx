import { DraftFolder } from "@miroiu.dev/features/blog/illustrations/draft-folder";
import { ArchiveNotice } from "./archive-notice";

export function NoPosts() {
  return (
    <ArchiveNotice
      illustration={<DraftFolder />}
      title="No posts yet"
      className="pt-[calc(2*var(--heading-gap))]"
    >
      I’m working on my first post. Check back soon.
    </ArchiveNotice>
  );
}
