import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@miroiu.dev/constants/site";
import { Footer } from "@miroiu.dev/components/navigation/footer";
import { Navbar } from "@miroiu.dev/components/navigation/navbar";
import { fontVariables } from "@miroiu.dev/assets/fonts";
import "@miroiu.dev/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gabriel Miroiu | Fullstack Developer",
    template: "%s | Gabriel Miroiu",
  },
  description: "Gabriel Miroiu’s blog and developer portfolio.",
  openGraph: { type: "website", siteName: SITE_NAME },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-svh flex-col">
        <Navbar />
        <main className="flex flex-1 flex-col pt-page-top">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
