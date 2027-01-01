import { FlexedArm } from "@miroiu.dev/features/about/illustrations/flexed-arm";
import { GameController } from "@miroiu.dev/features/about/illustrations/game-controller";
import { Passport } from "@miroiu.dev/features/about/illustrations/passport";
import { ShyBrain } from "@miroiu.dev/features/about/illustrations/shy-brain";

export const FUN_FACTS = [
  {
    title: "Weights optional",
    text: "I love lifting weights at the gym. When I train at home, I switch to calisthenics and become my own gym equipment.",
    Illustration: FlexedArm,
    className: "bg-yellow lg:col-span-7",
  },
  {
    title: "One more chapter",
    text: "I love getting lost in a story-driven game. But give me a close match and I’ll ask for a rematch.",
    Illustration: GameController,
    className: "bg-purple lg:col-span-5",
  },
  {
    title: "Friends for life",
    text: "My Erasmus exchange in Poland lasted one semester. The friendships stuck.",
    Illustration: Passport,
    className: "bg-blue lg:col-span-5",
  },
  {
    title: "A little shy at first",
    text: "I love meeting new people. If I seem outgoing, you probably caught me just after I worked up the courage to say hi.",
    Illustration: ShyBrain,
    className: "bg-mint lg:col-span-7",
  },
];
