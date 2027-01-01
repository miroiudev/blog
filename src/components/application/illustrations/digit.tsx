const DIGIT_PATHS = {
  0: "M0 111C0 -40 196 -40 196 111S0 262 0 111ZM58 111C58 197 138 197 138 111S58 25 58 111Z",
  4: "M87 1H150L67 125H116V86H169V125H193V173H169V217H113V173H1V130Z",
  5: "M14 0H178V49H64L61 86C93 69 189 69 189 152C189 246 39 252 0 187L47 157C76 198 131 184 131 152C131 119 83 120 59 138L5 130Z",
};

interface DigitProps {
  value: keyof typeof DIGIT_PATHS;
  transform: string;
  className: string;
}

export function Digit({ value, transform, className }: DigitProps) {
  const path = DIGIT_PATHS[value];

  return (
    <g transform={transform} fillRule="evenodd">
      <path d={path} transform="translate(6 7)" className="fill-current" />
      <path d={path} className={className} />
    </g>
  );
}
