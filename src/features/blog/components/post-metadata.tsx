import { CalendarIcon } from "@miroiu.dev/features/blog/illustrations/calendar-icon";
import { ReadTimeIcon } from "@miroiu.dev/features/blog/illustrations/read-time-icon";
import { formatPostDate } from "@miroiu.dev/features/blog/lib/format-post-date";

const ITEM_CLASS_NAME = "inline-flex items-center gap-1.25 whitespace-nowrap";
const ICON_CLASS_NAME = "size-3.5 shrink-0";

interface ReadTimeProps {
  minutes: number;
}

export function ReadTime({ minutes }: ReadTimeProps) {
  return (
    <span className={ITEM_CLASS_NAME}>
      <ReadTimeIcon className={ICON_CLASS_NAME} />
      {minutes} min read
    </span>
  );
}

interface PublishedDateProps {
  date: string;
}

export function PublishedDate({ date }: PublishedDateProps) {
  return (
    <time dateTime={date} className={ITEM_CLASS_NAME}>
      <CalendarIcon className={ICON_CLASS_NAME} />
      {formatPostDate(date)}
    </time>
  );
}
