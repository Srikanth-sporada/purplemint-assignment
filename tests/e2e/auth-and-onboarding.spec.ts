import { expect, test } from '@playwright/test';

test.describe('Creator Registration & Login Flow (Figma 01)', () => {
  test('new creator full onboarding flow with validation states', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Creators.app').first()).toBeVisible();

    await page.getByRole('button', { name: 'Join as a Creator' }).click();
    await expect(page.getByRole('heading', { name: 'Welcome to Creators.app' })).toBeVisible();

    // 3a: Invalid email error
    const emailInput = page.getByPlaceholder('you@email.com');
    await emailInput.fill('not-an-email');
    await page.getByRole('button', { name: 'Continue with Email' }).click();
    await expect(page.getByText(/valid email address/i).first()).toBeVisible();

    // 3a: Toggle to mobile number and back
    await page.getByRole('button', { name: 'Use Mobile Number' }).click();
    await expect(page.getByPlaceholder('+91 98765 43210')).toBeVisible();
    await page.getByRole('button', { name: 'Use Email' }).click();

    // 3a -> 3c: Valid new email
    await page.getByPlaceholder('you@email.com').fill('aanya.new@creators.app');
    await page.getByRole('button', { name: 'Continue with Email' }).click();
    await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();

    // 3c: Weak password error
    await page.getByLabel('Password').fill('weak');
    await page.getByRole('button', { name: 'Create Account' }).click();
    await expect(page.getByText(/Password is too weak/i).first()).toBeVisible();

    // 3c -> 3e: Strong password
    await page.getByLabel('Password').fill('StrongPass123!');
    await page.getByRole('button', { name: 'Create Account' }).click();
    await expect(page.getByRole('heading', { name: 'Enter verification code' })).toBeVisible();

    // 3e: 6-box OTP Verification — Incorrect OTP error
    for (let i = 1; i <= 6; i++) {
      await page.getByRole('textbox', { name: `Digit ${i}` }).fill('0');
    }
    await page.getByRole('button', { name: 'Verify' }).click();
    await expect(page.getByText(/Incorrect verification code/i).first()).toBeVisible();

    // 3e -> 3f: Valid 6-digit OTP (supports paste/typing)
    const validDigits = ['1', '2', '3', '4', '5', '6'];
    for (let i = 0; i < 6; i++) {
      await page.getByRole('textbox', { name: `Digit ${i + 1}` }).fill(validDigits[i]);
    }
    await page.getByRole('button', { name: 'Verify' }).click();
    await expect(page.getByRole('heading', { name: 'Complete your profile' })).toBeVisible();

    // 3f: Empty state -> Continue disabled
    await expect(page.getByRole('button', { name: 'Continue' })).toBeDisabled();

    // 3f: Fill First Name, Last Name, and test Username taken error
    await page.getByLabel('First Name').fill('Aanya');
    await page.getByLabel('Last Name').fill('Kapoor');
    await page.getByLabel('Username').fill('taken');
    await expect(page.getByText(/already taken/i).first()).toBeVisible();

    // 3f -> 3g: Valid username
    await page.getByLabel('Username').fill('aanyayoga');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('heading', { name: "Here's your website" })).toBeVisible();
    await expect(page.getByText('creators.app/aanyayoga')).toBeVisible();

    // 3g: Customize theme & launch
    await page.getByText('PurpleMint').click();
    await expect(page.getByText('Theme: purple')).toBeVisible();
    await page.getByRole('button', { name: 'Launch Website & Open Dashboard' }).click();

    // Lands on Bookings Getting Started (C0)
    await expect(page.getByRole('heading', { name: 'Bookings' })).toBeVisible();
    await expect(page.getByText('GET STARTED · 2 STEPS + 1 OPTIONAL')).toBeVisible();
    await expect(page.getByText('0 of 2 done')).toBeVisible();
    await page.getByRole('button', { name: 'Set up bookings' }).click();
    await expect(page.getByRole('heading', { name: 'Weekly hours' })).toBeVisible();
  });

  test('returning creator skips 3f and 3g and supports password recovery', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Sign In', exact: true }).click();

    await page.getByPlaceholder('you@email.com').fill('existing@creators.app');
    await page.getByRole('button', { name: 'Continue with Email' }).click();
    await expect(page.getByRole('heading', { name: 'Enter your password' })).toBeVisible();

    // Wrong password error
    await page.getByPlaceholder('Enter your password').fill('wrong');
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByText(/Incorrect password/i).first()).toBeVisible();

    // Password recovery flow (3b-recovery-1 -> 3b-recovery-2)
    await page.getByRole('button', { name: 'Forgot password?' }).click();
    await expect(page.getByRole('heading', { name: 'Reset your password' })).toBeVisible();
    await page.getByRole('button', { name: 'Send Reset Link' }).click();
    await expect(page.getByRole('heading', { name: 'Check your inbox' })).toBeVisible();
    await page.getByRole('button', { name: 'Back to Sign In', exact: true }).click();

    // Valid password -> straight to Bookings Calls (C1)
    await page.getByPlaceholder('Enter your password').fill('validpassword');
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByText('NEEDS YOUR RESPONSE')).toBeVisible();
    await expect(page.getByText('Priya Sharma')).toBeVisible();
  });
});
