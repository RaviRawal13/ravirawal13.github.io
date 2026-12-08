import Link from '@docusaurus/Link';
import { ASSETS, CASE_STUDIES, ESSAYS, OPEN_SOURCE_REPOS } from '@site/src/data/portfolioData';
import { SmartImage } from '@site/src/components/SmartImage';
import { SeoHelmet } from '@site/src/components/SeoHelmet';

interface CaseStudyDetailViewProps {
  slug: string;
}

export function CaseStudyDetailView({ slug }: CaseStudyDetailViewProps) {
  const study = CASE_STUDIES.find((c) => c.slug === slug) ?? CASE_STUDIES[0];
  const relatedOss =
    OPEN_SOURCE_REPOS.find((r) => r.slug === study.relatedOssSlug) ?? OPEN_SOURCE_REPOS[0];
  const relatedEssay =
    ESSAYS.find((e) => e.permalink === study.relatedEssayRoute) ?? ESSAYS[1];
  const otherStudies = CASE_STUDIES.filter((c) => c.slug !== study.slug);

  const pageTitle = `${study.title} — Elena Chen`;

  return (
    <>
      <SeoHelmet
        title={pageTitle}
        description={study.lead}
        type="article"
        image={study.hasDiagram ? ASSETS.diagramLight : ASSETS.portrait}
        imageAlt={
          study.hasDiagram
            ? `Architecture diagram for ${study.title}`
            : 'Elena Chen — Principal Distributed Systems Engineer'
        }
        tags={study.tags}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: study.title,
          description: study.lead,
          author: {
            '@type': 'Person',
            name: 'Elena Chen',
          },
          keywords: study.tags.join(', '),
          about: study.company,
        }}
      />
      <div className="max-w-5xl mx-auto px-page-margin py-section flex flex-col gap-section w-full">
        {/* Back Navigation & Case Study Header */}
        <section aria-labelledby="case-study-heading" className="flex flex-col gap-gutter-lg">
          <div>
            <Link
              to="/#work"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline no-underline"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Selected Work</span>
            </Link>
          </div>

          <div className="flex flex-col gap-gutter-sm max-w-3xl">
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
              CASE STUDY · {study.company} · {study.period}
            </span>
            <h1
              id="case-study-heading"
              className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance m-0"
            >
              {study.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
              {study.lead}
            </p>
          </div>

          {/* Key Attributes Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                ROLE
              </span>
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {study.role}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                SCALE
              </span>
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {study.scale}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {study.primaryMetricLabel}
              </span>
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {study.primaryMetricValue}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {study.uptimeOrOutcomeLabel}
              </span>
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {study.uptimeOrOutcomeValue}
              </span>
            </div>
          </div>

          {/* Architecture Diagram */}
          {study.hasDiagram && (
            <figure className="rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container m-0">
              <SmartImage
                src={ASSETS.diagramLight}
                alt="Topology of the geo-distributed Raft consensus mesh across availability zones"
                fallbackTitle="Figure 1: Multi-Region Consensus Topology"
                fallbackSubtitle="Commit-index read barriers and cross-AZ witness nodes"
                className="block dark:hidden w-full max-h-96 object-cover"
              />
              <SmartImage
                src={ASSETS.diagramDark}
                alt="Topology of the geo-distributed Raft consensus mesh across availability zones"
                fallbackTitle="Figure 1: Multi-Region Consensus Topology"
                fallbackSubtitle="Commit-index read barriers and cross-AZ witness nodes"
                className="hidden dark:block w-full max-h-96 object-cover"
              />
              {study.diagramCaption && (
                <figcaption className="px-gutter-lg py-3 border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {study.diagramCaption}
                  </span>
                </figcaption>
              )}
            </figure>
          )}
        </section>

        {/* Narrative Section 01: Problem & Constraints */}
        <section
          aria-label="Architecture breakdown"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pt-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
              01 · CONTEXT
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface m-0">
              Problem &amp; Constraints
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-gutter-md max-w-prose">
            {study.problemParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Narrative Section 02: Key Design Decisions */}
        <section
          aria-label="System design decisions"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pt-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
              02 · ARCHITECTURE
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface m-0">
              Key Design Decisions
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-gutter-md">
            {study.decisions.map((decision) => (
              <article
                key={decision.title}
                className="p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary"
              >
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface m-0">
                  {decision.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
                  {decision.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Related Artifacts */}
        <section
          aria-labelledby="related-heading"
          className="flex flex-col gap-gutter-lg pt-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              RELATED ARTIFACTS
            </span>
            <h2
              id="related-heading"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface m-0"
            >
              Open Source &amp; Writing from This Project
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="h-full flex flex-col justify-between p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant gap-gutter-md transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary">
              <header className="flex items-start justify-between gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface m-0">
                    {relatedOss.name}
                  </h3>
                  <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant m-0">
                    {relatedOss.languageAndLicense}
                  </p>
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {relatedOss.stars}
                </span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
                {relatedOss.description}
              </p>
              <footer className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                <Link
                  to="/#oss"
                  className="group inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline no-underline"
                >
                  <span>View repository</span>
                  <span
                    className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    north_east
                  </span>
                </Link>
              </footer>
            </article>

            <Link
              to={relatedEssay.permalink}
              className="group h-full flex flex-col justify-between p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant gap-gutter-md transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary no-underline hover:no-underline"
            >
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                  ESSAY · {relatedEssay.monthYear}
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change m-0">
                  {relatedEssay.title}
                </h3>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
                {relatedEssay.summary}
              </p>
            </Link>
          </div>
        </section>

        {/* Other Case Studies Strip */}
        <section
          aria-label="More selected work"
          className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant"
        >
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            MORE CASE STUDIES
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {otherStudies.map((other) => (
              <Link
                key={other.slug}
                to={other.route}
                className="group p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary no-underline hover:no-underline"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {other.company} · {other.period}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change">
                    {other.title}
                  </span>
                </div>
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary transition-transform duration-state-change group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
