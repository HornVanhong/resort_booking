import { expect, test } from '@playwright/test';

test('three demo account shortcuts open the corresponding dashboards', async ({ page }) => {
  await page.goto('/en/account/login');
  await page.getByRole('button', { name: 'Resort owner demo' }).click();
  await expect(page).toHaveURL(/\/en\/owner$/);
  await page.getByRole('button', { name: 'Sign out of demo' }).click();
  await page.getByRole('button', { name: 'Platform admin demo' }).click();
  await expect(page).toHaveURL(/\/en\/admin$/);
  await page.getByRole('button', { name: 'Sign out of demo' }).click();
  await page.getByRole('button', { name: 'Customer demo' }).click();
  await expect(page).toHaveURL(/\/en\/account$/);
  await page.reload();
  await expect(page).toHaveURL(/\/en\/account$/);
});

test('demo role gate redirects an unsigned visitor to the local login', async ({ page }) => {
  await page.goto('/en/admin/users');
  await expect(page).toHaveURL(/\/en\/account\/login\?returnUrl=/);
});

test('owner resort is submitted, admin approves it, and customer sees it', async ({ page }) => {
  const name = `Demo River Stay ${Date.now()}`;
  await page.goto('/en/account/login');
  await page.getByRole('button', { name: 'Resort owner demo' }).click();
  await page.goto('/en/owner/resorts/new');
  await page.getByLabel('Resort name').fill(name);
  await page.getByLabel('Room name').fill('River Garden Room');
  await page.getByLabel('Illustrative nightly USD').fill('149');
  await page.getByRole('button', { name: 'Preview changes' }).click();
  await page.getByRole('button', { name: 'Sign out of demo' }).click();
  await page.getByRole('button', { name: 'Platform admin demo' }).click();
  await page.goto('/en/admin/resorts/review');
  await expect(page.getByText(name)).toBeVisible();
  const row = page.locator('article.record-row').filter({ hasText: name });
  await row.getByRole('button', { name: 'Preview approve' }).click();
  await page.getByRole('button', { name: 'Sign out of demo' }).click();
  await page.getByRole('button', { name: 'Resort owner demo' }).click();
  await expect(page.getByText(name)).toBeVisible();
  await page.goto('/en/resorts');
  // New resorts are appended after the approved fixture order and may be on a later six-card page.
  await expect(page.getByText('13 sample stays')).toBeVisible();
  await page.getByRole('button', { name: '3', exact: true }).click();
  const slug = (await page.locator('article').filter({ hasText: name }).locator('a.resort-title-link').getAttribute('href'))?.split('/').at(-1);
  expect(slug).toBeTruthy();
  await expect(page.locator(`a.resort-title-link[href$="/${slug}"]`)).toBeVisible();
});

