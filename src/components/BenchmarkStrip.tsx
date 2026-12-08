interface BenchmarkItem {
  label: string;
  value: string;
  subtext: string;
  highlighted?: boolean;
}

interface BenchmarkStripProps {
  items: BenchmarkItem[];
}

export function BenchmarkStrip({ items }: BenchmarkStripProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md my-2">
      {items.map((bm) => (
        <div
          key={bm.label}
          className={`p-gutter-md rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border flex flex-col gap-gutter-xs ${
            bm.highlighted
              ? 'border-light-primary dark:border-dark-primary'
              : 'border-light-outline-variant dark:border-dark-outline-variant'
          }`}
        >
          <span
            className={`font-mono text-mono-sm ${
              bm.highlighted
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {bm.label}
          </span>
          <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {bm.value}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {bm.subtext}
          </span>
        </div>
      ))}
    </div>
  );
}
