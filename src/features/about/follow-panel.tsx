import { PointingMascot } from "@miroiu.dev/components/illustrations/pointing-mascot";
import {
  GitHubIcon,
  LinkedInIcon,
  MediumIcon,
} from "@miroiu.dev/components/illustrations/social-icons";
import { SectionHeading } from "@miroiu.dev/components/ui/section-heading";
import { cn } from "@miroiu.dev/utils/cn";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/miroiu-gabriel/",
    Icon: LinkedInIcon,
    tileClassName: "bg-blue",
    iconClassName: "w-[52%]",
  },
  {
    label: "Medium",
    href: "https://medium.com/@miroiu-dev",
    Icon: MediumIcon,
    tileClassName: "bg-mint",
    iconClassName: "w-[65%]",
  },
  {
    label: "GitHub",
    href: "https://github.com/miroiudev",
    Icon: GitHubIcon,
    tileClassName: "bg-purple",
    iconClassName: "w-[52%]",
  },
];

export function FollowPanel() {
  return (
    <section aria-labelledby="follow-heading" className="py-section">
      <SectionHeading id="follow-heading">Keep up with me</SectionHeading>

      <div className="group/follow mt-heading grid grid-cols-[59%_38%] items-center gap-x-[3%] gap-y-5 rounded-feature border-[2.5px] border-ink bg-surface px-[5%] pt-5.5 pb-4.5 shadow-feature sm:grid-cols-[55%_41%] sm:gap-x-[4%] sm:gap-y-6.5 sm:py-6 lg:px-[7%] lg:py-[clamp(22px,2.4vw,36px)]">
        <PointingMascot className="col-start-2 row-start-2 w-full max-w-95 -scale-x-100 justify-self-center sm:row-span-2 sm:row-start-1" />

        <p className="col-span-full max-w-[22em] self-end text-[clamp(17px,4.7vw,21px)] leading-[1.26] font-[650] tracking-[-0.035em] text-balance sm:col-span-1 sm:text-[clamp(20px,2vw,29px)]">
          Follow along for new posts and the occasional life update.
        </p>

        <div className="flex justify-between self-center sm:justify-start sm:gap-[clamp(26px,4vw,60px)] sm:self-start">
          {SOCIAL_LINKS.map(
            ({ label, href, Icon, tileClassName, iconClassName }) => (
              <a
                key={label}
                href={href}
                className="group grid justify-items-center gap-2 text-[clamp(11px,3.2vw,15px)] font-extrabold tracking-tight sm:gap-2.75 sm:text-base touch:min-h-11 touch:min-w-11"
              >
                <span
                  className={cn(
                    "grid aspect-square w-[clamp(42px,12vw,68px)] place-items-center rounded-xl border-2 border-ink shadow-[3px_3px_0_var(--ink)] sm:w-15.5 sm:rounded-[17px] sm:border-[2.5px] sm:shadow-[4px_4px_0_var(--ink)] lg:w-18",
                    "ease-[ease] motion-safe:transition-[translate,rotate,box-shadow] motion-safe:duration-180",
                    "motion-safe:group-hover:-translate-0.5 motion-safe:group-hover:-rotate-5 motion-safe:group-hover:shadow-[6px_6px_0_var(--ink)]",
                    "motion-safe:group-focus-visible:-translate-0.5 motion-safe:group-focus-visible:-rotate-5 motion-safe:group-focus-visible:shadow-[6px_6px_0_var(--ink)]",
                    "motion-safe:group-active:translate-0.75 motion-safe:group-active:rotate-0 motion-safe:group-active:shadow-[1px_1px_0_var(--ink)]",
                    tileClassName,
                  )}
                >
                  <Icon className={iconClassName} />
                </span>
                <span>
                  <span className="decoration-[max(2px,0.065em)] underline-offset-[0.18em] group-engaged:underline">
                    {label}
                  </span>
                  &nbsp;
                  <span
                    aria-hidden
                    className="inline-block ease-out motion-safe:transition-[translate] motion-safe:duration-180 motion-safe:group-engaged:translate-x-0.75 motion-safe:group-engaged:-translate-y-0.75"
                  >
                    ↗
                  </span>
                </span>
              </a>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
