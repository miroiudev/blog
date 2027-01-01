const NON_BREAKING_SPACE = "\u00a0";
const LAST_SPACE = /\s+(?=\S*$)/;
const TEXT_BLOCKS = new Set(["p", "li"]);
const NESTED_BLOCKS = new Set(["p", "ul", "ol", "pre"]);

function collectTextNodes(node, isCode = false) {
  if (node.type === "text") return [{ node, isCode }];

  const isInsideCode = isCode || node.tagName === "code";
  return (node.children ?? []).flatMap((child) =>
    collectTextNodes(child, isInsideCode),
  );
}

function joinLastWords(block) {
  let hasLastWord = false;

  for (const { node, isCode } of collectTextNodes(block).reverse()) {
    const trailingText = hasLastWord ? node.value : node.value.trimEnd();
    const hasSpace = LAST_SPACE.test(trailingText);

    if (hasSpace && isCode) return;
    if (hasSpace) {
      node.value = trailingText.replace(LAST_SPACE, NON_BREAKING_SPACE);
      return;
    }

    hasLastWord ||= trailingText.length > 0;
  }
}

function visitTextBlocks(node) {
  const children = node.children ?? [];
  const hasNestedBlocks = children.some(({ tagName }) =>
    NESTED_BLOCKS.has(tagName),
  );

  if (TEXT_BLOCKS.has(node.tagName) && !hasNestedBlocks) {
    joinLastWords(node);
    return;
  }

  children.forEach(visitTextBlocks);
}

export default function rehypeKeepLastWords() {
  return visitTextBlocks;
}
