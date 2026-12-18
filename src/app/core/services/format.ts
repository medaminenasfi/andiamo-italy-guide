import { Language, LANGUAGE_INFO } from '../models/language';

/** Long date of an ISO day, identical on the server and in the browser. */
export function formatDay(iso: string, language: Language): string {
  return new Intl.DateTimeFormat(LANGUAGE_INFO[language].dateLocale, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function formatEuro(amount: number, language: Language): string {
  return new Intl.NumberFormat(LANGUAGE_INFO[language].dateLocale, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}
