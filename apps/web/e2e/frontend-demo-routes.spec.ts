import { expect, test } from '@playwright/test';

const portalRoles = {
  customer: { login: 'Customer demo', routes: ['account', 'account/bookings', 'account/favorites', 'account/profile', 'account/settings', 'account/register', 'account/forgot-password', 'account/reset-password'] },
  owner: { login: 'Resort owner demo', routes: ['owner', 'owner/resorts', 'owner/resorts/new', 'owner/resorts/song-saa/edit', 'owner/rooms', 'owner/availability', 'owner/pricing', 'owner/bookings', 'owner/analytics', 'owner/settings'] },
  admin: { login: 'Platform admin demo', routes: ['admin', 'admin/resorts/review', 'admin/resorts', 'admin/users', 'admin/bookings', 'admin/bookings/SAMPLE-RBC-2026-0014', 'admin/reports', 'admin/categories', 'admin/activity', 'admin/settings'] },
} as const;

test('public and protected prototype routes render in the current locale', async ({ page }) => {
  const locale = test.info().project.name === 'km' ? 'km' : 'en';
  const customerDemo = locale === 'en' ? portalRoles.customer.login : 'គណនីភ្ញៀវសាកល្បង';
  const ownerDemo = locale === 'en' ? portalRoles.owner.login : 'គណនីម្ចាស់រីសតសាកល្បង';
  const adminDemo = locale === 'en' ? portalRoles.admin.login : 'គណនីអ្នកគ្រប់គ្រងវេទិកាសាកល្បង';

  for (const path of ['', 'resorts', 'resorts/song-saa', 'bookings/new', 'bookings/preview/SAMPLE-RBC-2026-0014', 'terms', 'privacy', 'bookings', 'cancel', 'how', 'faq', 'auth/login', 'auth/register']) {
    await page.goto(`/${locale}/${path}`);
    await expect(page.locator('main').first()).toBeVisible();
  }

  const localizedRoles = [
    { login: customerDemo, routes: portalRoles.customer.routes },
    { login: ownerDemo, routes: portalRoles.owner.routes },
    { login: adminDemo, routes: portalRoles.admin.routes },
  ];
  for (const role of localizedRoles) {
    await page.goto(`/${locale}/account/login`);
    await page.getByRole('button', { name: role.login }).click();
    for (const route of role.routes) {
      await page.goto(`/${locale}/${route}`);
      await expect(page.locator('main').first()).toBeVisible();
      await expect(page).toHaveURL(new RegExp(`/${locale}/${route.replaceAll('/', '\\/')}`));
    }
  }
});

