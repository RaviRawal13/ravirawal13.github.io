import { useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { useLocation } from '@docusaurus/router';
import { useColorMode } from '@docusaurus/theme-common';

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const isBrowser = useIsBrowser();
  const { colorMode, setColorMode } = useColorMode();
  const isDark = isBrowser ? colorMode === 'dark' : true;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const homePath = useBaseUrl('/');
  const workPath = useBaseUrl('/work');
  const experiencePath = useBaseUrl('/experience');
  const writingPath = useBaseUrl('/writing');
  const talksPath = useBaseUrl('/talks');

  const normalizedPathname = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const normalizedHome = homePath.endsWith('/') ? homePath : `${homePath}/`;
  const isHome = normalizedPathname === normalizedHome;

  const isWork = pathname.startsWith(workPath) || (isHome && hash === '#work');
  const isExperience = pathname.startsWith(experiencePath);
  const isWriting = pathname.startsWith(writingPath);
  const isTalks = pathname.startsWith(talksPath) || (isHome && hash === '#talks');

  const scrollToSectionIfHome = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (isHome) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinkClass = (isCurrent: boolean) =>
    `relative py-1 font-label text-label-lg whitespace-nowrap shrink-0 no-underline hover:no-underline transition-colors duration-state-change after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-px after:transition-opacity after:duration-state-change ${
      isCurrent
        ? 'text-light-on-surface dark:text-dark-on-surface after:bg-light-primary dark:after:bg-dark-primary after:opacity-100'
        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface after:bg-light-primary dark:after:bg-dark-primary after:opacity-0 hover:after:opacity-60'
    }`;

  return (
    <header className="sticky top-0 z-30 glass-nav border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-surface-enter ease-surface-enter">
      <div className="max-w-[1120px] mx-auto px-page-margin h-16 flex items-center justify-between gap-8">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="font-display font-expressive-soft text-[17px] font-semibold tracking-[-0.02em] text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap shrink-0 no-underline hover:no-underline"
        >
          Ravi Rawal
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-7 list-none m-0 p-0">
            <li>
              <Link
                to="/#work"
                onClick={() => scrollToSectionIfHome('work')}
                aria-current={isWork ? 'page' : undefined}
                className={navLinkClass(isWork)}
              >
                Work
              </Link>
            </li>
            <li>
              <Link
                to="/experience"
                aria-current={isExperience ? 'page' : undefined}
                className={navLinkClass(isExperience)}
              >
                Experience
              </Link>
            </li>
            <li>
              <Link
                to="/writing"
                aria-current={isWriting ? 'page' : undefined}
                className={navLinkClass(isWriting)}
              >
                Writing
              </Link>
            </li>
            <li>
              <Link
                to="/#talks"
                onClick={() => scrollToSectionIfHome('talks')}
                aria-current={isTalks ? 'page' : undefined}
                className={navLinkClass(isTalks)}
              >
                Talks
              </Link>
            </li>
            <li>
              <Link
                to="/#oss"
                onClick={() => scrollToSectionIfHome('oss')}
                className={navLinkClass(isHome && hash === '#oss')}
              >
                Open Source
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/80 text-light-on-surface-variant dark:bg-dark-surface-container-low/80 dark:text-dark-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:text-light-on-surface dark:hover:border-dark-primary dark:hover:text-dark-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setColorMode(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/80 text-light-on-surface-variant dark:bg-dark-surface-container-low/80 dark:text-dark-on-surface-variant transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-light-primary hover:text-light-on-surface dark:hover:border-dark-primary dark:hover:text-dark-on-surface active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary cursor-pointer"
          >
            {isBrowser ? (
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            ) : (
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                light_mode
              </span>
            )}
          </button>

          <Link
            to="/#contact"
            onClick={() => scrollToSectionIfHome('contact')}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-light-on-surface text-light-surface dark:bg-dark-on-surface dark:text-dark-surface font-label text-label-lg whitespace-nowrap shrink-0 no-underline hover:no-underline transition-transform transition-opacity duration-state-change ease-state-change hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            Contact
          </Link>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant dark:border-dark-outline-variant glass-nav px-page-margin py-gutter-md"
        >
          <ul className="flex flex-col gap-1 list-none m-0 p-0">
            <li>
              <Link
                to="/#work"
                onClick={() => scrollToSectionIfHome('work')}
                className="block py-2.5 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary no-underline"
              >
                Work
              </Link>
            </li>
            <li>
              <Link
                to="/experience"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary no-underline"
              >
                Experience
              </Link>
            </li>
            <li>
              <Link
                to="/writing"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary no-underline"
              >
                Writing
              </Link>
            </li>
            <li>
              <Link
                to="/#talks"
                onClick={() => scrollToSectionIfHome('talks')}
                className="block py-2.5 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary no-underline"
              >
                Talks
              </Link>
            </li>
            <li>
              <Link
                to="/#oss"
                onClick={() => scrollToSectionIfHome('oss')}
                className="block py-2.5 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary no-underline"
              >
                Open Source
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
