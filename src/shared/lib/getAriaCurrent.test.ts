import { describe, expect, it } from 'vitest';

import { getAriaCurrent } from './getAriaCurrent';

describe('getAriaCurrent', () => {
  it.each([
    ['/articles/', '/articles/', 'page'],
    ['/articles/redux-saga-intro/', '/articles/', 'true'],
    ['/projects/', '/articles/', undefined],
    ['/', '/', 'page'],
    ['/projects/', '/', undefined],
  ])('на %s для пункта %s отдаёт %s', (pathname, href, expected) => {
    expect(getAriaCurrent(pathname, href)).toBe(expected);
  });
});
