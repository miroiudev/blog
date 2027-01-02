import type { Metadata } from "next";
import { Introduction } from "@miroiu.dev/features/contact/components/introduction";
import { MessageForm } from "@miroiu.dev/features/contact/components/message-form";
import { MailFlight } from "@miroiu.dev/features/contact/illustrations/mail-flight";

export const metadata: Metadata = {
  title: "Let’s talk",
  description:
    "I’m open to Fullstack Developer roles. Have a team in mind or a question about a post? Say hello.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="page-container @container min-h-[calc(75vh-var(--page-top-gap))] pb-section min-[823px]:grid min-[823px]:grid-cols-1 min-[823px]:grid-rows-[auto_minmax(var(--section-gap),1fr)] min-[823px]:pb-0">
      <div className="group/layout @min-[740px]:grid @min-[740px]:grid-cols-[46%_48%] @min-[740px]:items-center @min-[740px]:gap-[6%]">
        <Introduction />
        <MessageForm />
      </div>

      <div className="@container-size/flight hidden place-items-center min-[823px]:grid">
        <MailFlight className="invisible w-[min(93%,1050px,610cqh)] [@container_flight_(min-height:136px)]:visible" />
      </div>
    </div>
  );
}
