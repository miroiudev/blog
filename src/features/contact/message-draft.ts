export const EMAIL_ADDRESS = "miroiugabriel1231@gmail.com";
export const MAX_SUBJECT_LENGTH = 140;
export const MAX_MESSAGE_LENGTH = 2000;

export interface MessageDraft {
  subject: string;
  message: string;
}

export type DraftErrors = Partial<MessageDraft>;

export function validateSubject(subject: string) {
  if (!subject.trim()) return "Add a subject.";
}

export function validateMessage(message: string) {
  if (!message.trim()) return "Write a message.";
  if (message.length > MAX_MESSAGE_LENGTH)
    return `Limit of ${MAX_MESSAGE_LENGTH.toLocaleString("en-US")} characters.`;
}

export function createMailtoUrl({ subject, message }: MessageDraft) {
  const body = message.replace(/\n/g, "\r\n");

  return `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
