export function StickerFilters() {
  return (
    <svg width={0} height={0} aria-hidden className="absolute">
      <defs>
        <filter id="die-cut" x="-35%" y="-35%" width="170%" height="170%">
          <feMorphology
            in="SourceAlpha"
            operator="dilate"
            radius={5}
            result="rim"
          />
          <feComponentTransfer in="rim" result="edge">
            <feFuncA type="linear" slope={3} />
          </feComponentTransfer>
          <feMorphology
            in="edge"
            operator="dilate"
            radius={1}
            result="outline"
          />
          <feFlood floodColor="var(--ink)" />
          <feComposite in2="outline" operator="in" result="ink" />
          <feFlood floodColor="var(--surface)" />
          <feComposite in2="edge" operator="in" result="border" />
          <feMerge>
            <feMergeNode in="ink" />
            <feMergeNode in="border" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="fine-lines">
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
