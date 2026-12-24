import { expect, test } from '@playwright/test'

test.describe('portfolio smoke checks', () => {
  test('loads the hero, interactive controls, and verified links without page errors', async ({
    page,
  }) => {
    const pageErrors: string[] = []
    page.on('pageerror', (error) => pageErrors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') {
        pageErrors.push(message.text())
      }
    })

    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Veeresh')
    await expect(page.getByText('Staff-level AI & Software Engineer')).toBeVisible()
    await expect(page.getByText('Staff Software Developer @ Tesla')).toBeVisible()
    await expect(page.getByTestId('local-clock')).toBeVisible()

    const hero = page.getByRole('region', { name: /intro/i })
    await hero.getByRole('tab', { name: /classification/i }).click()
    await expect(hero.getByRole('tabpanel')).toContainText(/classification/i)

    await hero.getByRole('button', { name: /^coding$/i }).click()
    await expect(page.getByTestId('interest-caption')).toContainText(/coding/i)

    await page.getByRole('button', { name: /motion/i }).click()

    await expect(page.getByRole('link', { name: /linkedin/i }).first()).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/veeresh-m',
    )
    await expect(page.getByRole('link', { name: /github/i }).first()).toHaveAttribute(
      'href',
      'https://github.com/veer05',
    )

    expect(pageErrors).toEqual([])
  })
})
