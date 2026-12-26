import { describe, expect, it } from 'vitest';

import { formatFileSize } from './formatFileSize';

describe('formatFileSize', () => {
  it.each([
    [1, '1 КБ'],
    [120 * 1024, '120 КБ'],
    [1024 * 1024, '1 МБ'],
    [1.5 * 1024 * 1024, '1,5 МБ'],
  ])('%i → %s', (bytes, expected) => {
    expect(formatFileSize(bytes)).toBe(expected);
  });
});
