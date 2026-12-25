// E2E-проверка облачного транспорта (MQTT-over-WebSocket) на статической сборке.
//
//   node scripts/cloud-check.mjs                # соберёт VITE_TRANSPORT=mqtt, поднимет vite preview :4174 и пройдёт сценарий
//   node scripts/cloud-check.mjs http://...     # прогонит сценарий по уже поднятому стенду (сборка не выполняется)
//
// Для работы скрипта App.tsx должен использовать useRoom из ./online/useRoomTransport.
// Сценарий: создание комнаты → вход гостя → смена вселенной → готовность → выбор секретов →
// play → heartbeat (>8 c) → перезагрузка хоста → перезагрузка гостя → победа гостя → реванш →
// отказ третьему игроку (ROOM_FULL) → уход гостя (notice у хоста) → уход хоста (roomClosed у гостя) →
// вход в несуществующую комнату (таймаут ~8 c и возврат на активный Home).

import { spawn, spawnSync } from 'node:child_process';
import http from 'node:http';
import process from 'node:process';
import { chromium } from '@playwright/test';

const PORT = 4174;
const explicitBase = process.argv[2];
const base = (explicitBase ?? `http://127.0.0.1:${PORT}`).replace(/\/+$/, '');
let preview = null;

function waitForHttp(url, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  return new Promise((resolve, reject) => {
    const attempt = () => {
      const req = http.get(url, (res) => {
        res.resume();
        resolve();
      });
      req.on('error', () => {
        if (Date.now() > deadline) reject(new Error(`сервер ${url} не поднялся`));
        else setTimeout(attempt, 250);
      });
    };
    attempt();
  });
}

function stopPreview() {
  if (!preview) return;
  const child = preview;
  preview = null;
  try {
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      child.kill('SIGTERM');
    }
  } catch {
    // ignore
  }
}

