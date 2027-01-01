import { useState } from "react";
import { FieldError } from "@miroiu.dev/components/ui/field-error";

interface DraftErrorProps {
  id: string;
  error?: string;
}

export function DraftError({ id, error }: DraftErrorProps) {
  const [lastError, setLastError] = useState(error);
  const hasNewError = error !== undefined && error !== lastError;

  if (hasNewError) setLastError(error);

  return (
    <FieldError id={id} aria-hidden={!error} className="error-notice mt-0">
      {error ?? lastError}
    </FieldError>
  );
}
