"use client";

import { ServerError } from "@miroiu.dev/components/application/server-error";
import { fontVariables } from "@miroiu.dev/assets/fonts";
import "@miroiu.dev/styles/globals.css";

function reloadPage() {
  window.location.reload();
}

export default function GlobalErrorPage() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className="flex min-h-svh flex-col justify-center pt-page-top">
          <ServerError onRetry={reloadPage} />
        </main>
      </body>
    </html>
  );
}