function step(label) {
  console.log(`• ${label}`);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function main() {
  if (!explicitBase) {
    step('Сборка: VITE_TRANSPORT=mqtt npm run build');
    const build = spawnSync('npm run build', {
      shell: true,
      stdio: 'inherit',
      env: { ...process.env, VITE_TRANSPORT: 'mqtt' },
    });
    if (build.status !== 0) throw new Error('сборка упала');

    step(`Статический сервер: vite preview --port ${PORT}`);
    preview = spawn(`npx vite preview --port ${PORT} --strictPort --host 127.0.0.1`, {
      shell: true,
      stdio: 'ignore',
    });
    await waitForHttp(`${base}/`, 25_000);
  }

  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const errors = [];
  const makePage = async (name) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(`${name} pageerror: ${e.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`${name} console: ${msg.text()}`);
    });
    return page;
  };

  const clickEnabled = async (locator, timeout = 15_000) => {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      if (await locator.isEnabled().catch(() => false)) {
        await locator.click();
        return;
      }
      await locator.page().waitForTimeout(100);
    }
    throw new Error(`кнопка так и не стала активной: ${locator}`);
  };

  const waitHomeIdle = (page) =>
    page.waitForFunction(
      () => {
        const input = document.querySelector('#join-code');
        const create = [...document.querySelectorAll('button')].find((b) => /Создать комнату/.test(b.textContent ?? ''));
        return Boolean(input && !input.disabled && create && !create.disabled);
      },
      null,
      { timeout: 8000 },
    );

  const readCode = async (page) => {
    await page.locator('.room-code').waitFor({ timeout: 15_000 });
    return (await page.locator('.room-code').innerText()).replace(/\s+/g, '');
  };

  const host = await makePage('host');
  const guest = await makePage('guest');

  try {
    await host.goto(base, { waitUntil: 'domcontentloaded' });
    await guest.goto(base, { waitUntil: 'domcontentloaded' });

    /* 1. Home без комнаты: MQTT-клиент не создан, кнопки активны. */
    step('Home: кнопки активны, статус connected');
    await host.locator('#join-code').waitFor({ timeout: 15_000 });
    await waitHomeIdle(host);
    await waitHomeIdle(guest);
    assert(
      (await host.evaluate(() => Object.keys(sessionStorage).filter((k) => k.startsWith('kto-ya-cloud')))).length === 0,
      'на Home не должно быть облачной сессии',
    );

    /* 2. Хост создаёт комнату. */
    step('Хост создаёт комнату');
    await clickEnabled(host.getByRole('button', { name: /Создать комнату/i }));
    const code = await readCode(host);
    assert(/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}$/.test(code), `некорректный код комнаты: ${code}`);
    console.log('  код комнаты:', code);
    await host.waitForFunction(() => !document.querySelector('.conn-chip'), null, { timeout: 15_000 });

    /* 3. Гость входит по коду. */
    step('Гость входит в комнату');
    await guest.locator('#join-code').fill(code);
    await clickEnabled(guest.getByRole('button', { name: /Войти в комнату/i }));
    await guest.getByRole('heading', { name: /Оба в сборе!/ }).waitFor({ timeout: 15_000 });
    await host.getByRole('heading', { name: /Оба в сборе!/ }).waitFor({ timeout: 15_000 });
    assert(
      ((await guest.locator('.room-chip strong').innerText()) ?? '').trim() === code,
      'гость видит другой код комнаты',
    );
    assert((await guest.locator('.conn-chip').count()) === 0, 'у гостя не connected после входа');
    assert((await host.locator('.conn-chip').count()) === 0, 'у хоста не connected после входа гостя');

    /* 4. Хост меняет вселенную туда и обратно — state доезжает гостю. */
    step('Хост меняет вселенную (setUniverse) — гость видит новую колоду');
    const tabs = host.locator('.lobby-universe__tabs .universe-tab');
    const tabCount = await tabs.count();
    const activeIndex = await tabs.evaluateAll((els) => els.findIndex((el) => el.classList.contains('is-active')));
    assert(tabCount >= 2 && activeIndex >= 0, 'в лобби нет переключателя вселенных у хоста');
    const otherIndex = activeIndex === 0 ? 1 : 0;
    const originalTitle = (await host.locator('.lobby-universe__title').innerText()).trim();
    const hostTitle = () => host.locator('.lobby-universe__title').innerText().then((t) => t.trim());
    const guestTitle = () => guest.locator('.lobby-universe__title').innerText().then((t) => t.trim());

    await tabs.nth(otherIndex).click();
    await host.waitForFunction(
      (prev) => (document.querySelector('.lobby-universe__title')?.textContent ?? '').trim() !== prev,
      originalTitle,
      { timeout: 10_000 },
    );
    const changedTitle = await hostTitle();
    const waitGuestTitle = (want) =>
      guest.waitForFunction(
        (expected) => (document.querySelector('.lobby-universe__title')?.textContent ?? '').trim() === expected,
        want,
        { timeout: 10_000 },
      );
    await waitGuestTitle(changedTitle);
    console.log('  вселенная:', originalTitle, '→', changedTitle);

    await tabs.nth(activeIndex).click();
    await host.waitForFunction(
      (want) => (document.querySelector('.lobby-universe__title')?.textContent ?? '').trim() === want,
      originalTitle,
      { timeout: 10_000 },
    );
    await waitGuestTitle(originalTitle);
    assert((await guestTitle()) === (await hostTitle()), 'вселенные у игроков разошлись');

    /* 5. Оба готовы → фаза pick. */
    step('Оба нажимают «Я готов» → выбор секретов');
    await clickEnabled(host.getByRole('button', { name: /^Я готов$/ }));
    await clickEnabled(guest.getByRole('button', { name: /^Я готов$/ }));
    await host.locator('.pick-grid').waitFor({ timeout: 10_000 });
    await guest.locator('.pick-grid').waitFor({ timeout: 10_000 });

    /* 6. Выбор секретов → фаза play. */
    step('Выбор секретов (shelly / colt) → игра');
    await host.locator('.pick-grid [data-brawler="shelly"]').click();
    await host.locator('.pick-bar__confirm').click();
    await host.locator('.pick-wait__card').waitFor({ timeout: 10_000 });
    await guest.locator('.pick-grid [data-brawler="colt"]').click();
    await guest.locator('.pick-bar__confirm').click();
    await host.locator('.online-play-screen').waitFor({ timeout: 10_000 });
    await guest.locator('.online-play-screen').waitFor({ timeout: 10_000 });

    /* 7. Heartbeat: спустя >8 c без действий оба всё ещё «в сети». */
    step('Heartbeat: 9 секунд простоя — никто не помечен offline');
    await guest.waitForTimeout(9000);
    assert((await guest.locator('.offline-banner').count()) === 0, 'гость считает хоста офлайн, хотя хост жив (ping/state)');
    assert((await host.locator('.offline-banner').count()) === 0, 'хост считает гостя офлайн, хотя гость жив');

    /* 8. Перезагрузка хоста: комната восстанавливается из sessionStorage. */
    step('Перезагрузка страницы хоста → комната восстанавливается');
    await host.reload({ waitUntil: 'domcontentloaded' });
    await host.locator('.online-play-screen').waitFor({ timeout: 20_000 });
    await host.waitForFunction(() => !document.querySelector('.conn-chip'), null, { timeout: 15_000 });
    await guest.waitForTimeout(3000);
    assert((await guest.locator('.offline-banner').count()) === 0, 'гость видит хоста офлайн после перезагрузки хоста');
    assert((await host.locator('.offline-banner').count()) === 0, 'хост видит гостя офлайн после своей перезагрузки');

    /* 9. Перезагрузка гостя: восстановление сессии и retained state. */
    step('Перезагрузка страницы гостя → восстановление через joinRoom/state');
    await guest.reload({ waitUntil: 'domcontentloaded' });
    await guest.locator('.online-play-screen').waitFor({ timeout: 20_000 });
    await guest.waitForFunction(() => !document.querySelector('.conn-chip'), null, { timeout: 15_000 });
    await host.waitForTimeout(3000);
    assert((await host.locator('.offline-banner').count()) === 0, 'хост видит гостя офлайн после перезагрузки гостя');
    assert((await guest.locator('.offline-banner').count()) === 0, 'гость видит хоста офлайн после своей перезагрузки');

    /* 10. Гость угадал → finished, секреты раскрыты, счёт. */
    step('Гость заявляет победу → оба на экране результата');
    await guest.locator('.play-declare').click();
    await guest.getByRole('heading', { name: 'Точно угадал?' }).waitFor({ timeout: 5000 });
    await guest.getByRole('button', { name: /Да, я угадал!/ }).click();
    await guest.locator('.online-result-screen').waitFor({ timeout: 10_000 });
    await host.locator('.online-result-screen').waitFor({ timeout: 10_000 });
    const guestResult = (await guest.locator('.result-title').innerText()).trim();
    const hostResult = (await host.locator('.result-title').innerText()).trim();
    console.log('  результат: гость —', guestResult, '| хост —', hostResult);
    assert(/Ты угадал/.test(guestResult), `гость не увидел свою победу: ${guestResult}`);
    assert(/Игрок 2/.test(hostResult), `хост не увидел победу гостя: ${hostResult}`);
    const hostSecrets = await host.locator('.duel-card__card .brawler-card__name').allInnerTexts();
    const guestSecrets = await guest.locator('.duel-card__card .brawler-card__name').allInnerTexts();
    assert(hostSecrets.length === 2 && guestSecrets.length === 2, 'секреты раскрыты не обоим игрокам');
    assert(hostSecrets.join('|') === guestSecrets.join('|'), 'игроки видят разные секреты раунда');
    console.log('  раскрытые секреты:', hostSecrets.join(', '));

    /* 11. Реванш → снова pick, раунд 2. */
    step('Реванш → выбор секретов, раунд 2');
    await clickEnabled(host.getByRole('button', { name: /^Реванш$/ }));
    await host.locator('.pick-grid').waitFor({ timeout: 10_000 });
    await guest.locator('.pick-grid').waitFor({ timeout: 10_000 });
    const kicker = (await guest.locator('.pick-head__kicker').innerText()).replace(/\s+/g, ' ').trim();
    console.log('  kicker у гостя:', kicker);
    assert(/2/.test(kicker), `раунд не увеличился: ${kicker}`);

    /* 12. Третий игрок: ROOM_FULL, возврат на активный Home. */
    step('Третий игрок получает ROOM_FULL и остаётся на активном Home');
    const third = await makePage('third');
    await third.goto(base, { waitUntil: 'domcontentloaded' });
    await third.locator('#join-code').waitFor({ timeout: 15_000 });
    await third.locator('#join-code').fill(code);
    await clickEnabled(third.getByRole('button', { name: /Войти в комнату/i }));
    await third.locator('.online-banner--error').waitFor({ timeout: 10_000 });
    const fullError = (await third.locator('.online-banner--error').innerText()).replace(/\s+/g, ' ').trim();
    console.log('  ошибка третьего игрока:', fullError);
    assert(/два игрока/.test(fullError), `неожиданная ошибка ROOM_FULL: ${fullError}`);
    await waitHomeIdle(third);
    assert(
      (await third.evaluate(() => sessionStorage.getItem('kto-ya-cloud-session'))) === null,
      'сессия третьего игрока не очищена после ROOM_FULL',
    );
    await third.context().close();

    /* 13. Гость выходит → хост на Home с notice, комнаты больше нет. */
    step('Гость покидает комнату → у хоста notice «Игрок 2 покинул комнату.»');
    await guest.getByRole('button', { name: 'Покинуть комнату' }).click();
    await guest.locator('.home').waitFor({ timeout: 10_000 });
    await host.locator('.home').waitFor({ timeout: 10_000 });
    await host.locator('.online-banner--notice').waitFor({ timeout: 10_000 });
    const hostNotice = (await host.locator('.online-banner--notice').innerText()).replace(/\s+/g, ' ').trim();
    assert(/Игрок 2 покинул комнату/.test(hostNotice), `неожиданный notice у хоста: ${hostNotice}`);
    assert((await host.locator('.online-banner--error').count()) === 0, 'у хоста ошибка после ухода гостя');
    await waitHomeIdle(host);
    await waitHomeIdle(guest);
    assert((await guest.locator('.online-banner--error').count()) === 0, 'у гостя ошибка после собственного выхода');

    /* 14. Новая комната → хост выходит → гость получает roomClosed. */
    step('Новая комната; хост выходит → у гостя notice «Игрок 1 покинул комнату.»');
    await clickEnabled(host.getByRole('button', { name: /Создать комнату/i }));
    const code2 = await readCode(host);
    console.log('  код второй комнаты:', code2);
    await guest.locator('#join-code').fill(code2);
    await clickEnabled(guest.getByRole('button', { name: /Войти в комнату/i }));
    await guest.getByRole('heading', { name: /Оба в сборе!/ }).waitFor({ timeout: 15_000 });
    await host.getByRole('heading', { name: /Оба в сборе!/ }).waitFor({ timeout: 15_000 });
    await host.getByRole('button', { name: 'Покинуть комнату' }).click();
    await host.locator('.home').waitFor({ timeout: 10_000 });
    await guest.locator('.home').waitFor({ timeout: 10_000 });
    await guest.locator('.online-banner--notice').waitFor({ timeout: 10_000 });
    const guestNotice = (await guest.locator('.online-banner--notice').innerText()).replace(/\s+/g, ' ').trim();
    assert(/Игрок 1 покинул комнату/.test(guestNotice), `неожиданный notice у гостя: ${guestNotice}`);
    assert((await host.locator('.online-banner--error').count()) === 0, 'у хоста ошибка после собственного выхода');
    await waitHomeIdle(host);
    await waitHomeIdle(guest);

    /* 15. Вход в несуществующую комнату → таймаут ~8 c, ошибка, активный Home. */
    step('Вход в несуществующую комнату → таймаут и понятная ошибка');
    await guest.locator('#join-code').fill('ZZZZ');
    const startedAt = Date.now();
    await clickEnabled(guest.getByRole('button', { name: /Войти в комнату/i }));
    await guest.locator('.online-banner--error').waitFor({ timeout: 16_000 });
    const elapsed = Date.now() - startedAt;
    const notFound = (await guest.locator('.online-banner--error').innerText()).replace(/\s+/g, ' ').trim();
    console.log(`  ошибка через ${(elapsed / 1000).toFixed(1)} c:`, notFound);
    assert(/не найдена или создатель не в сети/.test(notFound), `неожиданная ошибка таймаута: ${notFound}`);
    assert(elapsed >= 6000, `слишком быстрый таймаут: ${elapsed} мс`);
    await waitHomeIdle(guest);
    assert(
      (await guest.evaluate(() => sessionStorage.getItem('kto-ya-cloud-session'))) === null,
      'сессия гостя не очищена после таймаута',
    );

    if (errors.length) {
      console.log('\nОшибки в браузере:');
      for (const line of errors) console.log('  -', line);
    }
    assert(errors.length === 0, 'в браузере были ошибки (console.error / pageerror)');
    console.log('\nOK: облачный транспорт отработал полный сценарий.');
  } finally {
    await browser.close().catch(() => {});
  }
}

try {
  await main();
} catch (error) {
  console.error('\nFAIL:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  stopPreview();
}
