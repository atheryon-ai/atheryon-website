import { test, expect } from '@playwright/test'

const PATH = '/demos/reg-reporting-dq'
const HEADING = 'Prove one report before it is submitted'
const OFFER_COPY = [
  'The engagement',
  'A fixed-scope diagnostic on one report or dataset you choose, run inside your environment under your security controls. At the readout you hold a tested list of where the report is wrong and what each fix would cost.',
  'Scoped as a 2–4 week build on one feed.',
  'A$45,000 fixed fee, excluding GST.',
  '50% on signature, 50% at the readout.',
]
const ENTITY_FOOTER =
  "Delivered as fixed-scope professional services by Direct2Client Pty Ltd (ACN 615 197 567) t/as Atheryon, in the client's environment or on synthetic data. Not a hosted service."

test('demo page carries one offer, one price and one way to respond', async ({ page }) => {
  await page.goto(PATH)
  const offer = page.locator('section[aria-labelledby="offer-heading"]')
  await expect(offer.getByRole('heading', { level: 2, name: HEADING })).toBeVisible()
  for (const line of OFFER_COPY) {
    await expect(offer.getByText(line, { exact: true })).toHaveCount(1)
  }

  // One price on the whole page.
  const body = await page.locator('body').innerText()
  expect(body.match(/A\$\s?\d/g) ?? []).toHaveLength(1)

  // One way to respond: the only link inside <main>, with a full-size tap target.
  const cta = page.getByRole('main').getByRole('link')
  await expect(cta).toHaveCount(1)
  await expect(cta).toHaveText('Scope one feed')
  await expect(cta).toHaveAttribute('href', '/contact?topic=data-ai')
  expect((await cta.boundingBox())?.height).toBeGreaterThanOrEqual(44)

  await expect(page.getByText(ENTITY_FOOTER)).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
})

test('the offer is not the last thing on the page', async ({ page }) => {
  await page.goto(PATH)
  // House rule: no page-end call to action. The highlights follow the offer.
  const order = await page
    .getByRole('main')
    .locator('section')
    .evaluateAll((els) => els.map((e) => e.getAttribute('aria-labelledby') ?? e.getAttribute('aria-label')))
  expect(order).toContain('offer-heading')
  expect(order.indexOf('offer-heading')).toBeLessThan(order.length - 1)
})

test('demo page makes no hosted-service, guarantee or partner claim', async ({ page }) => {
  await page.goto(PATH)
  const visible = await page.locator('body').innerText()
  // The page rendered: without this the test would pass on a blank or missing page.
  expect(visible).toContain(ENTITY_FOOTER)

  const meta = await page
    .locator('title, meta[content]')
    .evaluateAll((els) => els.map((e) => e.getAttribute('content') ?? e.textContent ?? '').join('\n'))
  const attrs = await page
    .locator('main [aria-label], main [title], main [alt], footer [aria-label]')
    .evaluateAll((els) =>
      els
        .map((e) => [e.getAttribute('aria-label'), e.getAttribute('title'), e.getAttribute('alt')].filter(Boolean).join(' '))
        .join('\n'),
    )

  // The entity sentence says "Not a hosted service", which is the one allowed use.
  const text = [visible.replace(ENTITY_FOOTER, ''), meta, attrs].join('\n')
  expect(text).not.toMatch(
    /\b(host(ed|ing|s)?|multi-tenant|SaaS|production-ready|in production|enterprise-grade|bank-grade|certif\w*|guarantee\w*|SLAs?|Marketplace|Microsoft partner|autonomous\w*|secure(d|ly)?)\b/i,
  )
})
