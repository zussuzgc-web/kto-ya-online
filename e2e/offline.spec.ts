import { test, expect, type Browser } from '@playwright/test';

async function openPage(browser: Browser, width = 1440, height = 1000) {
  const context = await browser.newContext({ baseURL: 'http://127.0.0.1:3000', viewport: { width, height } });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  await page.goto('/', { waitUntil: 'networkidle' });
  return { context, page, errors };
}

test.describe('Режим для Discord — без подключения', () => {
  test('игрок играет полностью офлайн: секрет, доска, вычёркивание, перезагрузка и новый раунд', async ({ browser }) => {
    const a = await openPage(browser);

    // После загрузки страницы интернет отключается: режим Discord не должен слать запросы.
    await a.context.setOffline(true);
    await a.page.getByRole('button', { name: /Играть без подключения/i }).click();
    await expect(a.page.locator('.pick-grid')).toBeVisible();
    await expect(a.page.locator('.pick-grid .brawler-card')).toHaveCount(32);
    await expect(a.page.locator('.pick-head__kicker')).toContainText('Игра в Discord');

    await a.page.locator('.pick-grid [data-brawler="shelly"]').click();
    await a.page.locator('.pick-bar__confirm').click();
    await expect(a.page.locator('.offline-play-screen')).toBeVisible();
    await expect(a.page.locator('.play-title')).toHaveText('Кого загадал соперник?');
    await expect(a.page.locator('.online-grid .brawler-card')).toHaveCount(32);

    // Секрет скрыт по умолчанию, но по кнопке открывается.
    const mySecret = a.page.locator('.my-secret');
    await expect(mySecret).toContainText('Секрет скрыт');
    await expect(mySecret).not.toContainText('Шелли');
    await mySecret.getByRole('button', { name: /Показать/ }).click();
    await expect(mySecret).toContainText('Шелли');

    // Ручное вычёркивание и возврат.
    const spike = a.page.locator('.online-grid [data-brawler="spike"]');
    await spike.click();
    await expect(spike).toHaveClass(/is-eliminated/);
    await expect(a.page.locator('.play-meter__top strong')).toContainText('31');
    await spike.click();
    await expect(spike).not.toHaveClass(/is-eliminated/);
    await spike.click();
    await expect(a.page.locator('.play-meter__top strong')).toContainText('31');
    await a.page.waitForTimeout(800);

    // Возвращаем сеть только для перезагрузки страницы — секрет и доска восстанавливаются.
    await a.context.setOffline(false);
    await a.page.reload({ waitUntil: 'networkidle' });
    await expect(a.page.locator('.offline-play-screen')).toBeVisible();
    await expect(a.page.locator('.online-grid .brawler-card')).toHaveCount(32);
    await expect(a.page.locator('.online-grid [data-brawler="spike"]')).toHaveClass(/is-eliminated/);
    await expect(a.page.locator('.play-meter__top strong')).toContainText('31');
    await expect(a.page.locator('.my-secret')).toContainText('Секрет скрыт');

    // Второй игрок независимо открывает свою вселенную (Marvel) и свою доску.
    const b = await openPage(browser);
    await b.page.locator('.universe-tab').filter({ hasText: 'Marvel' }).first().click();
    await b.page.getByRole('button', { name: /Играть без подключения/i }).click();
    await expect(b.page.locator('.pick-grid .brawler-card')).toHaveCount(28);
    await b.page.locator('.pick-grid [data-brawler="mv-spider-man"]').click();
    await b.page.locator('.pick-bar__confirm').click();
    await expect(b.page.locator('.offline-play-screen')).toBeVisible();
    await expect(b.page.locator('.online-grid .brawler-card')).toHaveCount(28);
    await b.page.locator('.online-grid [data-brawler="mv-thor"]').click();
    await expect(b.page.locator('.play-meter__top strong')).toContainText('27');
    // Доска A не изменилась от действий B.
    await expect(a.page.locator('.play-meter__top strong')).toContainText('31');
    await expect(a.page.locator('.online-grid [data-brawler="mv-thor"]')).toHaveCount(0);

    // Новый раунд у A: подтверждение, сброс секрета и доски, раунд 2.
    await a.page.locator('.play-declare').click();
    await expect(a.page.getByRole('heading', { name: 'Начать новый раунд?' })).toBeVisible();
    await a.page.getByRole('button', { name: /Да, новый раунд/ }).click();
    await expect(a.page.locator('.pick-grid')).toBeVisible();
    await expect(a.page.locator('.pick-head__kicker')).toContainText('Раунд 2');
    await a.page.locator('.pick-grid [data-brawler="colt"]').click();
    await a.page.locator('.pick-bar__confirm').click();
    await expect(a.page.locator('.offline-play-screen')).toBeVisible();
    await expect(a.page.locator('.play-meter__top strong')).toContainText('32');
    await expect(a.page.locator('.my-secret')).toContainText('Секрет скрыт');

    // Выход в меню.
    await a.page.getByRole('button', { name: 'Выйти в меню' }).click();
    await expect(a.page.locator('.home')).toBeVisible();

    expect(a.errors).toEqual([]);
    expect(b.errors).toEqual([]);
    await a.context.close();
    await b.context.close();
  });

  test('мобильный режим Discord: без горизонтальной прокрутки', async ({ browser }) => {
    const a = await openPage(browser, 390, 844);
    const noOverflow = async () => {
      const sizes = await a.page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(sizes.scroll).toBeLessThanOrEqual(sizes.client + 1);
    };
    await noOverflow();
    await a.context.setOffline(true);
    await a.page.getByRole('button', { name: /Играть без подключения/i }).click();
    await expect(a.page.locator('.pick-grid')).toBeVisible();
    await noOverflow();
    await a.page.locator('.pick-grid [data-brawler="shelly"]').click();
    await a.page.locator('.pick-bar__confirm').click();
    await expect(a.page.locator('.offline-play-screen')).toBeVisible();
    await expect(a.page.locator('.offline-play-bar')).toBeVisible();
    await noOverflow();
    await a.page.locator('.online-grid [data-brawler="spike"]').click();
    await expect(a.page.locator('.play-meter__top strong')).toContainText('31');
    await noOverflow();
    await a.page.locator('.offline-play-bar').getByRole('button', { name: /Новый раунд/ }).click();
    await expect(a.page.getByRole('heading', { name: 'Начать новый раунд?' })).toBeVisible();
    await a.page.getByRole('button', { name: /Остаться/ }).click();
    expect(a.errors).toEqual([]);
    await a.context.close();
  });
});
