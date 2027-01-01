import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@miroiu.dev/components/navigation/footer";
import { Navbar } from "@miroiu.dev/components/navigation/navbar";
import "@miroiu.dev/styles/globals.css";

const dmSans = localFont({
  src: "../assets/fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
});

// Romanian, Polish and other extended Latin letters, downloaded only when used.
const dmSansLatinExt = localFont({
  src: "../assets/fonts/dm-sans-latin-ext.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans-latin-ext",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const bricolage = localFont({
  src: "../assets/fonts/bricolage-grotesque.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: {
    default: "Gabriel Miroiu | Fullstack Developer",
    template: "%s | Gabriel Miroiu",
  },
  description: "Gabriel Miroiu’s blog and developer portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSansLatinExt.variable} ${bricolage.variable}`}
    >
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
