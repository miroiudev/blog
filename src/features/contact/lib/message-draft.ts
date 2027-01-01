import { EMAIL_ADDRESS } from "@miroiu.dev/features/contact/constants/contact-details";
import {
  COUNTER_THRESHOLD,
  MAX_MESSAGE_LENGTH,
} from "@miroiu.dev/features/contact/constants/message-form";

export interface MessageDraft {
  subject: string;
  message: string;
}

export type DraftErrors = Partial<MessageDraft>;

function formatCount(count: number) {
  return count.toLocaleString("en-US");
}

export function validateSubject(subject: string) {
  if (!subject.trim()) return "Add a subject.";
}

export function validateMessage(message: string) {
  if (!message.trim()) return "Write a message.";
  if (message.length > MAX_MESSAGE_LENGTH)
    return `Limit of ${formatCount(MAX_MESSAGE_LENGTH)} characters.`;
}

export function getMessageCounter(message: string) {
  if (message.length >= COUNTER_THRESHOLD)
    return `${formatCount(message.length)} / ${formatCount(MAX_MESSAGE_LENGTH)}`;
}

export function createMailtoUrl({ subject, message }: MessageDraft) {
  const body = message.replace(/\n/g, "\r\n");

  return `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
