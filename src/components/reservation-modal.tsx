import { useState, type FormEvent } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';
import { BRAND_STATIC } from '../data/locales';
import type { LocaleContent } from '../data/types';

interface ReservationModalProps {
  open: boolean;
  content: LocaleContent;
  onClose: () => void;
}

export function ReservationModal({
  open,
  content,
  onClose,
}: ReservationModalProps) {
  const { reservation } = content;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState('4');
  const [occasion, setOccasion] = useState('garden');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={resetAndClose}
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#121617]/70 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-lightbox-in relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-ink/15 bg-ivory p-7 text-ink md:p-10"
      >
        <button
          type="button"
          aria-label={reservation.closeAria}
          onClick={resetAndClose}
          className="absolute right-5 top-5 text-ink/70 transition-colors hover:text-terracotta"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-teal" strokeWidth={1.4} />
            <h3 className="mt-5 font-display text-3xl font-normal text-ink">
              {reservation.successTitle}
            </h3>
            <p className="mt-3 font-serif text-sm leading-relaxed text-muted">
              {reservation.successBody({ name, phone, guests, time, date })}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={BRAND_STATIC.primaryPhoneHref}
                className="btn-editorial border-teal bg-teal text-ivory hover:bg-terracotta"
              >
                <Phone className="h-3.5 w-3.5" />
                {BRAND_STATIC.hotlines[0]}
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="btn-editorial btn-editorial-dark"
              >
                {reservation.doneCta}
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="ui-track font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-terracotta">
              {content.brandName} · {content.address}
            </p>
            <h3 className="mt-2 font-display text-3xl font-normal text-ink">
              {reservation.title}
            </h3>
            <p className="editorial-italic mt-2 font-serif text-sm italic text-muted">
              {reservation.subtitle}
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4 font-sans text-xs">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="ui-track mb-1.5 block uppercase tracking-[0.14em] text-muted">
                    {reservation.nameLabel}
                  </span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={reservation.namePlaceholder}
                    className="w-full border border-ink/25 bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="ui-track mb-1.5 block uppercase tracking-[0.14em] text-muted">
                    {reservation.phoneLabel}
                  </span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={reservation.phonePlaceholder}
                    className="w-full border border-ink/25 bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block">
                  <span className="ui-track mb-1.5 block uppercase tracking-[0.14em] text-muted">
                    {reservation.dateLabel}
                  </span>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-ink/25 bg-transparent px-3 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="ui-track mb-1.5 block uppercase tracking-[0.14em] text-muted">
                    {reservation.timeLabel}
                  </span>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full border border-ink/25 bg-ivory px-3 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
                  >
                    {['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'].map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="ui-track mb-1.5 block uppercase tracking-[0.14em] text-muted">
                    {reservation.guestsLabel}
                  </span>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full border border-ink/25 bg-transparent px-3 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="ui-track mb-1.5 block uppercase tracking-[0.14em] text-muted">
                  {reservation.occasionLabel}
                </span>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full border border-ink/25 bg-ivory px-3 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
                >
                  {reservation.occasions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="ui-track mb-1.5 block uppercase tracking-[0.14em] text-muted">
                  {reservation.noteLabel}
                </span>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={reservation.notePlaceholder}
                  className="w-full border border-ink/25 bg-transparent px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-3 font-sans text-[10px] uppercase tracking-[0.14em] text-teal">
                  <a
                    href={BRAND_STATIC.kakaoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-terracotta"
                  >
                    KakaoTalk
                  </a>
                  <a
                    href={BRAND_STATIC.telegramHref}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-terracotta"
                  >
                    Telegram
                  </a>
                  <a
                    href={BRAND_STATIC.zaloHref}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-terracotta"
                  >
                    Zalo
                  </a>
                </div>
                <button
                  type="submit"
                  className="btn-editorial border-teal bg-teal text-ivory hover:border-terracotta hover:bg-terracotta"
                >
                  {reservation.submitCta}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
