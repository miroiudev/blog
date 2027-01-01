"use client";

import { useRef, useState, type SubmitEvent } from "react";
import { SendIcon } from "@miroiu.dev/components/illustrations/send-icon";
import { Button } from "@miroiu.dev/components/ui/button";
import { cn } from "@miroiu.dev/utils/cn";
import { DraftField } from "./draft-field";
import {
  createMailtoUrl,
  MAX_MESSAGE_LENGTH,
  MAX_SUBJECT_LENGTH,
  validateMessage,
  validateSubject,
  type DraftErrors,
} from "./message-draft";

const COUNTER_THRESHOLD = 1600;
const WINDOW_DOT_COLORS = ["bg-pink", "bg-yellow", "bg-mint"];
const TEXT_CONTROL = cn(
  "mt-1.5 block w-full rounded-[10px] border-2 border-ink bg-paper px-3 py-2.5 text-base font-medium placeholder:text-placeholder",
  "ease-[ease] motion-safe:transition-[background-color,border-color] motion-safe:duration-160",
  "focus:outline-3 focus:outline-offset-1 focus:outline-focus",
  "aria-invalid:border-error aria-invalid:bg-error-surface aria-invalid:focus:outline-ink",
  "forced-colors:focus:outline-offset-2 forced-colors:focus:outline-[Highlight]",
);

export function MessageForm() {
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<DraftErrors>({});

  const isNearLimit = message.length >= COUNTER_THRESHOLD;
  const messageCounter = `${message.length.toLocaleString("en-US")} / ${MAX_MESSAGE_LENGTH.toLocaleString("en-US")}`;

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

  return (
    <form
      aria-labelledby="message-form-title"
      noValidate
      onSubmit={openEmailApp}
      className="rounded-[18px] border-[2.5px] border-ink bg-surface shadow-feature"
    >
      <div className="flex h-11 items-center gap-1.5 rounded-t-[15px] border-b-[2.5px] border-ink bg-purple px-4">
        {WINDOW_DOT_COLORS.map((color) => (
          <span
            key={color}
            className={cn("size-3.5 rounded-full border-2 border-ink", color)}
          />
        ))}
        <b id="message-form-title" className="ml-auto text-[15px]">
          New message
        </b>
      </div>

      <div className="px-[6%] pt-5 pb-4.5 @min-[740px]:py-6.5">
        <DraftField id="subject" label="Subject" error={errors.subject}>
          <input
            ref={subjectRef}
            id="subject"
            name="subject"
            required
            maxLength={MAX_SUBJECT_LENGTH}
            placeholder="What’s on your mind?"
            value={subject}
            onChange={(event) => changeSubject(event.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject && "subject-error"}
            className={TEXT_CONTROL}
          />
        </DraftField>

        <DraftField
          id="message"
          label="Message"
          error={errors.message}
          counter={isNearLimit ? messageCounter : undefined}
        >
          <textarea
            ref={messageRef}
            id="message"
            name="message"
            required
            rows={4}
            placeholder="Hey Gabriel,"
            value={message}
            onChange={(event) => changeMessage(event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message && "message-error"}
            className={cn(TEXT_CONTROL, "min-h-30 resize-y")}
          />
        </DraftField>

        <Button
          type="submit"
          className="group/send w-full justify-center gap-3 p-2.5"
        >
          Open email app
          <SendIcon className="w-5.25 ease-[ease] motion-safe:transition-[translate] motion-safe:duration-220 motion-safe:group-hover/send:translate-x-0.75 motion-safe:group-hover/send:-translate-y-0.75" />
        </Button>

        <small className="mt-3 block text-center text-[13px] font-[560]">
          Review your draft and send it there.
        </small>
      </div>
    </form>
  );
}
