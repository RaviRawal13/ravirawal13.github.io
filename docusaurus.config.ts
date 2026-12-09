import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const siteUrl = process.env.SITE_URL || 'https://ravirawal13.github.io';
const rawBaseUrl = process.env.BASE_URL || '/';
const baseUrl = rawBaseUrl.endsWith('/') ? rawBaseUrl : `${rawBaseUrl}/`;
const [githubOwner, githubRepo] = (process.env.GITHUB_REPOSITORY || '').split('/');

const config: Config = {
  title: 'Ravi Rawal — Principal Engineer',
  tagline: 'Principal Engineer | AI-Assisted Engineering | Platform Architecture | Developer Productivity | Engineering Excellence | Mobile Platform Engineering | Android • iOS • Kotlin Multiplatform',
  url: siteUrl,
  baseUrl,
  organizationName: githubOwner || 'RaviRawal13',
  projectName: githubRepo || 'ravirawal13.github.io',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wdth,wght,ROND@6..144,25..151,1..1000,0..100&family=Google+Sans+Code:wght@300..800&display=swap',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block',
      },
    },
  ],

  plugins: ['./src/plugins/tailwind-plugin.ts'],

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: {
          routeBasePath: 'writing',
          path: 'blog',
          blogTitle: 'Writing',
          blogDescription:
            'Principal Engineer sharing insights on engineering leadership, mobile architecture, developer productivity, automation and building high-performing teams.',
          postsPerPage: 'ALL',
          showReadingTime: true,
          onUntruncatedBlogPosts: 'ignore',
          feedOptions: {
            type: ['rss', 'atom'],
            title: 'Ravi Rawal — Engineering Notes & Essays',
            description:
              'Principal Engineer sharing insights on engineering leadership, mobile architecture, developer productivity, automation and building high-performing teams.',
            xslt: true,
          },
        },
        pages: {
          path: 'src/pages',
          routeBasePath: '/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Ravi Rawal',
      items: [
        { to: '/#work', label: 'Work', position: 'left' },
        { to: '/experience', label: 'Experience', position: 'left' },
        { to: '/writing', label: 'Writing', position: 'left' },
        { to: '/#talks', label: 'Talks', position: 'left' },
        { to: '/#oss', label: 'Open Source', position: 'left' },
      ],
    },
    footer: {
      copyright: 'Ravi Rawal — Principal Engineer',
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
