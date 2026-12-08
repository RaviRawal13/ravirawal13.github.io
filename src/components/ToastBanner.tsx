import { useEffect, useState } from 'react';

export function emitToast(message: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('site-toast', { detail: message }));
  }
}

export function ToastBanner() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: number | undefined;
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setMessage(customEvent.detail);
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(null), 2400);
    };
    window.addEventListener('site-toast', handler);
    return () => {
      window.removeEventListener('site-toast', handler);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-inverse-surface text-light-inverse-on-surface dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface font-mono text-mono-sm shadow-lg"
    >
      {message}
    </div>
  );
}
