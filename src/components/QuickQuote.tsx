import { useEffect, useState, type SubmitEvent } from 'react';
import type { QuoteSection } from '../data/landing';
import {
  calculateEstimate,
  formatEstimateBreakdown,
  formatEstimateRange,
  isFutureDate,
} from '../lib/quote';
import { buttonClasses, fieldClass } from '../lib/styles';
import Icon from './ui/Icon';

interface QuickQuoteProps {
  quote: QuoteSection;
  whatsappUrl: string;
}

interface EstimateSummary {
  range: string;
  breakdown: string;
}

export default function QuickQuote({ quote, whatsappUrl }: QuickQuoteProps) {
  const [hours, setHours] = useState(quote.form.hours.defaultValue);
  const [guests, setGuests] = useState(String(quote.form.guests.defaultValue));
  const [dateValue, setDateValue] = useState('');
  const [dateError, setDateError] = useState(true);
  const [estimate, setEstimate] = useState<EstimateSummary>({
    range: quote.estimate.initialRange,
    breakdown: quote.estimate.initialBreakdown,
  });

  function updateEstimate(hoursValue: number, guestsValue: number) {
    const result = calculateEstimate({ hours: hoursValue, guests: guestsValue });
    setEstimate({
      range: formatEstimateRange(result),
      breakdown: formatEstimateBreakdown(result),
    });
  }

  useEffect(() => {
    function handlePackageClick(event: MouseEvent) {
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>('[data-package]')
          : null;

      if (!target) return;

      const preset = quote.packagePresets[target.dataset.package ?? ''];
      if (!preset) return;

      setHours(preset.hours);
      setGuests(String(preset.guests));
      updateEstimate(Number(preset.hours), preset.guests);
    }

    document.addEventListener('click', handlePackageClick);
    return () => document.removeEventListener('click', handlePackageClick);
  }, [quote.packagePresets]);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setDateError(!isFutureDate(dateValue));
    updateEstimate(Number.parseInt(hours, 10), Number.parseInt(guests, 10));
  }

  return (
    <div className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12">
      <form
        id="quick-quote-form"
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 rounded-lg border border-borde-suave bg-blanco p-6 lg:col-span-7"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="event-type"
              className="font-sans text-label-md text-tinta-900"
            >
              {quote.form.eventType.label}
            </label>
            <select
              id="event-type"
              name="event-type"
              defaultValue={quote.form.eventType.defaultValue}
              className={fieldClass}
            >
              {quote.form.eventType.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="service-hours"
              className="font-sans text-label-md text-tinta-900"
            >
              {quote.form.hours.label}
            </label>
            <select
              id="service-hours"
              name="service-hours"
              value={hours}
              onChange={(event) => setHours(event.target.value)}
              className={fieldClass}
            >
              {quote.form.hours.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="estimated-guests"
              className="font-sans text-label-md text-tinta-900"
            >
              {quote.form.guests.label}
            </label>
            <input
              id="estimated-guests"
              name="estimated-guests"
              type="number"
              min={quote.form.guests.min}
              max={quote.form.guests.max}
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
              aria-describedby="estimated-guests-help"
              className={`${fieldClass} tabular-nums`}
            />
            <span
              id="estimated-guests-help"
              className="font-sans text-label-md text-tinta-700"
            >
              {quote.form.guests.help}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="event-date" className="font-sans text-label-md text-tinta-900">
              {quote.form.date.label}
            </label>
            <input
              id="event-date"
              name="event-date"
              type="date"
              value={dateValue}
              onChange={(event) => setDateValue(event.target.value)}
              aria-invalid={dateError}
              aria-describedby={dateError ? 'date-validation-hint' : undefined}
              className={fieldClass}
            />
            {dateError && (
              <div
                id="date-validation-hint"
                role="status"
                className="flex items-center gap-2 rounded-md border border-error-700 bg-error-50 px-3 py-2 font-sans text-label-md text-error-900"
              >
                <Icon name="error" className="size-4 shrink-0" />
                <span>{quote.form.date.error}</span>
              </div>
            )}
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className={`${buttonClasses({ variant: 'primary', size: 'lg' })} cursor-pointer`}
          >
            {quote.form.submitLabel}
          </button>
        </div>
      </form>

      <aside
        aria-live="polite"
        className="flex flex-col justify-between gap-6 rounded-lg bg-eco-100 p-8 lg:col-span-5"
      >
        <div className="flex flex-col gap-3">
          <span className="font-sans text-label-sm uppercase text-eco-900">
            {quote.estimate.eyebrow}
          </span>
          <p
            id="estimate-range"
            className="font-display text-headline-lg tabular-nums text-eco-950"
          >
            {estimate.range}
          </p>
          <p
            id="estimate-breakdown"
            className="text-pretty font-sans text-body-md text-eco-950"
          >
            {estimate.breakdown}
          </p>
        </div>

        <div className="pt-2">
          <a
            href={whatsappUrl}
            className={buttonClasses({ variant: 'secondary', size: 'lg', fullWidth: true })}
          >
            <Icon name="chat" className="size-[1em] shrink-0" />
            <span>{quote.estimate.whatsappLabel}</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
