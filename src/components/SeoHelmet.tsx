import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { useLocation } from '@docusaurus/router';

export interface SeoHelmetProps {
  title: string;
  description: string;
  type?: 'website' | 'article' | 'profile';
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
  tags?: string[];
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
  omitTitleAndDescription?: boolean;
}

export function SeoHelmet({
  title,
  description,
  type = 'website',
  image = '/img/portrait_principal_engineer.jpg',
  imageAlt = 'Elena Chen — Principal Distributed Systems Engineer',
  publishedTime,
  tags,
  structuredData,
  omitTitleAndDescription = false,
}: SeoHelmetProps) {
  const { siteConfig } = useDocusaurusContext();
  const isBrowser = useIsBrowser();
  const { pathname } = useLocation();
  const resolvedImagePath = useBaseUrl(image);

  const normalizedOrigin = isBrowser
    ? window.location.origin
    : siteConfig.url.replace(/\/$/, '');

  const normalizedPath =
    pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const canonicalUrl = `${normalizedOrigin}${normalizedPath}`;
  const absoluteImageUrl = resolvedImagePath.startsWith('http')
    ? resolvedImagePath
    : `${normalizedOrigin}${resolvedImagePath}`;

  const siteName = 'Elena Chen';

  return (
    <Head>
      {!omitTitleAndDescription && <title>{title}</title>}
      {!omitTitleAndDescription && (
        <meta name="description" content={description} />
      )}
      <link rel="canonical" href={canonicalUrl} />

      {/* OpenGraph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:url" content={canonicalUrl} />
      {!omitTitleAndDescription && (
        <meta property="og:title" content={title} />
      )}
      {!omitTitleAndDescription && (
        <meta property="og:description" content={description} />
      )}
      <meta property="og:image" content={absoluteImageUrl} />
      <meta property="og:image:alt" content={imageAlt} />
      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && (
        <meta property="article:author" content="Elena Chen" />
      )}
      {type === 'article' &&
        tags?.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}

      {/* Twitter / X Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      {!omitTitleAndDescription && (
        <meta name="twitter:title" content={title} />
      )}
      {!omitTitleAndDescription && (
        <meta name="twitter:description" content={description} />
      )}
      <meta name="twitter:image" content={absoluteImageUrl} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {/* Schema.org Structured Data (JSON-LD) */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Head>
  );
}
