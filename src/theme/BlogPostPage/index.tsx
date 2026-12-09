import { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { HtmlClassNameProvider, ThemeClassNames } from '@docusaurus/theme-common';
import {
  BlogPostProvider,
  useBlogPost,
} from '@docusaurus/plugin-content-blog/client';
import Layout from '@theme/Layout';
import BlogPostPageMetadata from '@theme/BlogPostPage/Metadata';
import BlogPostPageStructuredData from '@theme/BlogPostPage/StructuredData';
import MDXContent from '@theme/MDXContent';
import type { Props } from '@theme/BlogPostPage';
import { ESSAYS } from '@site/src/data/portfolioData';
import { SeoHelmet } from '@site/src/components/SeoHelmet';
import { emitToast } from '@site/src/components/ToastBanner';

function formatFullDate(dateString: string): string {
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed
    .toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
      timeZone: 'UTC',
    })
    .toUpperCase();
}

function BlogPostPageContent({ children }: { children: React.ReactNode }) {
  const { metadata, toc } = useBlogPost();
  const fm = metadata.frontMatter as Record<string, unknown>;
  const topicLabel = ((fm.topic_label as string) || 'Engineering').toUpperCase();
  const featuredSummary = (fm.featured_summary as string) || metadata.description;
  const readTime = metadata.readingTime
    ? `${Math.max(1, Math.round(metadata.readingTime))} MIN READ`
    : '10 MIN READ';
  const fullDate = formatFullDate(metadata.date);
  const tagLabels = metadata.tags.map((t) => t.label);

  const [copied, setCopied] = useState(false);
  const [activeTocId, setActiveTocId] = useState<string>(toc[0]?.id ?? '');

  const currentEssayMeta = ESSAYS.find(
    (e) => metadata.permalink === e.permalink || metadata.permalink.endsWith(e.permalink),
  );
  const relatedEssays = (currentEssayMeta?.relatedPermalinks ?? [])
    .map((perm) => ESSAYS.find((e) => e.permalink === perm))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const fallbackRelated =
    relatedEssays.length > 0
      ? relatedEssays
      : ESSAYS.filter((e) => !metadata.permalink.endsWith(e.permalink)).slice(0, 2);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    emitToast('Essay link copied to clipboard');
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Layout title={`${metadata.title} — Elena Chen`} description={metadata.description}>
      <SeoHelmet
        title={`${metadata.title} — Elena Chen`}
        description={metadata.description}
        type="article"
        publishedTime={metadata.date}
        tags={tagLabels}
        omitTitleAndDescription
      />
      <article className="max-w-5xl mx-auto px-page-margin py-section flex flex-col gap-section w-full">
        {/* Back Link & Article Header */}
        <header
          aria-labelledby="essay-heading"
          className="flex flex-col gap-gutter-lg border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-xl"
        >
          <div>
            <Link
              to="/writing"
              className="group inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline no-underline"
            >
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-state-change group-hover:-translate-x-0.5"
                aria-hidden="true"
              >
                arrow_back
              </span>
              <span>Back to Writing</span>
            </Link>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                {topicLabel} · {fullDate} · {readTime}
              </span>
            </div>
            <h1
              id="essay-heading"
              className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance m-0"
            >
              {metadata.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
              {featuredSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-xs">
              {tagLabels.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container-low dark:text-dark-on-surface font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary hover:text-light-primary dark:hover:border-dark-primary dark:hover:text-dark-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {copied ? 'check' : 'link'}
              </span>
              <span>{copied ? 'Link copied' : 'Copy essay link'}</span>
            </button>
          </div>
        </header>

        {/* Essay Body + Sticky TOC */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Table of Contents Rail */}
          <aside
            aria-label="Essay sections"
            className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
          >
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              ON THIS PAGE
            </span>
            <nav aria-label="Table of contents">
              <ol className="flex flex-col gap-gutter-sm list-none m-0 p-0">
                {toc
                  .filter((item) => item.level === 2)
                  .map((item) => {
                    const isActive = (activeTocId || toc[0]?.id) === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveTocId(item.id);
                            document
                              .getElementById(item.id)
                              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className={`font-body text-body-sm transition-colors duration-state-change no-underline hover:underline ${
                            isActive
                              ? 'text-light-primary dark:text-dark-primary font-medium'
                              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                          }`}
                        >
                          {item.value}
                        </a>
                      </li>
                    );
                  })}
              </ol>
            </nav>
          </aside>

          {/* Main Prose Column */}
          <div className="lg:col-span-8 essay-prose">
            <MDXContent>{children}</MDXContent>
          </div>
        </div>

        {/* Related Essays */}
        <section
          aria-labelledby="related-essays-heading"
          className="flex flex-col gap-gutter-lg pt-gutter-xl border-t border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              CONTINUE READING
            </span>
            <h2
              id="related-essays-heading"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface m-0"
            >
              Related Essays
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {fallbackRelated.map((rel) => (
              <Link
                key={rel.permalink}
                to={rel.permalink}
                className="group h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant transition-transform transition-colors duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary no-underline hover:no-underline"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                    {rel.topicLabel.toUpperCase()} · {rel.monthYear} · {rel.readTime.toUpperCase()}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change m-0">
                    {rel.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
                    {rel.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary">
                  <span>Read essay</span>
                  <span
                    className="material-symbols-outlined text-[16px] transition-transform duration-state-change group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </Layout>
  );
}

export default function BlogPostPage(props: Props) {
  const BlogPostContent = props.content;
  return (
    <BlogPostProvider content={props.content} isBlogPostPage>
      <HtmlClassNameProvider
        className={clsx(
          ThemeClassNames.wrapper.blogPages,
          ThemeClassNames.page.blogPostPage,
        )}
      >
        <BlogPostPageMetadata />
        <BlogPostPageStructuredData />
        <BlogPostPageContent>
          <BlogPostContent />
        </BlogPostPageContent>
      </HtmlClassNameProvider>
    </BlogPostProvider>
  );
}
