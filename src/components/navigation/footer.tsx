import { cacheLife } from "next/cache";
import { CoffeeCup } from "@miroiu.dev/components/illustrations/coffee-cup";
import { FooterUnderline } from "@miroiu.dev/components/illustrations/footer-underline";
import { WavingMascot } from "@miroiu.dev/components/illustrations/waving-mascot";
import { BackToTop } from "./back-to-top";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="bg-ink text-paper before:block before:h-2.75 before:border-t-3 before:border-ink before:bg-pink print:hidden">
      <div className="page-container items-center max-md:grid max-md:grid-cols-[1fr_auto] max-md:gap-4 max-md:pt-6.5 max-md:pb-8.5 md:flex md:gap-[clamp(22px,3vw,48px)] md:py-[clamp(32px,3vw,48px)]">
        <WavingMascot className="w-32 shrink-0 md:w-[clamp(145px,17vw,235px)]" />

        <div className="max-md:col-span-full max-md:row-start-2">
          <p className="font-display text-[clamp(26px,8.2vw,46px)] leading-[1.06] font-extrabold tracking-tighter md:text-[clamp(32px,4.2vw,62px)]">
            Thanks for{" "}
            <span className="relative inline-block">
              stopping by!
              <FooterUnderline className="absolute bottom-[-0.2em] left-0 w-full" />
            </span>
          </p>

          <small className="mt-4.5 flex items-center gap-1.5 text-[clamp(11px,3.1vw,15px)] max-[371px]:flex-col max-[371px]:items-start max-[371px]:gap-0.5 max-[371px]:text-[13px] md:mt-6 md:gap-2.75 md:text-[clamp(14px,1.22vw,17px)]">
            <span>© {year} miroiu.dev</span>
            <b aria-hidden className="text-pink max-[371px]:hidden">
              ✦
            </b>
            <span className="inline-flex items-center gap-[0.32em]">
              Built with curiosity &amp; caffeine
              <CoffeeCup className="w-[1.75em] shrink-0" />
            </span>
          </small>
        </div>

        <BackToTop className="mr-1.5 ml-auto" />
      </div>
    </footer>
  );
}
