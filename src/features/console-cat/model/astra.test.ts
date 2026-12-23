import { describe, expect, it, vi } from 'vitest';

import { AUTHOR } from '@/shared/config';

import { createAstra } from './astra';

describe('createAstra', () => {
  it('в help есть все команды, кроме секретной', () => {
    const print = vi.fn<(text: string) => void>();
    const { sudo, ...commands } = createAstra({ print, openLink: vi.fn() });
    commands.help();
    const help = print.mock.calls[0]?.[0];

    for (const name of Object.keys(commands)) {
      expect(help).toContain(`astra.${name}()`);
    }
    expect(help).not.toContain('sudo');
    expect(sudo()).toContain('Недостаточно прав');
  });

  it('ответы в одну строку, иначе консоль покажет \\n', () => {
    const astra = createAstra({ print: vi.fn(), openLink: vi.fn() });

    for (const command of Object.values(astra)) {
      expect(command()).toMatch(/^.+$/);
    }
  });

  it('на пятый раз Астре надоедает', () => {
    const astra = createAstra({ print: vi.fn(), openLink: vi.fn() });
    const answers = Array.from({ length: 6 }, astra.pet);

    expect(answers[4]).not.toBe(answers[0]);
    expect(answers[5]).toBe(answers[0]);
  });

  it('hire открывает письмо с темой', () => {
    const openLink = vi.fn<(url: string) => void>();
    createAstra({ print: vi.fn(), openLink }).hire();

    const letter = new URL(openLink.mock.calls[0]?.[0] ?? '');
    expect(letter.protocol).toBe('mailto:');
    expect(letter.pathname).toBe(AUTHOR.email);
    expect(letter.searchParams.get('subject')).toBe('Нашёл вас через консоль');
  });
});
