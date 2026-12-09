import clsx from 'clsx';
import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import type { Props } from '@theme/MDXPage';

export default function MDXPage(props: Props) {
  const { content: MDXPageContent } = props;
  const { metadata, assets } = MDXPageContent;
  const { title, description, frontMatter } = metadata;
  const { keywords, wrapperClassName } = frontMatter;
  const image = (assets.image as string | undefined) ?? (frontMatter.image as string | undefined);
  const hideChrome = Boolean((frontMatter as Record<string, unknown>).hide_chrome);

  if (hideChrome) {
    return (
      <HtmlClassNameProvider
        className={clsx(
          'deck-page-mode',
          wrapperClassName ?? ThemeClassNames.wrapper.mdxPages,
          ThemeClassNames.page.mdxPage,
        )}
      >
        <PageMetadata title={title} description={description} keywords={keywords} image={image} />
        <MDXContent>
          <MDXPageContent />
        </MDXContent>
      </HtmlClassNameProvider>
    );
  }

  return (
    <HtmlClassNameProvider
      className={clsx(
        wrapperClassName ?? ThemeClassNames.wrapper.mdxPages,
        ThemeClassNames.page.mdxPage,
      )}
    >
      <Layout title={title} description={description}>
        {(keywords || image) && <PageMetadata keywords={keywords} image={image} />}
        <div className="portfolio-ambient" aria-hidden="true">
          <div className="portfolio-ambient-a" />
          <div className="portfolio-ambient-b" />
        </div>
        <MDXContent>
          <MDXPageContent />
        </MDXContent>
      </Layout>
    </HtmlClassNameProvider>
  );
}
