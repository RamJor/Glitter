import { useEffect, useState, type ReactNode, type SubmitEvent } from 'react';
import type { QuoteSection } from '../data/landing';
import {
  calculateEstimate,
  formatEstimateBreakdown,
  formatEstimateRange,
  isFutureDate,
} from '../lib/quote';
import Button from './ui/Button';
import Icon from './ui/Icon';

interface QuickQuoteProps {
  quote: QuoteSection;
  whatsappUrl: string;
}

interface EstimateSummary {
  range: string;
  breakdown: string;
}

interface FieldProps {
  id: string;
  label: string;
  children: ReactNode;
}

const controlClass =
  'min-h-[48px] rounded-md border border-borde-fuerte bg-blanco px-4 py-2 font-sans text-body-md text-tinta-900 focus:border-ciruela-900 focus:outline-none focus:ring-2 focus:ring-ciruela-900';

function Field({ id, label, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-sans text-label-md text-tinta-900">
        {label}
      </label>
      {children}
    </div>
  );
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
          <Field id="event-type" label={quote.form.eventType.label}>
            <select
              id="event-type"
              name="event-type"
              defaultValue={quote.form.eventType.defaultValue}
              className={controlClass}
            >
              {quote.form.eventType.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>

          <Field id="service-hours" label={quote.form.hours.label}>
            <select
              id="service-hours"
              name="service-hours"
              value={hours}
              onChange={(event) => setHours(event.target.value)}
              className={controlClass}
            >
              {quote.form.hours.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>

          <Field id="estimated-guests" label={quote.form.guests.label}>
            <input
              id="estimated-guests"
              name="estimated-guests"
              type="number"
              min={quote.form.guests.min}
              max={quote.form.guests.max}
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
              aria-describedby="estimated-guests-help"
              className={`${controlClass} tabular-nums`}
            />
            <span
              id="estimated-guests-help"
              className="font-sans text-label-md text-tinta-700"
            >
              {quote.form.guests.help}
            </span>
          </Field>

          <Field id="event-date" label={quote.form.date.label}>
            <input
              id="event-date"
              name="event-date"
              type="date"
              value={dateValue}
              onChange={(event) => setDateValue(event.target.value)}
              aria-invalid={dateError}
              aria-describedby={dateError ? 'date-validation-hint' : undefined}
              className={controlClass}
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
          </Field>
        </div>

        <div className="pt-2">
          <Button type="submit" variant="primary" size="lg">
            {quote.form.submitLabel}
          </Button>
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
          <Button
            href={whatsappUrl}
            variant="secondary"
            size="lg"
            fullWidth
            icon="chat"
          >
            <span>{quote.estimate.whatsappLabel}</span>
          </Button>
        </div>
      </aside>
    </div>
  );
}
