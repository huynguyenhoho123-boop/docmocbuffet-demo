import { useEffect, useRef, useState, type ReactNode } from 'react';

export type RevealVariant =
  | 'slide-up'
  | 'slide-down'
  | 'slide-left'
  | 'slide-right'
  | 'curtain-up'
  | 'curtain-down'
  | 'zoom-settle';

interface RevealFrameProps {
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
  children: ReactNode;
}

export function RevealFrame({
  variant = 'slide-up',
  delayMs = 0,
  className = '',
  children,
}: RevealFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal-base reveal-${variant} ${
        visible ? 'reveal-visible' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
