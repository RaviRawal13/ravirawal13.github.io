import Link from '@docusaurus/Link';
import { EXPERIENCE_ROLES } from '@site/src/data/portfolioData';
import { SeoHelmet } from '@site/src/components/SeoHelmet';

interface RoleDetailViewProps {
  slug: string;
}

export function RoleDetailView({ slug }: RoleDetailViewProps) {
  const role = EXPERIENCE_ROLES.find((r) => r.slug === slug) ?? EXPERIENCE_ROLES[0];

  const pageTitle = `${role.company} — ${role.shortTitle} — Ravi Rawal`;

  return (
    <>
      <SeoHelmet
        title={pageTitle}
        description={role.lead}
        type="profile"
        tags={role.tags}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          name: pageTitle,
          description: role.lead,
          mainEntity: {
            '@type': 'Person',
            name: 'Ravi Rawal',
            jobTitle: role.fullTitle,
            worksFor: {
              '@type': 'Organization',
              name: role.company,
            },
          },
        }}
      />
      <div className="max-w-5xl mx-auto px-page-margin py-section flex flex-col gap-section w-full">
        {/* Back Navigation & Role Header */}
        <section aria-labelledby="role-detail-heading" className="flex flex-col gap-gutter-lg">
          <div>
            <Link
              to="/experience"
              className="group inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline no-underline"
            >
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-state-change group-hover:-translate-x-0.5"
                aria-hidden="true"
              >
                arrow_back
              </span>
              <span>Back to Work Experience</span>
            </Link>
          </div>

          <div className="flex flex-col gap-gutter-sm max-w-3xl">
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
              {role.company.toUpperCase()} · {role.period} ·{' '}
              {role.locationAndOrg.split('·')[0].trim().toUpperCase()}
            </span>
            <h1
              id="role-detail-heading"
              className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance m-0"
            >
              {role.fullTitle}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
              {role.lead}
            </p>
          </div>

          {/* Role Scope Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
            {role.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {metric.label}
                </span>
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Key Initiatives & Outcomes */}
        <section
          aria-labelledby="initiatives-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start pt-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              01 · EXECUTION
            </span>
            <h2
              id="initiatives-heading"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface m-0"
            >
              Key Initiatives
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            {role.initiatives.map((item) => (
              <article
                key={item.title}
                className="p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary"
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface m-0">
                    {item.title}
                  </h3>
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                    {item.metric}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
                  {item.description}
                </p>
                {item.caseStudyRoute && (
                  <div className="pt-gutter-xs">
                    <Link
                      to={item.caseStudyRoute}
                      className="group inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline no-underline"
                    >
                      <span>Read architecture case study</span>
                      <span
                        className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Organizational Leadership */}
        <section
          aria-labelledby="leadership-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start pt-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              02 · LEADERSHIP
            </span>
            <h2
              id="leadership-heading"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface m-0"
            >
              Org &amp; Technical Bar
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-gutter-md max-w-prose">
            <ul className="flex flex-col gap-gutter-md list-disc pl-5 text-light-on-surface-variant dark:text-dark-on-surface-variant m-0">
              {role.leadershipBullets.map((bullet) => (
                <li key={bullet} className="font-body text-body-lg text-pretty">
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-sm">
              {role.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Role Navigation Strip */}
        <section
          aria-label="Adjacent roles"
          className="pt-gutter-xl border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md"
        >
          {role.previousRoleRoute && role.previousRoleLabel && (
            <Link
              to={role.previousRoleRoute}
              className="group p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary no-underline hover:no-underline"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  PREVIOUS ROLE
                </span>
                <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change">
                  {role.previousRoleLabel}
                </span>
              </div>
              <span
                className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary transition-transform duration-state-change group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          )}

          {role.nextRoleRoute && role.nextRoleLabel && (
            <Link
              to={role.nextRoleRoute}
              className="group p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary no-underline hover:no-underline"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  NEXT ROLE
                </span>
                <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change">
                  {role.nextRoleLabel}
                </span>
              </div>
              <span
                className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary transition-transform duration-state-change group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          )}
        </section>
      </div>
    </>
  );
}
