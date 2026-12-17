import { expect, test } from '@playwright/test';

async function signInAsExistingCreator(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await page.getByPlaceholder('you@email.com').fill('existing@creators.app');
  await page.getByRole('button', { name: 'Continue with Email' }).click();
  await page.getByPlaceholder('Enter your password').fill('validpassword');
  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(page.getByText('NEEDS YOUR RESPONSE')).toBeVisible();
}

test.describe('Bookings, Calls & Availability Flows (Figma C1–C51)', () => {
  test('calls flow: side panel, decline with refund, brands toggle, and call notifications', async ({ page }) => {
    await signInAsExistingCreator(page);

    // C23: View details side panel
    await page.getByRole('button', { name: 'View details' }).first().click();
    await expect(page.getByText('Message from Priya')).toBeVisible();
    await expect(page.getByText(/Held safely until you accept/i)).toBeVisible();

    // C36 -> C32: Decline & refund Priya Sharma
    await page.getByRole('button', { name: 'Decline' }).first().click();
    await expect(page.getByRole('heading', { name: /Decline Priya Sharma/i })).toBeVisible();
    await page.getByRole('button', { name: 'Decline & Refund' }).click();
    await expect(page.getByText(/Priya Sharma was notified and refunded/i)).toBeVisible();

    // Brands | Fans toggle
    await page.getByText('Brands', { exact: true }).click();
    await expect(page.getByText('Nike India', { exact: true })).toBeVisible();
    await page.getByText('Fans', { exact: true }).click();

    // C48 / C51 & C50 / C51b global call notifications
    await page.getByRole('button', { name: '10 min before' }).click();
    await expect(page.getByText(/starts in 10 minutes/i)).toBeVisible();

    await page.getByRole('button', { name: 'Call started' }).click();
    await expect(page.getByText(/video call with Ananya Verma has started/i)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Join now' }).first()).toBeVisible();

    // Past calls view
    await page.getByRole('button', { name: 'Past calls' }).click();
    await expect(page.getByText('PAST & DECLINED CALLS')).toBeVisible();
    await expect(page.getByText('Meera Joshi')).toBeVisible();
  });

  test('availability flow: add hours, unavailable days, unsaved changes guard, and save', async ({ page }) => {
    await signInAsExistingCreator(page);

    await page.getByRole('button', { name: 'Availability & pricing', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Weekly hours' })).toBeVisible();

    // C25: + Add hours inline edit on Friday
    const addButtons = page.getByRole('button', { name: 'Add hours' });
    await addButtons.nth(4).click();
    await page.getByRole('button', { name: 'Add', exact: true }).click();

    // C27: Add unavailable days modal
    await page.getByRole('button', { name: 'Add days' }).click();
    await expect(page.getByRole('heading', { name: 'Add unavailable days' })).toBeVisible();
    await page.getByLabel(/Date or range/i).fill('Nov 2, 2026');
    await page.getByRole('button', { name: 'Add dates' }).click();
    await expect(page.getByText('Nov 2, 2026')).toBeVisible();

    // C42: Unsaved changes guard when switching tabs
    await page.getByRole('button', { name: 'Calls', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Unsaved changes' })).toBeVisible();
    await page.getByRole('button', { name: 'Keep editing' }).click();

    // C40 / C40b: Save changes
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByText('Changes saved').first()).toBeVisible();
  });
});
