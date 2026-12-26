const KILOBYTE = 1024;
const MEGABYTE = KILOBYTE * KILOBYTE;

const megabyteFormatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });

export function formatFileSize(bytes: number): string {
  return bytes < MEGABYTE
    ? `${Math.ceil(bytes / KILOBYTE)} КБ`
    : `${megabyteFormatter.format(bytes / MEGABYTE)} МБ`;
}
