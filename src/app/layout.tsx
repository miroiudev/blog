import type { Metadata } from "next";
import { Footer } from "@miroiu.dev/components/navigation/footer";
import { Navbar } from "@miroiu.dev/components/navigation/navbar";
import { fontVariables } from "@miroiu.dev/styles/fonts";
import "@miroiu.dev/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Gabriel Miroiu | Fullstack Developer",
    template: "%s | Gabriel Miroiu",
  },
  description: "Gabriel Miroiu’s blog and developer portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
