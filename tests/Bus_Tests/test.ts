import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('/');
  await page.locator('#homepagemenuUL').getByRole('link', { name: 'Bus' }).click();
  await page.getByRole('textbox', { name: 'From' }).click();
  await page.getByRole('textbox', { name: 'From' }).fill('Hyderabad');
  await page.locator('#one-way').getByText('Hyderabad', { exact: true }).click();
  await page.getByRole('textbox', { name: 'To' }).click();
  await page.getByRole('textbox', { name: 'To' }).fill('Bengaluru');
  await page.locator('#desNav').getByText('Bengaluru', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Date' }).click();
  await page.getByRole('link', { name: '18' }).click();
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('checkbox', { name: 'AC AC' }).check();
  await page.getByText('Sleeper', { exact: true }).click();
  await page.locator('.card').first().click();
  await page.getByText('Select Seats').first().click();
  await page.locator('#showseat658b0').click();
  await page.locator('.sts').click();
  await page.locator('#brdPoints').getByText('JNTU (Van Pickup) Near Ganesh').click();
  await page.locator('#drpPoints').getByText('Hebbal').click();
  await page.getByRole('link', { name: '3UB ₹' }).click();
  await page.getByRole('link', { name: '3UB ₹' }).click();
});