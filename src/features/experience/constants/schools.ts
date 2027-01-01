import { Calculator } from "@miroiu.dev/features/experience/illustrations/calculator";
import { GraduateLaptop } from "@miroiu.dev/features/experience/illustrations/graduate-laptop";
import { StudyPassport } from "@miroiu.dev/features/experience/illustrations/study-passport";

export const SCHOOLS = [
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
