interface XIconProps {
  className?: string;
}

export function XIcon({ className }: XIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="currentColor"
    >
      <path d="M18.9 2H22l-7.1 8.1L23.25 22H16.7l-5.14-7.33L5.15 22H2l8.13-9.29L2.6 2h6.72l4.25 6.09ZM17.8 20h1.64L8.26 3.9H6.44Z" />
    </svg>
  );
}
