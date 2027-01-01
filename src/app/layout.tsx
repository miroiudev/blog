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
    <html lang="en" className={`${dmSans.variable} ${bricolage.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
