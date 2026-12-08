import { useState } from 'react';
import Link from '@docusaurus/Link';
import { EXPERIENCE_ROLES, type ExperienceRole } from '@site/src/data/portfolioData';

type TimelineOrder = 'chronological' | 'reverse';

interface ExperienceTimelineProps {
  roles?: ExperienceRole[];
  defaultOrder?: TimelineOrder;
}

export function ExperienceTimeline({
  roles = EXPERIENCE_ROLES,
  defaultOrder = 'chronological',
}: ExperienceTimelineProps) {
  const [order, setOrder] = useState<TimelineOrder>(defaultOrder);

  const orderedRoles = order === 'chronological' ? [...roles].reverse() : roles;

  const orderButtonClass = (active: boolean) =>
    `px-3 py-1.5 rounded-md font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer border-0 transition-colors duration-state-change ${
      active
        ? 'bg-light-on-surface text-light-surface dark:bg-dark-on-surface dark:text-dark-surface'
        : 'bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
    }`;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-xl border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
            Career timeline · 2012–Present
          </span>
          <h2
            id="experience-heading"
            className="font-headline font-expressive-soft text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface m-0"
          >
            Experience
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg glass-bento"
            role="group"
            aria-label="Timeline sort order"
          >
            <button
              type="button"
              aria-pressed={order === 'chronological'}
              onClick={() => setOrder('chronological')}
              className={orderButtonClass(order === 'chronological')}
            >
              Chronological
            </button>
            <button
              type="button"
              aria-pressed={order === 'reverse'}
              onClick={() => setOrder('reverse')}
              className={orderButtonClass(order === 'reverse')}
            >
              Latest first
            </button>
          </div>

          <Link
            to="/experience"
            className="group inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0 no-underline"
          >
            <span>Full timeline</span>
            <span
              className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </Link>
        </div>
      </div>

      <ol className="rounded-2xl glass-bento divide-y divide-light-outline-variant dark:divide-dark-outline-variant list-none m-0 p-0 overflow-hidden">
        {orderedRoles.map((role) => {
          const isCurrent = role.period.toUpperCase().includes('PRESENT');

          return (
            <li key={role.slug}>
              <Link
                to={role.route}
                className="group grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-start p-6 md:px-7 md:py-6 transition-colors duration-state-change hover:bg-light-surface-container-low/70 dark:hover:bg-dark-surface-container-high/55 no-underline hover:no-underline"
              >
                <div className="md:col-span-4 flex flex-col gap-1">
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      isCurrent
                        ? 'text-light-primary dark:text-dark-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {role.period}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {role.company}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {role.locationAndOrg}
                  </span>
                </div>

                <div className="md:col-span-8 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title font-expressive-soft text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change m-0">
                      {role.shortTitle}
                    </h3>
                    <span
                      className="material-symbols-outlined text-[17px] text-light-on-surface-variant dark:text-dark-on-surface-variant opacity-50 group-hover:opacity-100 group-hover:text-light-primary dark:group-hover:text-dark-primary transition-all duration-state-change group-hover:translate-x-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
                    {role.shortSummary}
                  </p>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant/90 dark:text-dark-on-surface-variant/90 pt-1">
                    {role.tags.slice(0, 3).join(' · ')}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
