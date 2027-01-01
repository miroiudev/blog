import { useRef, useState, type SubmitEvent } from "react";
import {
  createMailtoUrl,
  validateMessage,
  validateSubject,
  type DraftErrors,
} from "@miroiu.dev/features/contact/lib/message-draft";

export function useMessageDraft() {
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<DraftErrors>({});

  function changeSubject(value: string) {
    setSubject(value);
    if (errors.subject)
      setErrors({ ...errors, subject: validateSubject(value) });
  }

  function changeMessage(value: string) {
    setMessage(value);
    setErrors({ ...errors, message: validateMessage(value) });
  }

  function openEmailApp(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const draftErrors: DraftErrors = {
      subject: validateSubject(subject),
      message: validateMessage(message),
    };
    setErrors(draftErrors);

    if (draftErrors.subject) subjectRef.current?.focus();
    else if (draftErrors.message) messageRef.current?.focus();
    else window.location.assign(createMailtoUrl({ subject, message }));
  }

  return {
    subject,
    message,
    errors,
    subjectRef,
    messageRef,
    changeSubject,
    changeMessage,
    openEmailApp,
  };
}
