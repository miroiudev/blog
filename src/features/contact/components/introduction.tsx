import { Envelope } from "@miroiu.dev/components/illustrations/envelope";
import { LinkedInIcon } from "@miroiu.dev/components/illustrations/social-icons";
import {
  EMAIL_ADDRESS,
  LINKEDIN_URL,
} from "@miroiu.dev/features/contact/constants/contact-details";
import { GreetingEnvelope } from "@miroiu.dev/features/contact/illustrations/greeting-envelope";
import { ContactLink } from "./contact-link";

export function Introduction() {
  return (
    <div>
      <div className="group/headline mt-5.5 mb-3 flex items-center justify-between @min-[740px]:mt-0 @min-[740px]:mb-8 @min-[740px]:flex-col-reverse @min-[740px]:items-start">
        <h1 className="relative isolate mt-4 mb-6 font-display text-[12cqw] leading-[0.98] font-extrabold tracking-[-0.06em] [word-spacing:0.04em] before:absolute before:right-0 before:bottom-[-4%] before:-z-1 before:h-[15%] before:w-[74%] before:-rotate-3 before:rounded-[100%_30%] before:bg-purple md:mt-5.25 md:mb-7.5 @min-[740px]:text-[7.6cqw]">
          Say hello.
        </h1>
        <GreetingEnvelope className="w-[27%] ease-[ease] group-focus-within/layout:motion-safe:transform-[rotate(7deg)_translateY(-4px)] group-hover/headline:motion-safe:transform-[rotate(7deg)_translateY(-4px)] motion-safe:transition-transform motion-safe:duration-220 @min-[740px]:mb-5 @min-[740px]:w-[29%]" />
      </div>

      <p className="text-[clamp(16px,4.55cqw,20px)] leading-[1.43] text-pretty @min-[740px]:text-[clamp(18px,2cqw,25px)]">
        I’m open to Fullstack Developer roles. Have a team in mind or a question
        about a post?
      </p>

      <div className="mt-5.5 mb-8 grid grid-cols-1 justify-items-start gap-2.5 text-[clamp(13px,4.35cqw,18px)] font-[780] @min-[740px]:mt-7 @min-[740px]:mb-0 @min-[740px]:gap-3.5 @min-[740px]:text-[clamp(16px,1.9cqw,20px)]">
        <ContactLink
          href={`mailto:${EMAIL_ADDRESS}`}
          icon={<Envelope className="w-4/5" />}
          tileClassName="-rotate-6 bg-pink"
        >
          {EMAIL_ADDRESS}
        </ContactLink>
        <ContactLink
          href={LINKEDIN_URL}
          icon={<LinkedInIcon className="w-[67%]" />}
          tileClassName="rotate-5 bg-blue"
          isExternal
        >
          Connect on LinkedIn
        </ContactLink>
      </div>
    </div>
  );
}
