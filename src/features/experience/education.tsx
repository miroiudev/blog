import { Calculator } from "@miroiu.dev/components/illustrations/calculator";
import { GraduateLaptop } from "@miroiu.dev/components/illustrations/graduate-laptop";
import { StudyPassport } from "@miroiu.dev/components/illustrations/study-passport";
import { SectionHeading } from "@miroiu.dev/components/ui/section-heading";
import { cn } from "@miroiu.dev/utils/cn";
import { Barcode } from "./barcode";

const SCHOOLS = [
  {
    title: "BSc in Computer Science",
    school: "POLITEHNICA Bucharest",
    text: "At the Pitești University Centre, I studied algorithms, databases, software engineering and AI.",
    period: "2022 – 2025",
    Illustration: GraduateLaptop,
    className: "[--tint:var(--pink)]",
  },
  {
    title: "Erasmus+ exchange",
    school: "Częstochowa University of Technology",
    text: "I spent a semester in Poland studying computer science in English and earned top marks in every course.",
    period: "Feb – Jun 2023",
    Illustration: StudyPassport,
    className: "[--tint:var(--purple)]",
  },
  {
    title: "Maths & Informatics",
    school: "Colegiul Național Vlaicu Vodă",
    text: "On the Romanian Baccalaureate, I scored 10/10 in mathematics and 9.75/10 in informatics.",
    period: "2018 – 2022",
    Illustration: Calculator,
    className: "[--tint:var(--yellow)]",
  },
];

export function Education() {
  return (
    <section aria-labelledby="education-heading">
      <SectionHeading id="education-heading" className="mb-heading">
        My education
      </SectionHeading>

      <div className="grid gap-6.5 lg:grid-cols-3">
        {SCHOOLS.map(
          ({ title, school, text, period, Illustration, className }) => (
            <article
              key={title}
              className={cn(
                "group flex flex-col overflow-hidden rounded-feature border-[2.5px] border-ink bg-surface shadow-feature sm:grid sm:grid-cols-[31%_1fr] lg:flex",
                className,
              )}
            >
              <div className="relative row-span-2 grid place-items-center border-b-[2.5px] border-ink bg-(--tint) pt-6.5 pb-1.5 sm:border-r-[2.5px] sm:border-b-0 lg:border-r-0 lg:border-b-[2.5px]">
                <LanyardSlot />
                <Illustration className="h-[clamp(136px,12vw,166px)] max-w-full sm:w-[95%] lg:w-auto" />
              </div>

              <div className="flex-1 p-6">
                <h3 className="font-display text-[clamp(22px,1.9vw,27px)] leading-[1.12] font-extrabold tracking-[-0.035em] text-balance">
                  {title}
                </h3>
                <strong className="mt-2 block text-base leading-[1.35] font-bold">
                  {school}
                </strong>
                <p className="mt-3.5 text-base leading-[1.55]">{text}</p>
              </div>

              <div className="mx-6 flex items-center justify-between border-t-2 border-dashed border-ink pt-4.25 pb-4.75 text-[15px]">
                <strong className="bg-linear-[transparent_55%,var(--tint)_55%] px-0.75 font-bold">
                  {period}
                </strong>
                <Barcode pattern="badge" className="h-6 w-16" />
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  );
}

function LanyardSlot() {
  return (
    <span
      aria-hidden
      className="absolute top-2.75 left-1/2 h-2.75 w-13.5 -translate-x-1/2 rounded-[20px] border-2 border-ink bg-paper shadow-[inset_1px_2px_0_var(--ink)]"
    />
  );
}
