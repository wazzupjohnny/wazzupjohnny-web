import { describe, expect, it } from 'vitest';

import { formatDate } from './format-date';
import { pluralize } from './pluralize';

const forms = { one: 'проект', few: 'проекта', many: 'проектов' };

describe('pluralize', () => {
  it.each([
    [0, '0 проектов'],
    [1, '1 проект'],
    [3, '3 проекта'],
    [11, '11 проектов'],
    [21, '21 проект'],
  ])('%i → %s', (count, expected) => {
    expect(pluralize(count, forms)).toBe(expected);
  });
});

describe('formatDate', () => {
  it('не сдвигает день из-за часового пояса', () => {
    expect(formatDate('2025-03-20')).toBe('20 марта 2025 г.');
  });
});
