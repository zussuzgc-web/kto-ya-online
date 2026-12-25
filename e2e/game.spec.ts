import { test, expect, type Browser, type BrowserContext, type Locator, type Page } from '@playwright/test';

async function openWindow(browser: Browser, options: { mobile?: boolean } = {}) {
  const context: BrowserContext = await browser.newContext({
    baseURL: 'http://127.0.0.1:3000',
    viewport: options.mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 },
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  return { context, page, errors };
}

async function createRoom(page: Page): Promise<string> {
  await clickEnabled(page.getByRole('button', { name: /Создать комнату/i }));
  await page.locator('.room-code').waitFor();
  return (await page.locator('.room-code').innerText()).replace(/\s+/g, '');
}

async function joinRoom(page: Page, code: string) {
  await page.locator('#join-code').fill(code);
  await clickEnabled(page.getByRole('button', { name: /Войти в комнату/i }));
}

/** Кнопка может быть временно disabled, пока WebSocket договаривается о соединении. */
async function clickEnabled(locator: Locator) {
  const deadline = Date.now() + 8000;
  while (Date.now() < deadline) {
    if (await locator.isEnabled()) break;
    await locator.page().waitForTimeout(100);
  }
  await locator.click();
}

async function readyInLobby(page: Page) {
  await clickEnabled(page.getByRole('button', { name: /^Я готов$/ }));
}

async function pickSecret(page: Page, brawlerId: string) {
  await page.locator(`.pick-grid [data-brawler="${brawlerId}"]`).click();
  await page.locator('.pick-bar__confirm').click();
}

async function noHorizontalOverflow(page: Page) {
  const sizes = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(sizes.scroll, 'горизонтальная прокрутка').toBeLessThanOrEqual(sizes.client + 1);
}

test.describe('Онлайн-игра на двух устройствах', () => {
  test('комната, смена вселенной, секреты, ручное вычёркивание, победа, реванш и выход', async ({ browser }) => {
    const a = await openWindow(browser);
    const b = await openWindow(browser);

    // Создаём комнату и подключаем второй браузер по коду.
    const code = await createRoom(a.page);
    expect(code).toMatch(/^[A-Z0-9]{4}$/);
    await expect(a.page.locator('.lobby-player')).toHaveCount(2);
    await expect(a.page.locator('.lobby-player.is-empty')).toHaveCount(1);

    await joinRoom(b.page, code);
    await expect(a.page.locator('.lobby-player.is-empty')).toHaveCount(0);
    await expect(b.page.locator('.lobby-player')).toHaveCount(2);
    await expect(a.page.locator('.lobby-title')).toHaveText('Оба в сборе!');

    // Хозяин меняет вселенную — гость видит изменение, но сам менять не может.
    await a.page.locator('.lobby-universe__tabs .universe-tab').filter({ hasText: 'Marvel' }).click();
    await expect(b.page.locator('.lobby-universe__title')).toHaveText('Marvel');
    await expect(b.page.locator('.lobby-universe__tabs')).toHaveCount(0);
    await expect(a.page.locator('.lobby-universe__meta .chip--sun')).toContainText('28');

    // Оба готовы → выбор секретов. В колоде Marvel 28 персонажей.
    await readyInLobby(a.page);
    await expect(a.page.locator('.lobby-ready__hint')).toContainText('Ждём');
    await readyInLobby(b.page);
    await expect(a.page.locator('.pick-grid')).toBeVisible();
    await expect(b.page.locator('.pick-grid')).toBeVisible();
    await expect(a.page.locator('.pick-grid .brawler-card')).toHaveCount(28);
    await expect(b.page.locator('.pick-grid .brawler-card')).toHaveCount(28);
    await a.page.waitForFunction(() => {
      const imgs = [...document.querySelectorAll<HTMLImageElement>('.pick-grid img')];
      return imgs.length === 28 && imgs.every((img) => img.complete && img.naturalWidth > 0);
    });

    // A выбирает Человека-паука и ждёт; B выбирает Железного человека.
    await pickSecret(a.page, 'mv-spider-man');
    await expect(a.page.locator('.pick-wait__card')).toBeVisible();
    await expect(a.page.locator('.pick-wait__hint')).toContainText('Ждём, пока Игрок 2');
    await pickSecret(b.page, 'mv-iron-man');

    // Оба попадают на доску из 28 кандидатов.
    await expect(a.page.locator('.online-play-screen')).toBeVisible();
    await expect(b.page.locator('.online-play-screen')).toBeVisible();
    await expect(a.page.locator('.online-grid .brawler-card')).toHaveCount(28);
    await expect(a.page.locator('.play-title')).toHaveText('Кого загадал Игрок 2?');
    await expect(b.page.locator('.play-title')).toHaveText('Кого загадал Игрок 1?');

    // A вручную вычёркивает Тора: счётчик и класс карточки меняются.
    const thor = a.page.locator('.online-grid [data-brawler="mv-thor"]');
    await thor.click();
    await expect(thor).toHaveClass(/is-eliminated/);
    await expect(a.page.locator('.play-meter__top strong')).toContainText('27');
    // Возврат персонажа и повторное вычёркивание.
    await thor.click();
    await expect(thor).not.toHaveClass(/is-eliminated/);
    await expect(a.page.locator('.play-meter__top strong')).toContainText('28');
    await thor.click();
    await expect(a.page.locator('.play-meter__top strong')).toContainText('27');
    await a.page.waitForTimeout(800);

    // Секрет скрыт по умолчанию; по кнопке показывается.
    const mySecret = a.page.locator('.my-secret');
    await expect(mySecret).toContainText('Секрет скрыт');
    await expect(mySecret).not.toContainText('Человек-паук');
    await mySecret.getByRole('button', { name: /Показать/ }).click();
    await expect(mySecret).toContainText('Человек-паук');
    // На доске B отметки A не отображаются (у каждого своя доска).
    await expect(b.page.locator('.online-grid [data-brawler="mv-thor"]')).not.toHaveClass(/is-eliminated/);

    // Перезагрузка страницы A: сессия, секрет и вычеркнутая карточка восстанавливаются.
    await a.page.reload({ waitUntil: 'domcontentloaded' });
    await expect(a.page.locator('.online-play-screen')).toBeVisible();
    await expect(a.page.locator('.online-grid .brawler-card')).toHaveCount(28);
    await expect(a.page.locator('.online-grid [data-brawler="mv-thor"]')).toHaveClass(/is-eliminated/);
    await expect(a.page.locator('.play-meter__top strong')).toContainText('27');
    // Ждём, пока устройство A полностью вернётся в комнату (индикатор «Переподключаемся…» исчезнет).
    await expect(a.page.locator('.online-topbar .conn-chip')).toHaveCount(0);

    // B нажимает «Я угадал!» и подтверждает.
    await b.page.locator('.play-declare').click();
    await expect(b.page.getByRole('heading', { name: 'Точно угадал?' })).toBeVisible();
    await b.page.getByRole('button', { name: /Да, я угадал!/ }).click();

    await expect(a.page.locator('.online-result-screen')).toBeVisible();
    await expect(b.page.locator('.online-result-screen')).toBeVisible();
    await expect(a.page.locator('.result-title')).toHaveText('Игрок 2 угадал!');
    await expect(b.page.locator('.result-title')).toHaveText('Ты угадал!');
    await expect(a.page.locator('.duel-card')).toHaveCount(2);
    const duelNames = await a.page.locator('.duel-card__card .brawler-card__name').allInnerTexts();
    expect(duelNames.map((t) => t.toLowerCase())).toEqual(['человек-паук', 'железный человек']);
    await expect(b.page.locator('.result-score__pill.is-winner')).toContainText('Игрок 2');
    await expect(a.page.locator('.duel-card__ribbon')).toHaveCount(1);

    // Реванш: оба сразу попадают на выбор новых секретов, раунд 2.
    await a.page.getByRole('button', { name: /^Реванш$/ }).click();
    await expect(a.page.locator('.pick-grid')).toBeVisible();
    await expect(b.page.locator('.pick-grid')).toBeVisible();
    await expect(b.page.locator('.pick-head__kicker')).toContainText('Раунд 2');

    // Гость выходит — у хозяина появляется уведомление, оба возвращаются на главную.
    await b.page.getByRole('button', { name: 'Покинуть комнату' }).click();
    await expect(a.page.locator('.home')).toBeVisible();
    await expect(a.page.locator('.online-banner--notice')).toContainText('Игрок 2 покинул комнату');
    await expect(b.page.locator('.home')).toBeVisible();

    expect(a.errors).toEqual([]);
    expect(b.errors).toEqual([]);
    await a.context.close();
    await b.context.close();
  });

  test('ошибка неверного кода и мобильная доска на двух телефонах', async ({ browser }) => {
    const a = await openWindow(browser, { mobile: true });
    const b = await openWindow(browser, { mobile: true });

    await noHorizontalOverflow(a.page);
    await noHorizontalOverflow(b.page);

    const code = await createRoom(a.page);
    await expect(a.page.locator('.room-code')).toBeVisible();

    // Неверный код показывает понятную ошибку и не пускает в комнату.
    await joinRoom(b.page, 'QQQQ');
    await expect(b.page.locator('.online-banner--error')).toContainText('не найдена');
    await expect(b.page.locator('.home')).toBeVisible();

    // Верный код — оба в лобби; на мобильных нет горизонтальной прокрутки.
    await joinRoom(b.page, code);
    await expect(b.page.locator('.lobby-title')).toHaveText('Оба в сборе!');
    await noHorizontalOverflow(a.page);
    await noHorizontalOverflow(b.page);

    await readyInLobby(a.page);
    await readyInLobby(b.page);

    await expect(a.page.locator('.pick-grid')).toBeVisible();
    await expect(b.page.locator('.pick-grid')).toBeVisible();
    await noHorizontalOverflow(a.page);
    await pickSecret(a.page, 'shelly');
    await expect(a.page.locator('.pick-wait__card')).toBeVisible();
    await pickSecret(b.page, 'colt');

    // У обоих открылась доска; на телефонах видна нижняя панель действий.
    await expect(a.page.locator('.online-play-screen')).toBeVisible();
    await expect(b.page.locator('.online-play-bar')).toBeVisible();
    await expect(b.page.locator('.online-grid .brawler-card')).toHaveCount(32);
    await noHorizontalOverflow(b.page);

    // B вручную вычёркивает Спайка, счётчик меняется.
    const spike = b.page.locator('.online-grid [data-brawler="spike"]');
    await spike.click();
    await expect(spike).toHaveClass(/is-eliminated/);
    await expect(b.page.locator('.play-meter__top strong')).toContainText('31');
    await noHorizontalOverflow(b.page);

    // A нажимает нижнюю кнопку «Я угадал!» и подтверждает.
    await a.page.locator('.online-play-bar').getByRole('button', { name: /Я угадал!/ }).click();
    await expect(a.page.getByRole('heading', { name: 'Точно угадал?' })).toBeVisible();
    await a.page.getByRole('button', { name: /Да, я угадал!/ }).click();

    await expect(a.page.locator('.online-result-screen')).toBeVisible();
    await expect(b.page.locator('.online-result-screen')).toBeVisible();
    await expect(a.page.locator('.result-title')).toHaveText('Ты угадал!');
    await expect(b.page.locator('.result-title')).toHaveText('Игрок 1 угадал!');
    await expect(a.page.locator('.duel-card')).toHaveCount(2);
    await noHorizontalOverflow(a.page);
    await noHorizontalOverflow(b.page);

    expect(a.errors).toEqual([]);
    expect(b.errors).toEqual([]);
    await a.context.close();
    await b.context.close();
  });
});
