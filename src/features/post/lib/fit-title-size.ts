const MAX_SIZE = 88;
const MIN_SIZE = 24;
const AVERAGE_CHARACTER_WIDTH = 0.52;

interface TitleArea {
  width: number;
  height: number;
}

function countLines(title: string, charactersPerLine: number) {
  let lines = 1;
  let lineLength = 0;

  for (const word of title.split(" ")) {
    const nextLength = lineLength ? lineLength + 1 + word.length : word.length;
    const startsNewLine = lineLength > 0 && nextLength > charactersPerLine;

    if (startsNewLine) lines += 1;
    lineLength = startsNewLine ? word.length : nextLength;
  }

  return lines;
}

export function fitTitleSize(title: string, { width, height }: TitleArea) {
  const longestWord = Math.max(...title.split(" ").map((word) => word.length));

  for (let size = MAX_SIZE; size > MIN_SIZE; size -= 2) {
    const charactersPerLine = width / (size * AVERAGE_CHARACTER_WIDTH);
    const fitsWidth = longestWord <= charactersPerLine;
    const fitsHeight = countLines(title, charactersPerLine) * size <= height;

    if (fitsWidth && fitsHeight) return size;
  }

  return MIN_SIZE;
}
