import Link from "next/link";
import { AUTHOR_NAME } from "@miroiu.dev/constants/site";
import { BlogLettering } from "@miroiu.dev/features/blog/illustrations/blog-lettering";

export function Masthead() {
  return (
    <div className="pt-[clamp(26px,3vw,44px)] pb-section text-center">
      <h1 className="mx-auto w-full max-w-212.5">
        <span className="sr-only">Blog</span>
        <BlogLettering className="h-auto w-full" />
      </h1>
      <p className="mt-3 text-[clamp(16px,1.45vw,21px)] tracking-[-0.02em] text-balance">
        Notes on code, design, and life by{" "}
        <Link
          href="/about"
          className="font-extrabold whitespace-nowrap underline decoration-pink decoration-3 underline-offset-4 hover:decoration-ink"
        >
          {AUTHOR_NAME}
        </Link>
        .
      </p>
    </div>
  );
}
