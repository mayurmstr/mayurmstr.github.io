import { expect, test, type Page } from '@playwright/test';

const SECTIONS = ['services', 'work', 'process', 'about', 'faq', 'contact'];
const FORBIDDEN = [
  'Krista',
  'Qualys',
  'UFO Moviez',
  'Agentic Browser',
  '8657904701',
  'enterprise customers',
  '70%',
  'resume.pdf',
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  return errors;
}

test('loads, hydrates without console errors and renders every section', async ({ page }) => {
  const errors = collectErrors(page);
  const apiCalls: string[] = [];
  page.on('request', (r) => {
    if (r.url().includes('api.github.com')) apiCalls.push(r.url());
  });
  await page.goto('/');
  await expect(page).toHaveTitle(/Software Mistry/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Software, built end to end — and proven to work.',
  );
  for (const id of SECTIONS) await expect(page.locator(`section#${id}`)).toBeAttached();
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
  expect(apiCalls).toEqual([]);
});

test('serves full content as static HTML for crawlers', async ({ request }) => {
  const html = await (await request.get('/')).text();
  for (const id of SECTIONS) expect(html).toContain(`id="${id}-title"`);
  expect(html).toContain('"@type":"FAQPage"');
  expect(html).toContain('<link rel="canonical"');
  for (const f of FORBIDDEN) expect(html.toLowerCase()).not.toContain(f.toLowerCase());
});

test('publishes robots.txt, sitemap.xml and llms.txt', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('User-agent: GPTBot');
  expect(robots).toMatch(/Sitemap: https?:\/\/\S+\/sitemap\.xml/);
  expect((await request.get('/sitemap.xml')).ok()).toBe(true);
  const llms = await (await request.get('/llms.txt')).text();
  expect(llms.startsWith('# Software Mistry')).toBe(true);
  // The resume is no longer published (vite preview answers unknown paths with the SPA page).
  const pdf = await request.get('/assets/Mayur_Mistry_Resume.pdf');
  expect(pdf.headers()['content-type'] ?? '').not.toContain('pdf');
});

test('rendered text has no forbidden strings', async ({ page }) => {
  await page.goto('/');
  const text = (await page.content()).toLowerCase();
  for (const f of FORBIDDEN) expect(text).not.toContain(f.toLowerCase());
});

test('has no horizontal overflow', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('FAQ items expand and collapse', async ({ page }) => {
  await page.goto('/#faq');
  const item = page.locator('#faq details').nth(3);
  await expect(item).not.toHaveAttribute('open');
  await item.locator('summary').click();
  await expect(item).toHaveAttribute('open', '');
  await expect(item.locator('p')).toBeVisible();
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('disables the hero fade', async ({ page }) => {
    await page.goto('/');
    const animation = await page
      .locator('.hero .container')
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(animation).toBe('none');
  });
});

test.describe('desktop navigation', () => {
  test.skip(({ isMobile }) => isMobile, 'desktop nav only');

  test('nav links scroll to their section and mark it current', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    for (const [label, id] of [
      ['Services', 'services'],
      ['About', 'about'],
      ['FAQ', 'faq'],
    ] as const) {
      await nav.getByRole('link', { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`section#${id}-title, #${id}-title`)).toBeInViewport();
      await expect(nav.getByRole('link', { name: label, exact: true })).toHaveAttribute(
        'aria-current',
        'location',
      );
    }
  });
});

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'mobile only');

  test('opens, navigates and closes', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await expect(nav.getByRole('link', { name: 'Process' })).toBeHidden();
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await nav.getByRole('link', { name: 'Process' }).click();
    await expect(page).toHaveURL(/#process$/);
    await expect(nav.getByRole('link', { name: 'Process' })).toBeHidden();
    await expect(page.locator('#process-title')).toBeInViewport();

    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });
});
