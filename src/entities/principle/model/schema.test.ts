import { describe, expect, it } from 'vitest';

import { principleListSchema } from './schema';

const raw = {
  title: 'Принцип',
  text: 'Текст',
  linkLabel: 'Пример',
  articleSlug: null,
  externalUrl: '',
};

describe('principleListSchema', () => {
  it.each([
    [{ articleSlug: 'my-article' }, { label: 'Пример', href: '/articles/my-article/' }],
    [
      { externalUrl: 'https://example.com' },
      { label: 'Пример', href: 'https://example.com' },
    ],
    [{}, null],
  ])('%o → %o', (overrides, link) => {
    expect(principleListSchema.parse([{ ...raw, ...overrides }])[0]?.link).toEqual(link);
  });
});
