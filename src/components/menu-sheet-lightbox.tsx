import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import type { LocaleContent } from '../data/types';

interface MenuSheetLightboxProps {
  open: boolean;
  menu: LocaleContent['menu'];
  onClose: () => void;
}

export function MenuSheetLightbox({ open, menu, onClose }: MenuSheetLightboxProps) {
  const [page, setPage] = useState<1 | 2>(1);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activeSrc =
    page === 1
      ? '/images/doc-moc-menu-page-1.png'
      : '/images/doc-moc-menu-page-2.png';
  const activeLabel = page === 1 ? menu.page1Label : menu.page2Label;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={menu.printableMenuTitle}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ocean-teal/85 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col border border-peach/40 bg-ivory shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 bg-sand/70 px-5 py-3.5 md:px-6">
          <div>
            <p className="ui-track font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              {menu.printableMenuTitle}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPage(1)}
                className={`ui-track border px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  page === 1
                    ? 'border-teal bg-teal text-ivory'
                    : 'border-ink/25 bg-ivory text-ink hover:border-teal'
                }`}
              >
                {menu.page1Label}
              </button>
              <button
                type="button"
                onClick={() => setPage(2)}
                className={`ui-track border px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  page === 2
                    ? 'border-teal bg-teal text-ivory'
                    : 'border-ink/25 bg-ivory text-ink hover:border-teal'
                }`}
              >
                {menu.page2Label}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={activeSrc}
              download={`doc-moc-menu-page-${page}.png`}
              target="_blank"
              rel="noreferrer"
              className="ui-track inline-flex items-center gap-1.5 border border-teal px-3 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-teal transition-colors hover:bg-teal hover:text-ivory"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>PNG</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex h-9 w-9 items-center justify-center border border-ink/25 bg-ivory text-ink transition-colors hover:border-teal hover:bg-teal hover:text-ivory"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-sand/40 p-3 md:p-5">
          <img
            src={activeSrc}
            alt={activeLabel}
            className="mx-auto block h-auto w-full border border-ink/10 shadow-md"
          />
        </div>
      </div>
    </div>
  );
}
