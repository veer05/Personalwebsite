import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

const baseURL = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4173'
const outDir = '/opt/cursor/artifacts'

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--enable-webgl', '--ignore-gpu-blocklist'],
})

async function attachErrorLogging(page, errors) {
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(`console: ${message.text()}`)
    }
  })
}

const errors = []

{
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  })
  await attachErrorLogging(page, errors)
  await page.goto(baseURL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${outDir}/desktop-hero.png` })

  const hero = page.getByRole('region', { name: /intro/i })
  await hero.getByRole('tab', { name: /classification/i }).click()
  await hero.getByRole('button', { name: /^coding$/i }).click()
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${outDir}/desktop-interactive.png` })

  await page.addStyleTag({
    content: 'header { position: static !important; }',
  })
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.screenshot({ path: `${outDir}/desktop-full.png`, fullPage: true })
  await page.close()
}

{
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  })
  await attachErrorLogging(page, errors)
  await page.goto(baseURL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${outDir}/mobile-hero.png` })
  await page.close()
}

await browser.close()

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}

console.log('Screenshots saved with zero page/console errors')
