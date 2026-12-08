import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Link from '@docusaurus/Link';
import { useHistory } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

export type SlideVariant = 'dark' | 'blue' | 'green' | 'yellow' | 'red';

export interface SlideContextValue {
  slideIndex: number;
  totalSlides: number;
  isActive: boolean;
  deckTitle: string;
  deckMeta: string;
}

const SlideContext = createContext<SlideContextValue>({
  slideIndex: 0,
  totalSlides: 1,
  isActive: true,
  deckTitle: '',
  deckMeta: '',
});

export function useSlideContext() {
  return useContext(SlideContext);
}

interface SlideMeta {
  index: number;
  label: string;
  kicker?: string;
  notes?: string;
  variant: SlideVariant;
}

export interface SlideDeckProps {
  title: string;
  venue: string;
  year: string;
  backTo?: string;
  children: React.ReactNode;
}

const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;

function parseHashIndex(hash: string, total: number): number | null {
  const cleaned = hash.replace(/^#/, '').trim();
  if (!cleaned) return null;
  const num = Number.parseInt(cleaned, 10);
  if (Number.isNaN(num)) return null;
  return Math.max(0, Math.min(total - 1, num - 1));
}

function getPreviewSwatch(variant: SlideVariant): string {
  switch (variant) {
    case 'blue':
      return 'bg-[#1A73E8] text-white border-[#8AB4F8]/40';
    case 'green':
      return 'bg-[#188038] text-white border-[#81C995]/40';
    case 'yellow':
      return 'bg-[#F9AB00] text-[#12151B] border-[#FDD663]/50';
    case 'red':
      return 'bg-[#D93025] text-white border-[#F28B82]/40';
    default:
      return 'bg-[#17191D] text-[#F1F3F4] border-white/12';
  }
}

export function SlideDeck({
  title,
  venue,
  year,
  backTo = '/#talks',
  children,
}: SlideDeckProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const history = useHistory();
  const resolvedBackTo = useBaseUrl(backTo);

  const slideElements = useMemo(
    () =>
      React.Children.toArray(children).filter((child): child is React.ReactElement<Record<string, unknown>> =>
        React.isValidElement(child),
      ),
    [children],
  );

  const totalSlides = slideElements.length;

  const slidesMeta = useMemo<SlideMeta[]>(
    () =>
      slideElements.map((el, index) => ({
        index,
        label:
          typeof el.props.label === 'string' && el.props.label.trim().length > 0
            ? el.props.label
            : `Slide ${index + 1}`,
        kicker: typeof el.props.kicker === 'string' ? el.props.kicker : undefined,
        notes: typeof el.props.notes === 'string' ? el.props.notes : undefined,
        variant: (el.props.variant as SlideVariant | undefined) ?? 'dark',
      })),
    [slideElements],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [scale, setScale] = useState(0.62);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hudVisible, setHudVisible] = useState(true);
  const [hudHovered, setHudHovered] = useState(false);

  const deckMeta = `${venue} · ${year}`;

  const pingHud = useCallback(() => {
    setHudVisible(true);
    if (typeof window === 'undefined') return;
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = window.setTimeout(() => {
      setHudVisible(false);
    }, 3200);
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number, push = false) => {
      if (totalSlides === 0) return;
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
      setActiveIndex(clamped);
      pingHud();
      if (typeof window !== 'undefined') {
        const nextHash = `#${clamped + 1}`;
        if (window.location.hash !== nextHash) {
          if (push) {
            window.history.pushState(null, '', nextHash);
          } else {
            window.history.replaceState(null, '', nextHash);
          }
        }
      }
    },
    [totalSlides, pingHud],
  );

  const goNext = useCallback(() => {
    goToSlide(activeIndex + 1, false);
  }, [activeIndex, goToSlide]);

  const goPrev = useCallback(() => {
    goToSlide(activeIndex - 1, false);
  }, [activeIndex, goToSlide]);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      rootRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Sync initial slide index from URL hash and listen for browser back/forward
  useEffect(() => {
    if (typeof window === 'undefined' || totalSlides === 0) return;
    const parsed = parseHashIndex(window.location.hash, totalSlides);
    if (parsed !== null) {
      setActiveIndex(parsed);
    } else {
      window.history.replaceState(null, '', '#1');
    }

    const onHashChange = () => {
      const idx = parseHashIndex(window.location.hash, totalSlides);
      if (idx !== null) {
        setActiveIndex(idx);
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [totalSlides]);

  // Responsive 1920x1080 fit scaling
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateScale = () => {
      const vw = rootRef.current?.clientWidth ?? window.innerWidth;
      const vh = rootRef.current?.clientHeight ?? window.innerHeight;
      const next = Math.min(vw / DESIGN_WIDTH, vh / DESIGN_HEIGHT);
      setScale(next > 0 ? next : 0.5);
    };

    updateScale();
    window.addEventListener('resize', updateScale);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && rootRef.current) {
      ro = new ResizeObserver(updateScale);
      ro.observe(rootRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateScale);
      ro?.disconnect();
    };
  }, []);

  // Fullscreen change listener
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Start HUD idle timer on mount
  useEffect(() => {
    pingHud();
    return () => {
      if (typeof window !== 'undefined' && idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
    };
  }, [pingHud]);

  // Keyboard navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      if (e.key === 'Escape') {
        if (overviewOpen) {
          e.preventDefault();
          setOverviewOpen(false);
          return;
        }
        if (notesOpen) {
          e.preventDefault();
          setNotesOpen(false);
          return;
        }
        if (document.fullscreenElement) {
          return;
        }
        e.preventDefault();
        history.push(resolvedBackTo);
        return;
      }

      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setOverviewOpen((prev) => !prev);
        pingHud();
        return;
      }

      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setNotesOpen((prev) => !prev);
        pingHud();
        return;
      }

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (overviewOpen) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          goNext();
          break;
        case ' ':
          if (target && (target.tagName === 'BUTTON' || target.tagName === 'A')) return;
          e.preventDefault();
          goNext();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goPrev();
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0, true);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(totalSlides - 1, true);
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          goToSlide(0, true);
          break;
        default:
          if (/^[1-9]$/.test(e.key)) {
            const targetIdx = Number.parseInt(e.key, 10) - 1;
            if (targetIdx < totalSlides) {
              e.preventDefault();
              goToSlide(targetIdx, true);
            }
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    overviewOpen,
    notesOpen,
    goNext,
    goPrev,
    goToSlide,
    totalSlides,
    toggleFullscreen,
    pingHud,
    history,
    resolvedBackTo,
  ]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1 || overviewOpen) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const currentMeta = slidesMeta[activeIndex];
  const progressPct = totalSlides > 1 ? ((activeIndex + 1) / totalSlides) * 100 : 100;
  const showHud = hudVisible || hudHovered || overviewOpen || notesOpen;

  return (
    <div
      ref={rootRef}
      className="deck-root"
      role="region"
      aria-label={`${title} presentation deck`}
      onMouseMove={pingHud}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Scaled 1920x1080 logical stage */}
      <div
        className="deck-stage-frame"
        style={{ transform: `scale(${scale})` }}
      >
        {slideElements.map((slideEl, idx) => (
          <SlideContext.Provider
            key={slidesMeta[idx]?.label ? `${idx}-${slidesMeta[idx].label}` : idx}
            value={{
              slideIndex: idx,
              totalSlides,
              isActive: idx === activeIndex,
              deckTitle: title,
              deckMeta,
            }}
          >
            {slideEl}
          </SlideContext.Provider>
        ))}
      </div>

      {/* Subtle screen-edge click zones for effortless forward/back */}
      {!overviewOpen && activeIndex > 0 && (
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="deck-no-print fixed left-0 top-0 bottom-16 w-12 md:w-16 z-10 bg-transparent border-0 cursor-pointer group flex items-center justify-start pl-2 focus-visible:outline-none"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/55 border border-white/15 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-150 backdrop-blur-md">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chevron_left
            </span>
          </span>
        </button>
      )}
      {!overviewOpen && activeIndex < totalSlides - 1 && (
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="deck-no-print fixed right-0 top-0 bottom-16 w-12 md:w-16 z-10 bg-transparent border-0 cursor-pointer group flex items-center justify-end pr-2 focus-visible:outline-none"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/55 border border-white/15 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-150 backdrop-blur-md">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chevron_right
            </span>
          </span>
        </button>
      )}

      {/* Collapsible Speaker Notes Drawer (N) */}
      {notesOpen && !overviewOpen && (
        <aside
          aria-label="Speaker notes"
          className="deck-no-print fixed bottom-20 right-4 md:right-6 z-30 w-[min(420px,calc(100vw-2rem))] rounded-2xl bg-[#12151B]/95 border border-white/15 backdrop-blur-xl shadow-2xl p-5 flex flex-col gap-3 text-[#F1F3F4]"
        >
          <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-mono text-[11px] text-[#8AB4F8] tabular-nums">
                Speaker notes · Slide {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
              <span className="font-title text-[15px] font-semibold text-white truncate">
                {currentMeta?.label}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setNotesOpen(false)}
              aria-label="Close speaker notes"
              className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white/8 hover:bg-white/16 text-white/80 border-0 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <p className="font-body text-[14px] leading-relaxed text-[#BDC1C6] m-0">
            {currentMeta?.notes ?? 'No presenter notes for this slide.'}
          </p>
        </aside>
      )}

      {/* Slide Overview Grid Modal (G) */}
      {overviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Slide overview"
          className="deck-no-print fixed inset-0 z-40 bg-[#05070A]/92 backdrop-blur-xl overflow-y-auto p-6 md:p-10"
          onClick={() => setOverviewOpen(false)}
        >
          <div
            className="max-w-5xl mx-auto flex flex-col gap-6 pb-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] text-[#8AB4F8]">
                  {deckMeta} · {totalSlides} slides
                </span>
                <h2 className="font-display font-expressive-soft text-[24px] md:text-[30px] font-semibold text-white m-0">
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOverviewOpen(false)}
                aria-label="Close slide overview"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/16 text-white font-label text-[13px] border border-white/15 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                  close
                </span>
                <span>Close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {slidesMeta.map((meta) => {
                const isCurrent = meta.index === activeIndex;
                return (
                  <button
                    key={meta.index}
                    type="button"
                    onClick={() => {
                      goToSlide(meta.index, true);
                      setOverviewOpen(false);
                    }}
                    className={`group text-left aspect-video rounded-2xl border p-5 flex flex-col justify-between cursor-pointer transition-all duration-150 hover:-translate-y-1 ${getPreviewSwatch(meta.variant)} ${
                      isCurrent ? 'ring-2 ring-[#8AB4F8] ring-offset-2 ring-offset-[#05070A]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="font-mono text-[12px] opacity-80 tabular-nums">
                        {String(meta.index + 1).padStart(2, '0')}
                      </span>
                      {isCurrent && (
                        <span className="font-mono text-[11px] opacity-90">Current</span>
                      )}
                    </div>
                    <div className="flex flex-col gap-1">
                      {meta.kicker && (
                        <span className="font-mono text-[11px] opacity-75 truncate">
                          {meta.kicker}
                        </span>
                      )}
                      <span className="font-display font-expressive-soft text-[17px] leading-snug font-semibold line-clamp-2">
                        {meta.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Auto-fading Bottom Presentation HUD */}
      <div
        onMouseEnter={() => setHudHovered(true)}
        onMouseLeave={() => setHudHovered(false)}
        className={`deck-no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 rounded-2xl bg-[#111419]/88 border border-white/14 backdrop-blur-xl shadow-2xl text-[#F1F3F4] transition-opacity duration-200 max-w-[calc(100vw-1.5rem)] overflow-x-auto ${
          showHud ? 'opacity-100' : 'opacity-15 focus-within:opacity-100'
        }`}
      >
        <Link
          to={backTo}
          title="Back to portfolio (Esc)"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[13px] font-medium text-[#BDC1C6] hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 no-underline hover:no-underline"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_back
          </span>
          <span className="hidden sm:inline">Talks</span>
        </Link>

        <span className="w-px h-5 bg-white/12 mx-0.5 shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={goPrev}
          disabled={activeIndex === 0}
          aria-label="Previous slide"
          title="Previous slide (←)"
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-white/90 hover:bg-white/12 disabled:opacity-30 disabled:pointer-events-none bg-transparent border-0 cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            chevron_left
          </span>
        </button>

        <button
          type="button"
          onClick={() => setOverviewOpen((prev) => !prev)}
          title="Open slide overview (G)"
          className="px-2.5 py-1 rounded-lg font-mono text-[12px] text-white/95 hover:bg-white/12 tabular-nums whitespace-nowrap shrink-0 bg-transparent border-0 cursor-pointer"
        >
          {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={activeIndex >= totalSlides - 1}
          aria-label="Next slide"
          title="Next slide (→ or Space)"
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-white/90 hover:bg-white/12 disabled:opacity-30 disabled:pointer-events-none bg-transparent border-0 cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            chevron_right
          </span>
        </button>

        <span className="w-px h-5 bg-white/12 mx-0.5 shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setOverviewOpen((prev) => !prev)}
          aria-pressed={overviewOpen}
          title="Slide grid (G)"
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap shrink-0 border-0 cursor-pointer transition-colors ${
            overviewOpen
              ? 'bg-[#8AB4F8] text-[#06152B]'
              : 'bg-transparent text-[#BDC1C6] hover:text-white hover:bg-white/10'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            grid_view
          </span>
          <span className="hidden md:inline">Grid</span>
        </button>

        <button
          type="button"
          onClick={() => setNotesOpen((prev) => !prev)}
          aria-pressed={notesOpen}
          title="Speaker notes (N)"
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap shrink-0 border-0 cursor-pointer transition-colors ${
            notesOpen
              ? 'bg-[#8AB4F8] text-[#06152B]'
              : 'bg-transparent text-[#BDC1C6] hover:text-white hover:bg-white/10'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            speaker_notes
          </span>
          <span className="hidden md:inline">Notes</span>
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          title="Toggle fullscreen (F)"
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-transparent text-[#BDC1C6] hover:text-white hover:bg-white/10 border-0 cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          title="Print or save as 16:9 PDF"
          aria-label="Print or save as PDF"
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-transparent text-[#BDC1C6] hover:text-white hover:bg-white/10 border-0 cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            print
          </span>
        </button>
      </div>

      {/* Slim viewport bottom progress track */}
      <div
        className="deck-no-print fixed bottom-0 left-0 right-0 h-[3px] bg-white/10 z-30 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#8AB4F8] transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  );
}