test('simulated booking, cancellation, and refresh keep the shared records', async ({ page }) => {
  await page.goto('/en/account/login');
  await page.getByRole('button', { name: 'Customer demo' }).click();
  await page.goto('/en/resorts/song-saa');
  await page.getByRole('button', { name: 'Select room' }).first().click();
  await page.getByRole('button', { name: 'Continue to booking preview' }).click();
  await page.getByLabel('Full name').fill('Demo Customer');
  await page.getByLabel('Email').fill('customer@resortescape.demo');
  await page.getByLabel('Phone').fill('+85512345678');
  await page.getByRole('button', { name: 'Review sample' }).click();
  await page.getByLabel(/I understand this is a prototype/).check();
  await page.getByRole('button', { name: 'Simulate confirmation' }).click();
  await expect(page.getByText(/SAMPLE-RBC-/)).toBeVisible();
  const reference = await page.locator('strong').filter({ hasText: /SAMPLE-RBC-/ }).innerText();
  await page.goto('/en/account/bookings');
  await expect(page.getByText(reference)).toBeVisible();
  await page.reload();
  await expect(page.getByText(reference)).toBeVisible();

  await page.getByRole('button', { name: 'Sign out of demo' }).click();
  await page.getByRole('button', { name: 'Resort owner demo' }).click();
  await page.goto('/en/owner/bookings');
  await expect(page.getByText(reference)).toBeVisible();
  await page.getByRole('button', { name: 'Sign out of demo' }).click();
  await page.getByRole('button', { name: 'Platform admin demo' }).click();
  await page.goto('/en/admin/bookings');
  await expect(page.getByText(reference)).toBeVisible();

  await page.getByRole('button', { name: 'Sign out of demo' }).click();
  await page.getByRole('button', { name: 'Customer demo' }).click();
  await expect(page).toHaveURL(/\/en\/account$/);
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('resortescape.demo-state') ?? '{}').session?.role)).toBe('customer');
  await page.goto('/en/account/bookings');
  const bookingRow = page.locator('article.record-row').filter({ hasText: reference });
  await bookingRow.getByRole('link', { name: 'Open sample' }).click();
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Cancel sample booking' }).click();
  await expect(page.getByRole('status').getByText(/sample booking cancelled/i)).toBeVisible();
  const reservation = await page.evaluate((ref) => {
    const state = JSON.parse(localStorage.getItem('resortescape.demo-state') ?? '{}');
    return state.inventoryReservations?.find((item: { bookingReference: string }) => item.bookingReference === ref)?.status;
  }, reference);
  expect(reservation).toBe('released');
});

test('reset demo data confirms before clearing local prototype state', async ({ page }) => {
  await page.goto('/en/account/login');
  await page.getByRole('button', { name: 'Customer demo' }).click();
  await page.evaluate(() => localStorage.setItem('resortescape.demo-state', JSON.stringify({ version: 1, saved: ['fixture'], bookings: [] })));
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Reset demo data' }).click();
  await expect(page).toHaveURL(/\/en\/account\/login/);
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('resortescape.demo-state') ?? '{}').session)).toBeNull();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('resortescape.demo-state') ?? '{}').saved)).toEqual([]);
});

test('owner room types, sample price, and inventory persist against the selected resort', async ({ page }) => {
  await page.goto('/en/account/login');
  await page.getByRole('button', { name: 'Resort owner demo' }).click();
  await page.goto('/en/owner/rooms');
  await page.getByLabel('Resorts').selectOption('song-saa');
  await page.getByRole('button', { name: 'Add room type' }).click();
  await page.getByLabel('Room name').fill('Demo Family Terrace');
  await page.getByLabel('Illustrative nightly USD').fill('199');
  await page.getByLabel('Sample maximum guests').fill('4');
  await page.getByLabel('Sample rooms available').fill('5');
  await page.getByRole('button', { name: 'Preview changes' }).last().click();
  await expect.poll(() => page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem('resortescape.demo-state') ?? '{}');
    const resort = state.resorts?.find((item: { slug: string }) => item.slug === 'song-saa');
    const saved = resort?.roomSamples?.find((item: { name: { en: string } }) => item.name.en === 'Demo Family Terrace');
    return saved ? state.roomInventory?.[saved.id] : undefined;
  })).toBe(5);
  const room = await page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem('resortescape.demo-state') ?? '{}');
    const resort = state.resorts?.find((item: { slug: string }) => item.slug === 'song-saa');
    const saved = resort?.roomSamples?.find((item: { name: { en: string } }) => item.name.en === 'Demo Family Terrace');
    return saved ? { id: saved.id, price: saved.sampleNightlyUsd, capacity: saved.maxGuests, inventory: state.roomInventory?.[saved.id], status: resort.status } : null;
  });
  expect(room).toEqual(expect.objectContaining({ price: 199, capacity: 4, inventory: 5, status: 'PENDING_APPROVAL' }));
  await page.reload();
  await expect(page.getByLabel('Room name')).toHaveValue('Demo Family Terrace');
});
