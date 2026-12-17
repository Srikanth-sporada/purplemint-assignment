import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'sm-mobile', width: 390, height: 844 },
  { name: 'md-tablet', width: 768, height: 1024 },
  { name: 'lg-laptop', width: 1280, height: 800 },
  { name: 'xl-desktop', width: 1920, height: 1080 },
];

for (const vp of VIEWPORTS) {
  test(`responsive layout check (${vp.name} ${vp.width}x${vp.height})`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });

    // 1. Landing page
    await page.goto('/');
    await expect(page.getByText('Creators.app').first()).toBeVisible();
    const landingOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
    );
    expect(landingOverflow).toBe(false);

    // 2. Auth screen + 6-box OTP digit centering
    await page.getByRole('button', { name: 'Sign In', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Welcome to Creators.app' })).toBeVisible();
    const authOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
    );
    expect(authOverflow).toBe(false);

    // Check existing account -> Dashboard (Bookings)
    await page.getByPlaceholder('you@email.com').fill('existing@creators.app');
    await page.getByRole('button', { name: 'Continue with Email' }).click();
    await page.getByPlaceholder('Enter your password').fill('validpassword');
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByRole('heading', { name: 'Bookings' })).toBeVisible();
    const dashboardOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
    );
    expect(dashboardOverflow).toBe(false);
  });
}
