import { useEffect, useState } from "react";

const CONFIRMATION_DURATION = 1650;

export function useClipboard() {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;

    const timeout = setTimeout(() => setIsCopied(false), CONFIRMATION_DURATION);
    return () => clearTimeout(timeout);
  }, [isCopied]);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
    } catch {
      window.prompt("Copy this text", text);
    }
  }

  return { isCopied, copy };
}
