import { expect, test } from '@playwright/test';
import { pages } from '../src/data/pages.ts';

for (const { path, title } of pages) {
  test(`${path} is static, loads cleanly and fits the screen`, async ({ page, request }) => {
    const html = await (await request.get(path)).text();
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html).toMatch(new RegExp(`rel="canonical" href="https?://[^/"]+${path}"`));
    expect(html).toContain('<h1 id="hero-title">');

    const errors: string[] = [];
    const thirdParty: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('request', (r) => {
      if (!/^(http:\/\/localhost|data:)/.test(r.url())) thirdParty.push(r.url());
    });
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
    // The privacy policy promises this.
    expect(thirdParty).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('unknown addresses are a 404', async ({ request }) => {
  expect((await request.get('/no-such-page/')).status()).toBe(404);
  expect(await (await request.get('/404.html')).text()).toContain('We could not find that page');
});

test('publishes robots.txt, sitemap.xml and llms.txt', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toMatch(/Sitemap: \S+\/sitemap\.xml/);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(pages.length);
  expect((await (await request.get('/llms.txt')).text()).startsWith('# Software Mistry')).toBe(
    true,
  );
});

test('FAQ items expand', async ({ page }) => {
  await page.goto('/contact/');
  const item = page.locator('#faq details').nth(3);
  await expect(item).not.toHaveAttribute('open');
  await item.locator('summary').click();
  await expect(item.locator('p')).toBeVisible();
});

test('reduced motion disables the hero fade', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const hero = page.locator('.hero .container');
  expect(await hero.evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
});

test('services menu opens a service page and closes with Escape', async ({ page, isMobile }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
  const toggle = nav.getByRole('button', { name: 'Show all services' });
  const link = nav.getByRole('link', { name: 'AI agent validation' });
  await expect(link).toBeHidden();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(link).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(link).toBeHidden();
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Enter');
  await link.click();
  await expect(page).toHaveURL(/\/services\/ai-agent-validation\/$/);
});

test('mobile menu opens, navigates and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link', { name: 'About' })).toBeHidden();
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  await page.getByRole('button', { name: 'Open menu' }).click();
  await nav.getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/about\/$/);
});
