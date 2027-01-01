export function createBarcodeGradient(widths: number[]) {
  let position = 0;

  const stops = widths.map((width, index) => {
    const color = index % 2 === 0 ? "currentColor" : "transparent";
    const start = position;
    position += width;

    return `${color} ${start}px ${position}px`;
  });

  return `repeating-linear-gradient(90deg, ${stops.join(", ")})`;
}
