import type { Metadata } from "next";
import localFont from "next/font/local";
import { Navbar } from "@miroiu.dev/components/navigation/navbar";
import "@miroiu.dev/styles/globals.css";

const dmSans = localFont({
  src: "../assets/fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Gabriel Miroiu | Fullstack Developer",
  description: "Gabriel Miroiu’s blog and developer portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
