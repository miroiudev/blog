"use client";

import { ServerError } from "@miroiu.dev/components/application/server-error";

interface ErrorPageProps {
  retry: () => void;
}

export default function ErrorPage({ retry }: ErrorPageProps) {
  return <ServerError onRetry={() => retry()} />;
}
