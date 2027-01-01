import { AnimatedSvg } from "@miroiu.dev/components/illustrations/animated-svg";
import { Mascot } from "@miroiu.dev/components/illustrations/mascot";
import { cn } from "@miroiu.dev/utils/cn";

interface BriefcaseProps {
  className?: string;
}

export function Briefcase({ className }: BriefcaseProps) {
  return (
    <AnimatedSvg
      viewBox="0 0 360 202"
      aria-hidden
      className={cn(
        "group overflow-visible fill-none stroke-current",
        className,
      )}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        strokeDasharray="5 9"
        strokeWidth={3}
        d="M8 145C44 177 104 119 65 108S27 152 132 127"
        className="motion-safe:animate-float [--float-distance:3px]"
        style={{ animationDuration: "6s", animationDelay: "-2.3s" }}
      />
      <g className="bounce-part briefcase-case">
        <g transform="rotate(7 200 102)">
          <rect
            x="162"
            y="21"
            width="85"
            height="56"
            rx="15"
            className="fill-pink"
          />
          <rect
            x="175"
            y="33"
            width="59"
            height="35"
            rx="5"
            className="fill-paper"
          />
          <rect
            x="109"
            y="53"
            width="201"
            height="132"
            rx="19"
            className="fill-current"
          />
          <rect
            x="103"
            y="46"
            width="201"
            height="132"
            rx="19"
            className="fill-purple"
          />
          <path d="M104 83h199" strokeWidth={3} />
          <g className="fill-yellow">
            <rect x="126" y="71" width="20" height="26" rx="4" />
            <rect x="260" y="71" width="20" height="26" rx="4" />
          </g>
          <path
            d="M117 65q0-6 7-6h23"
            strokeWidth={5}
            className="stroke-white"
          />
          <g transform="translate(22 28) scale(.88) rotate(-14 170 115)">
            <rect
              x="132"
              y="79"
              width="76"
              height="73"
              rx="13"
              strokeWidth={3}
              className="fill-paper"
            />
            <g transform="translate(138 81) scale(.66)">
              <Mascot.Head>
                <Mascot.MarkShadow />
                <Mascot.Mark />
                <Mascot.Face wink="once" />
              </Mascot.Head>
            </g>
          </g>
          <g transform="rotate(9 250 132)">
            <rect
              x="219"
              y="112"
              width="63"
              height="43"
              rx="9"
              strokeWidth={3}
              className="fill-mint"
            />
            <path d="m237 126-9 8 9 7m27-15 9 8-9 7m-10-19-7 23" />
          </g>
        </g>
      </g>
      <path
        d="M75 26q2 21 22 23-20 2-22 23-2-21-22-23 20-2 22-23Z"
        className="bounce-part briefcase-spark motion-safe:animate-float [--float-distance:5px] fill-pink"
        style={{ animationDuration: "4.8s", animationDelay: "-1.7s" }}
      />
      <path
        d="m317 48 10-17m1 28 20-5M305 34l2-13"
        className="motion-safe:animate-float [--float-distance:3px]"
        style={{ animationDuration: "4.2s", animationDelay: "-0.9s" }}
      />
    </AnimatedSvg>
  );
}
