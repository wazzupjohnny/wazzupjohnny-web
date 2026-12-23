import { describe, expect, it } from 'vitest';

import { hobbyListSchema } from './schema';

const raw = {
  title: 'Астра',
  text: 'Кошка',
  imageUrl: 'https://example.com/astra.webp',
  imageAlt: 'Рыжая кошка',
  linkLabel: '',
  linkUrl: '',
};

describe('hobbyListSchema', () => {
  it('собирает ссылку из подписи и адреса', () => {
    const [hobby] = hobbyListSchema.parse([
      { ...raw, linkLabel: 'Канал', linkUrl: 'https://example.com/' },
    ]);

    expect(hobby?.link).toEqual({ label: 'Канал', href: 'https://example.com/' });
  });

  it('без адреса ссылки нет', () => {
    expect(hobbyListSchema.parse([raw])[0]?.link).toBeNull();
  });
});
