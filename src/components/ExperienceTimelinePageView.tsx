import { useState } from 'react';
import Link from '@docusaurus/Link';
import { EXPERIENCE_ROLES } from '@site/src/data/portfolioData';
import { DetailModal } from '@site/src/components/DetailModal';
import { SeoHelmet } from '@site/src/components/SeoHelmet';
import { emitToast } from '@site/src/components/ToastBanner';

export function ExperienceTimelinePageView() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const pageTitle = 'Work Experience — Elena Chen';
  const pageDescription =
    'Fourteen years of technical leadership building distributed storage engines, consensus protocols, and high-throughput cloud infrastructure.';

  return (
    <>
      <SeoHelmet
        title={pageTitle}
        description={pageDescription}
        type="profile"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          name: pageTitle,
          description: pageDescription,
          mainEntity: {
            '@type': 'Person',
            name: 'Elena Chen',
            jobTitle: 'Principal Distributed Systems Engineer',
          },
        }}
      />
      <div className="max-w-5xl mx-auto px-page-margin py-section flex flex-col gap-section w-full">
        {/* Page Header */}
        <section
          aria-labelledby="exp-page-heading"
          className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              CAREER TIMELINE · 2012–PRESENT
            </span>
            <h1
              id="exp-page-heading"
              className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance m-0"
            >
              Work Experience
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
              Fourteen years of technical leadership building distributed storage engines, consensus protocols, and high-throughput cloud infrastructure.
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => {
                setCvModalOpen(true);
                emitToast('CV request link copied — elena@echen.dev');
                navigator.clipboard?.writeText('elena@echen.dev').catch(() => {});
              }}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container-low dark:text-dark-on-surface font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low hover:border-light-primary hover:text-light-primary dark:hover:border-dark-primary dark:hover:text-dark-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                description
              </span>
              <span>Request Full CV</span>
            </button>
          </div>
        </section>

        {/* Detailed Experience Timeline */}
        <section aria-label="Detailed role history" className="flex flex-col">
          <ol className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-y border-light-outline-variant dark:border-dark-outline-variant list-none pl-0 m-0">
            {EXPERIENCE_ROLES.map((role, index) => (
              <li
                key={role.slug}
                className="py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
              >
                <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
                  <span
                    className={`font-mono text-mono-md tabular-nums ${
                      index === 0
                        ? 'text-light-primary dark:text-dark-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {role.period}
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface m-0">
                    {role.company}
                  </h2>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {role.locationAndOrg}
                  </span>
                </div>

                <div className="lg:col-span-8 flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <Link
                      to={role.route}
                      className="group inline-flex items-center gap-gutter-xs hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change no-underline hover:no-underline"
                    >
                      <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary m-0">
                        {role.fullTitle}
                      </h3>
                      <span
                        className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary transition-transform duration-state-change group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </Link>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
                      {role.lead}
                    </p>
                  </div>

                  {role.bullets.length > 0 && (
                    <ul className="flex flex-col gap-gutter-sm list-disc pl-5 text-light-on-surface-variant dark:text-dark-on-surface-variant m-0">
                      {role.bullets.map((bullet) => (
                        <li key={bullet} className="font-body text-body-md text-pretty">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-xs">
                    {role.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Education & Advisory */}
        <section
          aria-labelledby="credentials-heading"
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch"
        >
          <article className="h-full flex flex-col justify-between p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant gap-gutter-md transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                EDUCATION
              </span>
              <h2
                id="credentials-heading"
                className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface m-0"
              >
                M.S. in Computer Science
              </h2>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant m-0">
              University of California, Berkeley · Distributed Systems &amp; Operating Systems Track (2010–2012).
            </p>
          </article>

          <article className="h-full flex flex-col justify-between p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant gap-gutter-md transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                ADVISORY &amp; PATENTS
              </span>
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface m-0">
                Technical Advisor &amp; Program Committees
              </h2>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant m-0">
              USENIX ATC Program Committee (2023–2025). Technical advisor to two Series A infrastructure startups on storage reliability.
            </p>
          </article>
        </section>

        <DetailModal
          isOpen={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
          eyebrow="CURRICULUM VITAE · ELENA CHEN"
          title="Full Resume & Architecture Dossier"
        >
          <div className="flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant m-0">
              A printable PDF copy of Elena Chen&apos;s complete CV—including patent filings, USENIX ATC program committee citations, and 14-year production systems history—is available directly via email.
            </p>
            <div className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                DIRECT CONTACT
              </span>
              <a
                href="mailto:elena@echen.dev?subject=Full%20CV%20Request"
                className="font-mono text-mono-md text-light-primary dark:text-dark-primary hover:underline no-underline"
              >
                elena@echen.dev
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="inline-flex items-center gap-2 px-gutter-md py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:border-light-primary hover:text-light-primary dark:hover:border-dark-primary dark:hover:text-dark-primary cursor-pointer transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  print
                </span>
                <span>Print Timeline</span>
              </button>
              <a
                href="mailto:elena@echen.dev?subject=Full%20CV%20Request"
                className="inline-flex items-center gap-2 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg no-underline hover:no-underline"
              >
                <span>Email Request</span>
              </a>
            </div>
          </div>
        </DetailModal>
      </div>
    </>
  );
}
