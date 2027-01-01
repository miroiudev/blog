import { BARCODE_PATTERNS } from "@miroiu.dev/features/experience/constants/barcode-patterns";
import { createBarcodeGradient } from "@miroiu.dev/features/experience/lib/create-barcode-gradient";
import { cn } from "@miroiu.dev/utils/cn";

interface BarcodeProps {
  pattern: keyof typeof BARCODE_PATTERNS;
  className?: string;
}

export function Barcode({ pattern, className }: BarcodeProps) {
  return (
    <span
      aria-hidden
      className={cn("block", className)}
      style={{
        backgroundImage: createBarcodeGradient(BARCODE_PATTERNS[pattern]),
      }}
    />
  );
}
