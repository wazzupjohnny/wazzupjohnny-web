const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** UTC, чтобы дата не съезжала на день */
export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate));
}
