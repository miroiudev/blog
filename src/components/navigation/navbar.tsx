import Link from "next/link";
import { Envelope } from "@miroiu.dev/components/illustrations/envelope";
import { Logo } from "@miroiu.dev/components/illustrations/logo";
import * as NavbarLink from "./navbar-link";

interface NavbarItem {
  href: string;
  label: string;
  section?: string;
}

const NAVBAR_LINKS: NavbarItem[] = [
  { href: "/", label: "Blog", section: "/post/" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="print:hidden border-b-[2.5px] border-ink">
      <div className="page-container flex items-center justify-between gap-5 max-md:flex-wrap max-md:gap-x-1.25 max-md:py-4 md:h-23 touch:gap-y-1.5 touch:pb-1.75">
        <Link
          id="home-link"
          href="/"
          aria-label="miroiu.dev — Blog"
          className="group touch:inline-flex touch:min-h-11 touch:items-center"
        >
          <Logo className="w-[min(50vw,190px)] md:w-[clamp(182px,21vw,220px)]" />
        </Link>

        <nav
          aria-label="Main"
          className="flex items-center font-[750] max-md:order-last max-md:w-full max-md:justify-between max-md:text-[15px] md:gap-6 lg:gap-10"
        >
          {NAVBAR_LINKS.map(({ href, label, section }) => (
            <NavbarLink.Text key={href} href={href} section={section}>
              {label}
            </NavbarLink.Text>
          ))}
        </nav>

        <NavbarLink.Button href="/contact">
          Let’s talk
          <Envelope className="size-5 -rotate-9 overflow-visible md:size-6.75" />
        </NavbarLink.Button>
      </div>
    </header>
  );
}