test('portal sidebar opens on mobile and closes after navigation', async ({ page }) => {
  const locale = test.info().project.name === 'km' ? 'km' : 'en';
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/${locale}/account/login`);
  const shortcut = locale === 'en' ? 'Customer demo' : 'គណនីភ្ញៀវសាកល្បង';
  await page.getByRole('button', { name: shortcut }).click();
  const trigger = page.locator('[data-slot="sidebar-trigger"]');
  await trigger.click();
  await expect(page.locator('[data-slot="sidebar-wrapper"]')).toHaveAttribute('data-open-mobile', 'true');
  await page.locator('rb-sidebar-content a[href$="/account/bookings"]').click();
  await expect(page).toHaveURL(new RegExp(`/${locale}/account/bookings$`));
  await expect(page.locator('[data-slot="sidebar-wrapper"]')).toHaveAttribute('data-open-mobile', 'false');
});

test('collapsed desktop sidebar keeps navigation labels inside the icon rail', async ({ page }) => {
  const locale = test.info().project.name === 'km' ? 'km' : 'en';
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`/${locale}/account/login`);
  await page.getByRole('button', { name: locale === 'en' ? 'Customer demo' : 'គណនីភ្ញៀវសាកល្បង' }).click();
  const sidebar = page.locator('[data-slot="sidebar"]');
  const trigger = page.locator('[data-slot="sidebar-trigger"]');
  if (await sidebar.getAttribute('data-collapsible') !== 'icon') await trigger.click();
  await expect(sidebar).toHaveAttribute('data-collapsible', 'icon');
  await expect(page.locator('.rb-sidebar-menu-label').first()).toBeHidden();
  await expect.poll(() => page.locator('[data-slot="sidebar-container"]').evaluate((element) => Number.parseFloat(getComputedStyle(element).width))).toBeLessThan(100);
  await expect(page.locator('.sb-workspace-copy')).toBeHidden();
  await expect(page.locator('.role-tabs-vertical')).toBeHidden();
});

test('owner room editor presents a live compact summary', async ({ page }) => {
  const locale = test.info().project.name === 'km' ? 'km' : 'en';
  await page.goto(`/${locale}/account/login`);
  await page.getByRole('button', { name: locale === 'en' ? 'Resort owner demo' : 'គណនីម្ចាស់រីសតសាកល្បង' }).click();
  await page.goto(`/${locale}/owner/rooms`);
  await expect(page.locator('.owner-room-editor')).toBeVisible();
  await expect(page.locator('.owner-room-summary')).toBeVisible();
  const nameInput = page.locator('.owner-room-fields .room-field-name input');
  await nameInput.fill('Canopy room sample');
  await expect(page.locator('.owner-room-summary h3')).toHaveText('Canopy room sample');
});

test('availability calendar shows a localized month and persists date toggles', async ({ page }) => {
  const locale = test.info().project.name === 'km' ? 'km' : 'en';
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/${locale}/account/login`);
  await page.getByRole('button', { name: locale === 'en' ? 'Resort owner demo' : 'គណនីម្ចាស់រីសតសាកល្បង' }).click();
  await page.goto(`/${locale}/owner/availability`);
  const calendar = page.locator('.availability-calendar-card');
  await expect(calendar).toBeVisible();
  await expect(calendar.locator('.calendar-day')).toHaveCount(42);
  await expect(calendar.locator('.calendar-weekdays')).toContainText(locale === 'km' ? 'អា' : 'Sun');
  if (locale === 'km') await expect(calendar.locator('.calendar-month-nav h4')).not.toContainText('January');
  const month = calendar.locator('.calendar-month-nav h4');
  const firstMonth = await month.textContent();
  await calendar.locator('.calendar-month-button').last().click();
  await expect(month).not.toHaveText(firstMonth ?? '');

  const dateButton = calendar.locator('.calendar-day:not(:disabled)').first();
  const date = await dateButton.getAttribute('data-date');
  const before = await dateButton.getAttribute('aria-pressed');
  page.once('dialog', (dialog) => dialog.accept());
  await dateButton.click();
  await expect(dateButton).toHaveAttribute('aria-pressed', before === 'true' ? 'false' : 'true');
  await page.reload();
  await expect(page.locator(`.calendar-day[data-date="${date}"]`)).toHaveAttribute('aria-pressed', before === 'true' ? 'false' : 'true');
});

test('owner pricing editor and sample rate summary stay connected', async ({ page }) => {
  const locale = test.info().project.name === 'km' ? 'km' : 'en';
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/${locale}/account/login`);
  await page.getByRole('button', { name: locale === 'en' ? 'Resort owner demo' : 'គណនីម្ចាស់រីសតសាកល្បង' }).click();
  await page.goto(`/${locale}/owner/pricing`);
  await expect(page.locator('.owner-pricing-editor')).toBeVisible();
  await expect(page.locator('.owner-pricing-summary')).toBeVisible();
  const rate = page.locator('.owner-pricing-editor .currency-input input');
  await rate.fill('310');
  await expect(page.locator('.owner-pricing-summary .owner-room-summary-price strong')).toContainText('310');
  await page.locator('.owner-pricing-actions .pill.primary').click();
  await expect(page.locator('.portal-toast')).toBeVisible();
});
