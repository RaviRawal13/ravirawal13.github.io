import { useState } from 'react';
import { OPEN_SOURCE_REPOS, type OpenSourceRepo } from '@site/src/data/portfolioData';
import { DetailModal } from '@site/src/components/DetailModal';
import { emitToast } from '@site/src/components/ToastBanner';

interface HomeOpenSourceSectionProps {
  eyebrow?: string;
  heading?: string;
}

export function HomeOpenSourceSection({
  eyebrow = 'Code & libraries',
  heading = 'Open Source Projects',
}: HomeOpenSourceSectionProps) {
  const [selectedRepo, setSelectedRepo] = useState<OpenSourceRepo | null>(null);

  return (
    <section
      id="oss"
      aria-labelledby="oss-heading"
      className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-xl border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
          {eyebrow}
        </span>
        <h2
          id="oss-heading"
          className="font-headline font-expressive-soft text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface m-0"
        >
          {heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {OPEN_SOURCE_REPOS.map((repo) => (
          <article
            key={repo.slug}
            className="h-full flex flex-col justify-between p-6 md:p-7 rounded-2xl glass-bento glass-bento-interactive gap-5"
          >
            <header className="flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-1">
                <h3 className="font-title font-expressive-soft text-title-lg text-light-on-surface dark:text-dark-on-surface m-0">
                  {repo.name}
                </h3>
                <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant m-0">
                  {repo.languageAndLicense}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums whitespace-nowrap shrink-0">
                {repo.stars}
              </span>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
              {repo.description}
            </p>
            <footer className="flex items-center justify-between pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={() => setSelectedRepo(repo)}
                className="group inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 p-0"
              >
                <span>View repository</span>
                <span
                  className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  north_east
                </span>
              </button>
            </footer>
          </article>
        ))}
      </div>

      <DetailModal
        isOpen={Boolean(selectedRepo)}
        onClose={() => setSelectedRepo(null)}
        eyebrow={
          selectedRepo ? `${selectedRepo.languageAndLicense} · ${selectedRepo.stars}` : ''
        }
        title={selectedRepo?.name ?? ''}
      >
        {selectedRepo && (
          <div className="flex flex-col gap-gutter-lg">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
              {selectedRepo.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              {selectedRepo.benchmarks.map((b) => (
                <div
                  key={b.label}
                  className="p-4 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1"
                >
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {b.label}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {b.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface m-0">
                Architecture Highlights
              </h3>
              <ul className="flex flex-col gap-gutter-xs list-disc pl-5 text-light-on-surface-variant dark:text-dark-on-surface-variant m-0">
                {selectedRepo.architectureHighlights.map((item) => (
                  <li key={item} className="font-body text-body-md">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm p-4 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <code className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface overflow-x-auto bg-transparent border-0 p-0">
                $ {selectedRepo.installCmd}
              </code>
              <div className="flex items-center gap-gutter-sm shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(selectedRepo.installCmd).catch(() => {});
                    emitToast(`Copied: ${selectedRepo.installCmd}`);
                  }}
                  className="px-3 py-1.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface hover:border-light-primary hover:text-light-primary dark:hover:border-dark-primary dark:hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Copy command
                </button>
                <a
                  href={selectedRepo.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap shrink-0 no-underline hover:no-underline"
                >
                  <span>GitHub</span>
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    north_east
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
