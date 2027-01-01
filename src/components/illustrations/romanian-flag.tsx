interface RomanianFlagProps {
  className?: string;
}

export function RomanianFlag({ className }: RomanianFlagProps) {
  return (
    <svg
      viewBox="0 0 18 12"
      preserveAspectRatio="none"
      aria-hidden
      className={className}
    >
      <path fill="#002b7f" d="M0 0h6v12H0z" />
      <path fill="#fcd116" d="M6 0h6v12H6z" />
      <path fill="#ce1126" d="M12 0h6v12h-6z" />
    </svg>
  );
}
