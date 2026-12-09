import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { ToastBanner, emitToast } from '@site/src/components/ToastBanner';

export default function Footer() {
  const rssHref = useBaseUrl('/writing/rss.xml');
  return (
    <>
      <footer
        id="contact"
        className="relative z-10 scroll-mt-24 border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low/65 dark:bg-dark-surface-container-low/80 backdrop-blur-md"
      >
        <div className="max-w-[1120px] mx-auto px-page-margin py-20 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
            <div className="flex flex-col gap-4 max-w-2xl">
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                Contact
              </span>
              <h2 className="font-display font-expressive text-[38px] leading-[1.05] md:text-[52px] tracking-[-0.03em] font-bold text-light-on-surface dark:text-dark-on-surface text-balance m-0">
                Get in touch
              </h2>
              <p className="font-body text-[18px] leading-[29px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty m-0">
                Open to Principal-level engineering leadership, architecture reviews, and conference speaking.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="mailto:elena@echen.dev"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-mono text-[14px] font-medium whitespace-nowrap shrink-0 no-underline hover:no-underline transition-transform transition-opacity duration-state-change ease-state-change hover:-translate-y-0.5 hover:opacity-92"
                >
                  <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                    mail
                  </span>
                  <span>elena@echen.dev</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText('elena@echen.dev').catch(() => {});
                    emitToast('Email copied — elena@echen.dev');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl glass-bento font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary hover:text-light-primary dark:hover:border-dark-primary dark:hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    content_copy
                  </span>
                  <span>Copy address</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 shrink-0">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change no-underline"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change no-underline"
              >
                LinkedIn
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change no-underline"
              >
                X / Twitter
              </a>
              <a
                href={rssHref}
                className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change no-underline"
              >
                RSS
              </a>
              <Link
                to="/writing"
                className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change no-underline"
              >
                Archive
              </Link>
            </div>
          </div>

          <div className="pt-6 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Elena Chen · Principal Distributed Systems Engineer</span>
            <span className="font-mono text-mono-sm">San Francisco, CA</span>
          </div>
        </div>
      </footer>
      <ToastBanner />
    </>
  );
}
