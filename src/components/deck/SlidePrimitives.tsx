import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSlideContext, type SlideVariant } from './SlideDeck';

export type SemanticTone = 'blue' | 'green' | 'yellow' | 'red';

export interface SlideProps {
  label: string;
  kicker?: string;
  notes?: string;
  variant?: SlideVariant;
  hideFooter?: boolean;
  centered?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<SlideVariant, string> = {
  dark: '',
  blue: 'deck-slide-field-blue',
  green: 'deck-slide-field-green',
  yellow: 'deck-slide-field-yellow',
  red: 'deck-slide-field-red',
};

export function Slide({
  label,
  kicker,
  variant = 'dark',
  hideFooter = false,
  centered = false,
  children,
}: SlideProps) {
  const { isActive, slideIndex, totalSlides, deckTitle, deckMeta } = useSlideContext();

  const isLightField = variant === 'yellow';
  const isColorField = variant !== 'dark';

  return (
    <section
      data-label={label}
      data-deck-active={isActive ? 'true' : 'false'}
      aria-hidden={!isActive}
      className={`deck-slide ${VARIANT_CLASSES[variant]}`}
    >
      <div className={`deck-slide-pad ${centered ? 'justify-center' : ''}`}>
        {kicker && (
          <p
            className="deck-kicker"
            style={
              isColorField
                ? { color: isLightField ? 'rgba(18,21,27,0.75)' : 'rgba(255,255,255,0.82)' }
                : undefined
            }
          >
            <span>{kicker}</span>
          </p>
        )}
        {children}
      </div>

      {!hideFooter && (
        <footer
          className={`deck-foot ${
            isColorField ? (isLightField ? 'deck-foot-dark' : 'deck-foot-light') : ''
          }`}
        >
          <div className="flex items-center gap-[16px]">
            <span className="deck-g4-dots" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>{deckTitle}</span>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <span className="opacity-75">{deckMeta}</span>
          </div>
          <span style={{ fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--deck-mono)' }}>
            {String(slideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </footer>
      )}
    </section>
  );
}

export interface SectionBreakSlideProps {
  label: string;
  chapterNumber: string;
  title: string;
  subtitle: string;
  variant: Exclude<SlideVariant, 'dark'>;
  notes?: string;
}

export function SectionBreakSlide({
  label,
  chapterNumber,
  title,
  subtitle,
  variant,
  notes,
}: SectionBreakSlideProps) {
  const isLightInk = variant !== 'yellow';
  const ringStroke = isLightInk ? 'rgba(255,255,255,0.14)' : 'rgba(18,21,27,0.12)';

  return (
    <Slide label={label} variant={variant} notes={notes} centered>
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none"
        style={{
          position: 'absolute',
          right: '-80px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '780px',
          height: '780px',
        }}
      >
        <rect
          x="60"
          y="60"
          width="480"
          height="480"
          rx="140"
          fill="none"
          stroke={ringStroke}
          strokeWidth="36"
        />
        <circle cx="300" cy="300" r="140" fill="none" stroke={ringStroke} strokeWidth="24" />
      </svg>

      <div className="relative flex flex-col gap-[28px] max-w-[1320px]">
        <span
          style={{
            fontFamily: 'var(--deck-mono)',
            fontSize: '30px',
            fontWeight: 600,
            letterSpacing: '0.02em',
            opacity: 0.85,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          Chapter {chapterNumber}
        </span>
        <h2 className="deck-d1" style={{ color: isLightInk ? '#FFFFFF' : '#12151B' }}>
          {title}
        </h2>
        <p
          className="deck-lead max-w-[1060px]"
          style={{
            color: isLightInk ? 'rgba(255,255,255,0.88)' : 'rgba(18,21,27,0.82)',
            fontSize: '36px',
          }}
        >
          {subtitle}
        </p>
      </div>
    </Slide>
  );
}

interface SequencerContextValue {
  activeStep: number;
  totalSteps: number;
  isPlaying: boolean;
  setActiveStep: (step: number) => void;
  togglePlay: () => void;
}

const SequencerContext = createContext<SequencerContextValue | null>(null);

export function useStepSequencer() {
  return useContext(SequencerContext);
}

export interface StepSequencerProps {
  steps: string[];
  intervalMs?: number;
  tone?: SemanticTone;
  children: React.ReactNode;
}

const TONE_SOLID: Record<SemanticTone, string> = {
  blue: '#8AB4F8',
  green: '#81C995',
  yellow: '#FDD663',
  red: '#F28B82',
};

export function StepSequencer({
  steps,
  intervalMs = 2400,
  tone = 'blue',
  children,
}: StepSequencerProps) {
  const { isActive } = useSlideContext();
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setIsPlaying(false);
      return;
    }
    setActiveStep(0);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      setIsPlaying(true);
    }
  }, [isActive]);

  useEffect(() => {
    if (!isActive || !isPlaying || steps.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isActive, isPlaying, steps.length, intervalMs]);

  const togglePlay = () => setIsPlaying((prev) => !prev);

  return (
    <SequencerContext.Provider
      value={{ activeStep, totalSteps: steps.length, isPlaying, setActiveStep, togglePlay }}
    >
      <div className="flex flex-col gap-[28px] flex-1 min-h-0 justify-between">
        <div className="flex-1 min-h-0 flex flex-col justify-center">{children}</div>

        <div
          className="deck-no-print flex items-center justify-between gap-[20px] px-[24px] py-[14px] rounded-[22px]"
          style={{
            background: 'rgba(23, 25, 29, 0.92)',
            border: '1px solid rgba(232, 234, 237, 0.14)',
          }}
        >
          <div className="flex items-center gap-[12px]">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-[8px] px-[18px] py-[8px] rounded-[14px] border-0 cursor-pointer font-semibold"
              style={{
                background: TONE_SOLID[tone],
                color: '#0F1114',
                fontSize: '20px',
                fontFamily: 'var(--deck-font)',
              }}
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStep((prev) => (prev - 1 + steps.length) % steps.length);
              }}
              aria-label="Previous sequence step"
              className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-[12px] border border-white/15 bg-white/5 text-white cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStep((prev) => (prev + 1) % steps.length);
              }}
              aria-label="Next sequence step"
              className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-[12px] border border-white/15 bg-white/5 text-white cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="flex items-center gap-[10px] flex-wrap justify-end">
            {steps.map((stepLabel, idx) => {
              const selected = idx === activeStep;
              return (
                <button
                  key={stepLabel}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStep(idx);
                  }}
                  className="px-[16px] py-[7px] rounded-[12px] cursor-pointer transition-colors"
                  style={{
                    fontSize: '19px',
                    fontFamily: 'var(--deck-mono)',
                    border: selected
                      ? `1px solid ${TONE_SOLID[tone]}`
                      : '1px solid rgba(255,255,255,0.12)',
                    background: selected ? 'rgba(255,255,255,0.12)' : 'transparent',
                    color: selected ? '#FFFFFF' : '#9AA0A6',
                  }}
                >
                  {`${idx + 1}. ${stepLabel}`}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SequencerContext.Provider>
  );
}

export interface SequencedCardProps {
  step: number;
  tone?: SemanticTone;
  tonal?: boolean;
  tight?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function SequencedCard({
  step,
  tone = 'blue',
  tonal = false,
  tight = false,
  className = '',
  children,
}: SequencedCardProps) {
  const seq = useStepSequencer();
  const isOn = seq ? seq.activeStep === step : false;
  const isDim = seq ? seq.activeStep !== step : false;

  return (
    <div
      onClick={() => {
        if (seq) seq.setActiveStep(step);
      }}
      className={`deck-card ${tight ? 'deck-card-tight' : ''} ${
        tonal ? `deck-tonal-${tone}` : ''
      } deck-seq-item ${isOn ? `deck-seq-active-${tone}` : ''} ${
        isDim ? 'deck-seq-dimmed' : ''
      } ${seq ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export interface DeckCodeLine {
  code: string;
  highlightStep?: number;
  tone?: SemanticTone;
}

export interface DeckCodeBlockProps {
  lines: DeckCodeLine[];
  filename?: string;
}

export function DeckCodeBlock({ lines, filename }: DeckCodeBlockProps) {
  const seq = useStepSequencer();

  return (
    <div className="deck-code">
      {filename && (
        <div
          className="px-[36px] pb-[18px] mb-[12px] flex items-center justify-between"
          style={{
            borderBottom: '1px solid rgba(232,234,237,0.10)',
            fontSize: '20px',
            color: '#9AA0A6',
          }}
        >
          <span>{filename}</span>
          <span>Rust</span>
        </div>
      )}
      {lines.map((line, i) => {
        const hasStep = typeof line.highlightStep === 'number';
        const isHighlighted = hasStep && (seq ? seq.activeStep === line.highlightStep : true);
        const lineTone = line.tone ?? 'blue';
        return (
          <div
            key={`${i}-${line.code.slice(0, 16)}`}
            className={`deck-code-line ${
              isHighlighted ? `deck-code-line-hl-${lineTone}` : ''
            }`}
            style={{
              opacity: seq && !isHighlighted ? 0.56 : 1,
            }}
          >
            <span className="deck-code-num">{String(i + 1).padStart(2, '0')}</span>
            <span>{line.code || ' '}</span>
          </div>
        );
      })}
    </div>
  );
}

export interface StepBadgeProps {
  num: string;
  tone: SemanticTone;
}

export function StepBadge({ num, tone }: StepBadgeProps) {
  return (
    <span className="deck-step-badge" style={{ background: TONE_SOLID[tone] }}>
      {num}
    </span>
  );
}
