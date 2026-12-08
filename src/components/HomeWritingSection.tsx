import { useState } from 'react';
import Link from '@docusaurus/Link';
import { ESSAYS, type EssayTopic } from '@site/src/data/portfolioData';

type HomeWritingFilter = 'all' | Extract<EssayTopic, 'consensus' | 'latency' | 'storage'>;

interface HomeWritingSectionProps {
  eyebrow?: string;
  heading?: string;
}

export function HomeWritingSection({
  eyebrow = 'Engineering notes',
  heading = 'Writing',
}: HomeWritingSectionProps) {
  const [writingFilter, setWritingFilter] = useState<HomeWritingFilter>('all');

  const homeEssays = ESSAYS.filter((e) => e.featuredOnHome);
  const filteredEssays =
    writingFilter === 'all'
      ? homeEssays
      : homeEssays.filter((e) => e.topic === writingFilter);

  const filterButtonClass = (active: boolean) =>
    `px-3 py-1.5 rounded-md font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer border-0 transition-colors duration-state-change ${
      active
        ? 'bg-light-on-surface text-light-surface dark:bg-dark-on-surface dark:text-dark-surface'
        : 'bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
    }`;

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-xl border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
            {eyebrow}
          </span>
          <h2
            id="writing-heading"
            className="font-headline font-expressive-soft text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface m-0"
          >
            {heading}
          </h2>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg glass-bento"
          role="group"
          aria-label="Filter essays by topic"
        >
          {(
            [
              { key: 'all', label: `All (${homeEssays.length})` },
              { key: 'consensus', label: 'Consensus' },
              { key: 'latency', label: 'Latency' },
              { key: 'storage', label: 'Storage' },
            ] as const
          ).map((filter) => (
            <button
              key={filter.key}
              type="button"
              aria-pressed={writingFilter === filter.key}
              onClick={() => setWritingFilter(filter.key)}
              className={filterButtonClass(writingFilter === filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="rounded-2xl glass-bento divide-y divide-light-outline-variant dark:divide-dark-outline-variant list-none m-0 p-0 overflow-hidden">
        {filteredEssays.map((essay) => (
          <li key={essay.slug}>
            <Link
              to={essay.permalink}
              className="group px-6 py-5 md:px-7 grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-start transition-colors duration-state-change hover:bg-light-surface-container-low/70 dark:hover:bg-dark-surface-container-high/55 no-underline hover:no-underline"
            >
              <span className="md:col-span-2 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {essay.monthYear}
              </span>
              <div className="md:col-span-8 flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change">
                  {essay.title}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {essay.summary}
                </span>
              </div>
              <span className="md:col-span-2 md:text-right font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {essay.readTime}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex justify-end">
        <Link
          to="/writing"
          className="group inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0 no-underline"
        >
          <span>Browse all {ESSAYS.length} essays</span>
          <span
            className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </Link>
      </div>
    </section>
  );
}
