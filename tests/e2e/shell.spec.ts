import { expect, test } from '@playwright/test'

test('초기 화면과 웹 앱 매니페스트를 제공한다', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: '하루숲' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ko')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)

  const response = await page.request.get('/manifest.webmanifest')
  expect(response.ok()).toBe(true)
  expect(await response.json()).toMatchObject({
    short_name: '하루숲',
    display: 'standalone',
    icons: [{ sizes: '192x192' }, { sizes: '512x512' }],
  })
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)
  await page.context().setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { name: '하루숲' })).toBeVisible()
})
