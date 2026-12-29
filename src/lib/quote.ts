export interface EstimateInput {
  hours: number;
  guests: number;
}

export interface EstimateResult {
  low: number;
  high: number;
  artists: number;
  hours: number;
  guests: number;
}

const MIN_GUESTS = 10;
const MAX_GUESTS = 500;
const DEFAULT_GUESTS = 50;
const DEFAULT_HOURS = 3;

export function getArtistCount(guests: number): number {
  if (guests > 65) return 3;
  if (guests > 30) return 2;
  return 1;
}

export function clampGuests(guests: number): number {
  const rounded = Number.isFinite(guests) ? Math.round(guests) : DEFAULT_GUESTS;
  return Math.min(MAX_GUESTS, Math.max(MIN_GUESTS, rounded));
}

export function clampHours(hours: number): number {
  if (!Number.isFinite(hours)) return DEFAULT_HOURS;
  return Math.max(1, Math.round(hours));
}

export function calculateEstimate({ hours, guests }: EstimateInput): EstimateResult {
  const safeHours = clampHours(hours);
  const safeGuests = clampGuests(guests);
  const artists = getArtistCount(safeGuests);
  const base = 180 + safeHours * 95 + artists * 60;
  const low = Math.round((base - 30) / 10) * 10;
  const high = Math.round((base + 50) / 10) * 10;

  return { low, high, artists, hours: safeHours, guests: safeGuests };
}

export function formatEstimateRange({ low, high }: Pick<EstimateResult, 'low' | 'high'>): string {
  return `$${low} – $${high}`;
}

export function formatEstimateBreakdown({
  hours,
  guests,
  artists,
}: Pick<EstimateResult, 'hours' | 'guests' | 'artists'>): string {
  const artistLabel = artists === 1 ? 'makeup artist' : 'makeup artists';
  return `Based on ${hours} hours for ~${guests} guests with ${artists} ${artistLabel}, lighting mirror setup, and biodegradable glitter upgrade.`;
}

export function isFutureDate(dateValue: string, today: Date = new Date()): boolean {
  if (!dateValue) return false;

  const picked = new Date(`${dateValue}T00:00:00`);
  if (Number.isNaN(picked.getTime())) return false;

  const startOfToday = new Date(today);
  startOfToday.setHours(0, 0, 0, 0);

  return picked >= startOfToday;
}
