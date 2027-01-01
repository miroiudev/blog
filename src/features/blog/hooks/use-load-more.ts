import { useState } from "react";

const BATCH_SIZE = 6;

export function useLoadMore<Item>(items: Item[]) {
  const [batch, setBatch] = useState(1);

  return {
    visibleItems: items.slice(0, batch * BATCH_SIZE),
    hasBatches: items.length > BATCH_SIZE,
    loadMore: () => setBatch(batch + 1),
  };
}
