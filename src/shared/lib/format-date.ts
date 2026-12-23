const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Форматирует дату вида `2025-03-20` без сдвига на часовой пояс. */
export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate));
}
