import { useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Visual Asset',
  fallbackSubtitle = 'Distributed Systems Architecture',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = useBaseUrl(src);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-6 bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant ${className}`}
      >
        <span className="material-symbols-outlined text-[28px] text-light-primary dark:text-dark-primary" aria-hidden="true">
          hub
        </span>
        <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface text-center">
          {fallbackTitle}
        </span>
        <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-center">
          {fallbackSubtitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
