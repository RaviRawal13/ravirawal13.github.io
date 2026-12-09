import { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import SearchMetadata from '@theme/SearchMetadata';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import type { Props } from '@theme/BlogListPage';
import { emitToast } from '@site/src/components/ToastBanner';
import { SeoHelmet } from '@site/src/components/SeoHelmet';
import type { EssayTopic } from '@site/src/data/portfolioData';

type FilterOption = 'all' | EssayTopic;

function formatMonthDay(dateString: string): string {
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed
    .toLocaleDateString('en-US', { month: 'short', day: '2-digit', timeZone: 'UTC' })
    .toUpperCase();
}

function formatMonthYear(dateString: string): string {
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
    .toUpperCase();
}

export default function BlogListPage(props: Props) {
  const { metadata, items } = props;
  const {
    siteConfig: { title: siteTitle },
  } = useDocusaurusContext();
  const { blogDescription, blogTitle, permalink } = metadata;
  const isBlogOnlyMode = permalink === '/';
  const title = isBlogOnlyMode ? siteTitle : `${blogTitle} — Elena Chen`;

  const [selectedTopic, setSelectedTopic] = useState<FilterOption>('all');
  const rssPath = useBaseUrl('/writing/rss.xml');

  const normalizedItems = items.map(({ content }) => {
    const meta = content.metadata;
    const fm = meta.frontMatter as Record<string, unknown>;
    const topic = ((fm.topic as string) || 'architecture') as EssayTopic;
    const topicLabel = (fm.topic_label as string) || 'Architecture';
    const featuredSummary = (fm.featured_summary as string) || meta.description;
    const isFeatured = Boolean(fm.featured);
    const year = new Date(meta.date).getUTCFullYear().toString();
    const readTime = meta.readingTime
      ? `${Math.max(1, Math.round(meta.readingTime))} min read`
      : '10 min read';

    return {
      permalink: meta.permalink,
      title: meta.title,
      description: meta.description,
      featuredSummary,
      date: meta.date,
      year,
      monthDay: formatMonthDay(meta.date),
      monthYear: formatMonthYear(meta.date),
      readTime,
      topic,
      topicLabel,
      isFeatured,
    };
  });

  const featuredEssay =
    normalizedItems.find((item) => item.isFeatured) ?? normalizedItems[0];

  const filteredItems =
    selectedTopic === 'all'
      ? normalizedItems
      : normalizedItems.filter((item) => item.topic === selectedTopic);

  const years = Array.from(new Set(filteredItems.map((item) => item.year))).sort(
    (a, b) => Number(b) - Number(a),
  );

  const filterButtonClass = (active: boolean) =>
    `px-3 py-1 rounded-sm border font-mono text-mono-sm whitespace-nowrap shrink-0 cursor-pointer transition-transform transition-colors duration-state-change hover:-translate-y-0.5 ${
      active
        ? 'border-light-primary bg-light-primary text-light-on-primary dark:border-dark-primary dark:bg-dark-primary dark:text-dark-on-primary'
        : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface-variant hover:border-light-primary hover:text-light-primary dark:hover:border-dark-primary dark:hover:text-dark-primary'
    }`;

  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}
    >
      <PageMetadata title={title} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
      <BlogListPageStructuredData {...props} />

      <Layout title={title} description={blogDescription}>
        <SeoHelmet
          title={title}
          description={blogDescription}
          type="website"
          structuredData={{
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: title,
            description: blogDescription,
            author: {
              '@type': 'Person',
              name: 'Elena Chen',
            },
          }}
        />
        <div className="max-w-5xl mx-auto px-page-margin py-section flex flex-col gap-section w-full">
          {/* Page Header & Filter Bar */}
          <section aria-labelledby="writing-page-heading" className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                ENGINEERING NOTES &amp; ESSAYS
              </span>
              <h1
                id="writing-page-heading"
                className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance m-0"
              >
                Writing
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
                Long-form notes on consensus protocols, storage engines, tail-latency mitigation, and lessons from operating large-scale distributed systems.
              </p>
            </div>

            {/* Topic Filters */}
            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div
                className="flex flex-wrap items-center gap-gutter-xs"
                role="group"
                aria-label="Filter essays by topic"
              >
                {(
                  [
                    { key: 'all', label: `All (${normalizedItems.length})` },
                    { key: 'consensus', label: 'Consensus' },
                    { key: 'latency', label: 'Latency' },
                    { key: 'storage', label: 'Storage' },
                    { key: 'architecture', label: 'Architecture' },
                  ] as const
                ).map((filter) => (
                  <button
                    key={filter.key}
                    type="button"
                    aria-pressed={selectedTopic === filter.key}
                    onClick={() => setSelectedTopic(filter.key)}
                    className={filterButtonClass(selectedTopic === filter.key)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <a
                href={rssPath}
                onClick={(e) => {
                  e.preventDefault();
                  const rssUrl = `${window.location.origin}${rssPath}`;
                  navigator.clipboard?.writeText(rssUrl).catch(() => {});
                  emitToast(`RSS feed URL copied to clipboard (${rssPath})`);
                }}
                className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  rss_feed
                </span>
                <span>Subscribe via RSS</span>
              </a>
            </div>
          </section>

          {/* Featured Essay */}
          {featuredEssay && (
            <section aria-label="Featured essay">
              <Link
                to={featuredEssay.permalink}
                className="group flex flex-col gap-gutter-md p-gutter-lg md:p-gutter-xl rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary no-underline hover:no-underline"
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                    FEATURED ESSAY · {featuredEssay.monthYear}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {featuredEssay.readTime} · {featuredEssay.topicLabel}
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change m-0">
                  {featuredEssay.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty m-0">
                  {featuredEssay.featuredSummary}
                </p>
              </Link>
            </section>
          )}

          {/* Chronological Archive */}
          <section aria-label="Essay archive" className="flex flex-col gap-gutter-xl">
            {years.map((year) => {
              const yearEssays = filteredItems.filter((e) => e.year === year);
              return (
                <div key={year} className="flex flex-col gap-gutter-md">
                  <h2 className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums m-0">
                    {year}
                  </h2>
                  <ul className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-y border-light-outline-variant dark:border-dark-outline-variant list-none m-0 p-0">
                    {yearEssays.map((essay) => (
                      <li key={essay.permalink}>
                        <Link
                          to={essay.permalink}
                          className="group py-gutter-md grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-start no-underline hover:no-underline"
                        >
                          <span className="md:col-span-2 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                            {essay.monthDay}
                          </span>
                          <div className="md:col-span-8 flex flex-col gap-gutter-xs">
                            <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary text-balance transition-colors duration-state-change">
                              {essay.title}
                            </span>
                            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {essay.description}
                            </span>
                          </div>
                          <span className="md:col-span-2 md:text-right font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                            {essay.readTime}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </section>
        </div>
      </Layout>
    </HtmlClassNameProvider>
  );
}
