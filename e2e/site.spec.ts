import { readFileSync } from 'node:fs';

import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

/** Берём адреса из карты сайта, чтобы новые статьи тоже проверялись */
const sitemap = readFileSync('out/sitemap.xml', 'utf8');
const PUBLIC_URLS = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(
  ([, url = '']) => new URL(url).pathname,
);

for (const url of PUBLIC_URLS) {
  test(`${url} открывается, доступна и не шире экрана`, async ({ page }) => {
    const response = await page.goto(url);

    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);

    await page.emulateMedia({ reducedMotion: 'reduce' });
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}

test('карта сайта содержит разделы и статьи', () => {
  expect(PUBLIC_URLS).toEqual(
    expect.arrayContaining(['/', '/projects/', '/articles/', '/contacts/']),
  );
  expect(PUBLIC_URLS).toContainEqual(expect.stringMatching(/^\/articles\/[^/]+\/$/));
});

test('неизвестный адрес отдаёт страницу 404', async ({ page }) => {
  const response = await page.goto('/unknown/');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Страница не найдена' })).toBeVisible();
});

test('навигация: на телефоне таббар, на десктопе шапка', async ({ page, isMobile }) => {
  await page.goto('/');
  const navigation = page.getByRole('navigation', { name: 'Основная навигация' });
  const articlesLink = navigation.getByRole('link', { name: 'Статьи' });

  await expect(navigation).toHaveCount(1);
  await expect(page.getByRole('banner')).toBeVisible({ visible: !isMobile });

  await articlesLink.click();
  await expect(page).toHaveURL('/articles/');
  await expect(articlesLink).toHaveAttribute('aria-current', 'page');
});

test('плашки стека можно подбросить', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('heading', { name: 'Мой стек можно потрогать' })
    .scrollIntoViewIfNeeded();
  await page.getByText('Framer Motion', { exact: true }).last().scrollIntoViewIfNeeded();

  await expect(page.getByRole('button', { name: 'Подбросить' })).toBeVisible();
});

test('кнопка копирования не меняет размер после клика', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/contacts/');
  const button = page.getByRole('button', { name: 'Скопировать адрес' });
  const copiedButton = page.getByRole('button', { name: 'Скопировано' });
  const width = await button.evaluate((element) => element.clientWidth);

  await button.click();
  await expect(copiedButton).toBeVisible();
  expect(await copiedButton.evaluate((element) => element.clientWidth)).toBe(width);
});

test('каталог фильтрует проекты и сбрасывает фильтр', async ({ page }) => {
  await page.goto('/projects/');
  const projects = page.getByRole('article');
  const total = await projects.count();

  await page.getByRole('button', { name: 'Next.js', exact: true }).click();
  await expect(projects).not.toHaveCount(total);

  await page.getByRole('searchbox', { name: 'Поиск' }).fill('нет такого проекта');
  await expect(page.getByRole('status')).toHaveText('Ничего не нашлось');

  await page.getByRole('button', { name: 'Сбросить фильтры' }).click();
  await expect(projects).toHaveCount(total);
});

test('каталог работает, когда API недоступен', async ({ page }) => {
  await page.route('**/api/v1/**', (route) => route.abort());
  await page.goto('/projects/');

  await expect(page.getByRole('article').first()).toBeVisible();
});

test('в консоли сидит Астра', async ({ page }) => {
  const greeting = page.waitForEvent('console', (message) =>
    message.text().includes('astra.help()'),
  );
  await page.goto('/');
  await greeting;

  const help = page.waitForEvent('console', (message) =>
    message.text().includes('astra.hire()'),
  );
  await page.evaluate('astra.help()');
  await help;
});
