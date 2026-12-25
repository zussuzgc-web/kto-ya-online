import { chromium } from '@playwright/test';

const base = process.argv[2] ?? 'http://127.0.0.1:3000';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const errors = [];

async function openPlayer(label) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label} pageerror: ${e}`));
  page.on('console', (m) => {
    if (m.type() === 'error' && !m.text().includes('ERR_INTERNET_DISCONNECTED') && !m.text().includes('WebSocket')) {
      errors.push(`${label} console: ${m.text()}`);
    }
  });
  await page.goto(base, { waitUntil: 'networkidle' });
  return { ctx, page };
}

const a = await openPlayer('A');
await a.page.screenshot({ path: 'screenshots/offline-home.png', fullPage: false });

// После загрузки страницы отключаем интернет — режим Discord должен работать полностью офлайн.
await a.ctx.setOffline(true);
await a.page.getByRole('button', { name: /Играть без подключения/i }).click();
await a.page.locator('.pick-grid').waitFor();
console.log('A pick cards:', await a.page.locator('.pick-grid .brawler-card').count());
await a.page.waitForTimeout(600);
await a.page.screenshot({ path: 'screenshots/offline-pick.png', fullPage: false });
await a.page.locator('.pick-grid [data-brawler="shelly"]').click();
await a.page.locator('.pick-bar__confirm').click();
await a.page.locator('.offline-play-screen').waitFor();
console.log('A board title:', await a.page.locator('.play-title').innerText());
console.log('A secret hidden initially:', await a.page.locator('.my-secret').innerText());
await a.page.waitForTimeout(700);
await a.page.screenshot({ path: 'screenshots/offline-board.png', fullPage: false });

const spike = a.page.locator('.online-grid [data-brawler="spike"]');
await spike.click();
await a.page.waitForTimeout(200);
await a.page.screenshot({ path: 'screenshots/offline-eliminate.png', fullPage: false });
await a.page.waitForTimeout(850);
console.log('A remaining after eliminate:', await a.page.locator('.play-meter__top strong').innerText());
console.log('A spike class:', await spike.getAttribute('class'));
await a.page.locator('.my-secret').getByRole('button', { name: /Показать/ }).click();
console.log('A secret shown:', (await a.page.locator('.my-secret').innerText()).replace(/\n/g, ' | '));
await a.ctx.setOffline(false);

// Перезагрузка сохраняет секрет, раунд и отметки.
await a.page.reload({ waitUntil: 'networkidle' });
await a.page.locator('.offline-play-screen').waitFor();
console.log('A after reload count:', await a.page.locator('.play-meter__top strong').innerText());
console.log('A after reload spike eliminated:', /is-eliminated/.test(await a.page.locator('.online-grid [data-brawler="spike"]').getAttribute('class')));

// Второй игрок независимо заходит в свою вселенную (Marvel) — никакой комнаты и связи с A.
const b = await openPlayer('B');
await b.page.locator('.universe-tab').filter({ hasText: 'Marvel' }).first().click();
await b.page.waitForTimeout(300);
await b.page.getByRole('button', { name: /Играть без подключения/i }).click();
await b.page.locator('.pick-grid').waitFor();
console.log('B pick cards (Marvel):', await b.page.locator('.pick-grid .brawler-card').count());
await b.page.locator('.pick-grid [data-brawler="mv-spider-man"]').click();
await b.page.locator('.pick-bar__confirm').click();
await b.page.locator('.offline-play-screen').waitFor();
console.log('B board cards:', await b.page.locator('.online-grid .brawler-card').count());
await b.page.waitForTimeout(700);
await b.page.screenshot({ path: 'screenshots/offline-board-marvel.png', fullPage: false });
await b.page.locator('.online-grid [data-brawler="mv-thor"]').click();
console.log('B count after eliminate:', await b.page.locator('.play-meter__top strong').innerText());
console.log('A still has spike eliminated and count 31:', await a.page.locator('.play-meter__top strong').innerText());

// Новый раунд: подтверждение, сброс секрета и доски, возврат к выбору.
await a.page.locator('.play-declare').click();
await a.page.getByRole('heading', { name: 'Начать новый раунд?' }).waitFor();
await a.page.screenshot({ path: 'screenshots/offline-new-round-modal.png', fullPage: false });
await a.page.getByRole('button', { name: /Да, новый раунд/ }).click();
await a.page.locator('.pick-grid').waitFor();
console.log('A new round header:', await a.page.locator('.pick-head__kicker').innerText());
await a.page.locator('.pick-grid [data-brawler="colt"]').click();
await a.page.locator('.pick-bar__confirm').click();
await a.page.locator('.offline-play-screen').waitFor();
console.log('A new round remaining (should be 32):', await a.page.locator('.play-meter__top strong').innerText());
console.log('A new secret:', (await a.page.locator('.my-secret').innerText()).replace(/\n/g, ' | '));
await a.page.screenshot({ path: 'screenshots/offline-board-round2.png', fullPage: false });

// Выход в меню.
await a.page.getByRole('button', { name: 'Выйти в меню' }).click();
await a.page.locator('.home').waitFor();
console.log('A exited to home, title:', await a.page.locator('#hero-title').innerText());

console.log('errors:', errors);
await browser.close();
