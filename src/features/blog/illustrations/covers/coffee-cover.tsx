import { CoverCanvas, type CoverProps } from "./cover-canvas";

export function CoffeeCover({ className }: CoverProps) {
  return (
    <CoverCanvas className={className}>
      <path
        d="M163 56c-19-19 20-16 1-36m34 34c-19-19 20-16 1-40m34 42c-19-19 20-16 1-36"
        strokeWidth="4"
      />
      <ellipse cx="198" cy="170" rx="98" ry="12" fill="#191816" />
      <ellipse cx="193" cy="164" rx="98" ry="12" fill="#fff9ee" />
      <path
        d="M250 90c71-31 63 58-12 53l4-16c45 0 54-41 7-20Z"
        fill="#fff9ee"
      />
      <path d="M126 81q0 85 61 85h12q61 0 61-85" fill="#fff9ee" />
      <ellipse cx="193" cy="81" rx="67" ry="13" fill="#854d37" />
      <path d="M177 113v8m30-8v8" strokeWidth="7" />
      <path d="M175 130q17 22 35 0" strokeWidth="4" />
    </CoverCanvas>
  );
}
