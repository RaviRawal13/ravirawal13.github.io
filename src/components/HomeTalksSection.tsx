import { useState } from 'react';
import Link from '@docusaurus/Link';
import { TALKS, type Talk } from '@site/src/data/portfolioData';
import { DetailModal } from '@site/src/components/DetailModal';

interface HomeTalksSectionProps {
  eyebrow?: string;
  heading?: string;
}

export function HomeTalksSection({
  eyebrow = 'Conferences & interactive decks',
  heading = 'Talks',
}: HomeTalksSectionProps) {
  const [selectedTalk, setSelectedTalk] = useState<Talk | null>(null);

  return (
    <section
      id="talks"
      aria-labelledby="talks-heading"
      className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-xl border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
            {eyebrow}
          </span>
          <h2
            id="talks-heading"
            className="font-headline font-expressive-soft text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface m-0"
          >
            {heading}
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md m-0">
          Open any talk as a full-screen 16:9 interactive web deck with keyboard navigation and step-by-step diagrams.
        </p>
      </div>

      <ul className="rounded-2xl glass-bento divide-y divide-light-outline-variant dark:divide-dark-outline-variant list-none m-0 p-0 overflow-hidden">
        {TALKS.map((talk, index) => (
          <li
            key={talk.id}
            className="px-6 py-5 md:px-7 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors duration-state-change hover:bg-light-surface-container-low/70 dark:hover:bg-dark-surface-container-high/55"
          >
            <div className="flex flex-col gap-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                <span
                  className={
                    index === 0
                      ? 'text-light-primary dark:text-dark-primary font-medium'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }
                >
                  {talk.year}
                </span>
                <span aria-hidden="true">·</span>
                <span>{talk.venue}</span>
                <span aria-hidden="true">·</span>
                <span>{talk.slideCount} slides</span>
              </div>
              <Link
                to={`${talk.deckRoute}#1`}
                className="font-title font-expressive-soft text-title-md md:text-[18px] text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change no-underline hover:no-underline"
              >
                {talk.title}
              </Link>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedTalk(talk)}
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 p-0 transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {talk.primaryActionIcon}
                </span>
                <span>{talk.primaryActionLabel}</span>
              </button>

              <Link
                to={`${talk.deckRoute}#1`}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/70 dark:bg-dark-surface-container/80 font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary hover:text-light-primary dark:hover:border-dark-primary dark:hover:text-dark-primary whitespace-nowrap shrink-0 no-underline hover:no-underline transition-all duration-state-change hover:-translate-y-0.5"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  slideshow
                </span>
                <span>Open slides</span>
                <span
                  className="material-symbols-outlined text-[14px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  north_east
                </span>
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <DetailModal
        isOpen={Boolean(selectedTalk)}
        onClose={() => setSelectedTalk(null)}
        eyebrow={
          selectedTalk
            ? `${selectedTalk.year} · ${selectedTalk.venue} · ${selectedTalk.primaryActionLabel}`
            : ''
        }
        title={selectedTalk?.title ?? ''}
      >
        {selectedTalk && (
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-mono-sm tabular-nums">
              <span>{selectedTalk.durationOrVenueDetail}</span>
              <span>{selectedTalk.slideCount} interactive slides</span>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
              {selectedTalk.abstract}
            </p>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface m-0">
                Key Takeaways
              </h3>
              <ul className="flex flex-col gap-gutter-sm list-disc pl-5 text-light-on-surface-variant dark:text-dark-on-surface-variant m-0">
                {selectedTalk.keyTakeaways.map((point) => (
                  <li key={point} className="font-body text-body-md">
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface m-0">
                Deck Chapters
              </h3>
              <ol className="flex flex-col gap-2 p-4 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant list-none m-0">
                {selectedTalk.slideOutline.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface"
                  >
                    {item}
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex items-center justify-end pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <Link
                to={`${selectedTalk.deckRoute}#1`}
                onClick={() => setSelectedTalk(null)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap shrink-0 no-underline hover:no-underline transition-opacity duration-state-change hover:opacity-90"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  slideshow
                </span>
                <span>Launch interactive deck</span>
              </Link>
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
