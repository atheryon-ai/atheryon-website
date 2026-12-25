import type { Metadata } from 'next'
import Link from 'next/link'
import { DemoWalkthroughPlayer } from '@/components/DemoWalkthroughPlayer'

const PAGE_URL = 'https://www.atheryon.com.au/demos/reg-reporting-dq'
const POSTER_URL = 'https://www.atheryon.com.au/demos/reg-reporting-dq-poster.png'

export const metadata: Metadata = {
  title: 'Fixing Regulatory Reporting Data Issues at Source | Atheryon',
  description:
    '2-minute narrated walkthrough: catching schema-valid regulatory reports that are still wrong, tracing field-level lineage and source-to-CDM mapping, and fixing issues at source.',
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
    },
  },
  openGraph: {
    title: 'Fixing Regulatory Reporting Data Issues at Source (2-Min Walkthrough)',
    description:
      'Catching regulatory reports that pass every schema check yet are still wrong, tracing field-level lineage and source-to-CDM mapping, and fixing issues at source with human approval.',
    type: 'website',
    url: PAGE_URL,
    siteName: 'Atheryon',
    images: [
      {
        url: POSTER_URL,
        width: 1280,
        height: 800,
        alt: 'Atheryon Regulatory Reporting Data Quality Walkthrough',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fixing Regulatory Reporting Data Issues at Source (2-Min Walkthrough)',
    description:
      '2-minute narrated walkthrough on synthetic bank data: Front Office Price Test on FINOS CDM, interactive field-level lineage and mapping, and human-in-the-loop fix at source.',
    images: [POSTER_URL],
  },
}

const HIGHLIGHTS = [
  {
    index: '01',
    title: 'Front Office Price Test on FINOS CDM',
    body: 'Re-prices trades on open FINOS CDM to flag silent unit, spread, and valuation breaks that pass every trade repository schema check.',
  },
  {
    index: '02',
    title: 'Interactive Field-Level Lineage & Mapping',
    body: 'Traces every flagged break from front-office booking feeds through conformance and FINOS CDM mapping rules to ASIC and EMIR outputs.',
  },
  {
    index: '03',
    title: 'Human-in-the-Loop Fix at Source',
    body: 'Explains root cause, proposes the exact mapping patch, and requires explicit human approval before re-running the price test to green.',
  },
] as const

const OFFER = {
  label: 'The engagement',
  heading: 'Prove one report before it is submitted',
  body: 'A fixed-scope diagnostic on one report or dataset you choose, run inside your environment under your security controls. At the readout you hold a tested list of where the report is wrong and what each fix would cost.',
  shape: 'Scoped as a 2–4 week build on one feed.',
  price: 'A$45,000 fixed fee, excluding GST.',
  terms: '50% on signature, 50% at the readout.',
  cta: { label: 'Scope one feed', href: '/contact?topic=data-ai' },
} as const

const ENTITY_FOOTER =
  "Delivered as fixed-scope professional services by Direct2Client Pty Ltd (ACN 615 197 567) t/as Atheryon, in the client's environment or on synthetic data. Not a hosted service."

export default function RegReportingDqDemoPage() {
  return (
    <div className="min-h-screen bg-homev3-bg text-warm-white flex flex-col">
      <header className="border-b border-homev3-border">
        <div className="max-w-5xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="font-serif-cap text-sm tracking-[0.22em] text-warm-white hover:text-bronze transition-colors"
          >
            ATHERYON
          </Link>
          <span className="inline-flex items-center gap-2 px-3 py-1 border border-homev3-border-strong bg-homev3-surface font-mono text-[11px] tracking-[0.08em] text-homev3-text-soft">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-bronze" />
            Synthetic bank sample · no client or live data
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 md:py-14">
        <div className="max-w-3xl mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-bronze mb-3">
            2-Minute Narrated Walkthrough
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-normal tracking-tight text-warm-white mb-4">
            Fixing regulatory reporting data issues at source
          </h1>
          <p className="font-sans text-base md:text-lg leading-relaxed text-homev3-text-soft">
            How we catch regulatory reports that pass every schema check yet are still wrong,
            trace each break through field-level lineage and the source-to-CDM mapping, and
            approve fixes at source. Runs on a synthetic bank sample built on open FINOS CDM.
          </p>
        </div>

        <section aria-label="Walkthrough video" className="mb-10">
          <DemoWalkthroughPlayer
            slug="reg-reporting-dq"
            src="/demos/reg-reporting-dq-walkthrough.mp4?v=generic-20261223"
            poster="/demos/reg-reporting-dq-poster.png"
            title="Fixing regulatory reporting data issues at source: 2-minute narrated walkthrough"
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-homev3-text-faint">
            <span>Duration: 2m 20s · Narrated audio</span>
            <span>Upstream of trade repository submission · Open FINOS CDM</span>
          </div>
        </section>

        <section
          aria-labelledby="offer-heading"
          className="mb-10 border border-homev3-border p-6 md:p-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-bronze mb-3">
            {OFFER.label}
          </p>
          <h2
            id="offer-heading"
            className="font-display text-2xl md:text-3xl font-normal tracking-tight text-warm-white mb-4"
          >
            {OFFER.heading}
          </h2>
          <p className="max-w-3xl font-sans text-base leading-relaxed text-homev3-text-soft mb-6">
            {OFFER.body}
          </p>
          <ul className="max-w-3xl border-t border-homev3-border pt-5 mb-6 font-sans text-base leading-relaxed text-warm-white">
            <li>{OFFER.shape}</li>
            <li>{OFFER.price}</li>
            <li className="mt-1 text-sm text-homev3-text-soft">{OFFER.terms}</li>
          </ul>
          <Link
            href={OFFER.cta.href}
            className="inline-flex items-center px-5 py-3.5 border border-homev3-border-strong font-mono text-xs tracking-[0.12em] text-warm-white hover:text-bronze transition-colors"
          >
            {OFFER.cta.label}
          </Link>
        </section>

        <section aria-label="Walkthrough highlights" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.index}
              className="border border-homev3-border bg-homev3-surface p-6"
            >
              <p className="font-mono text-xs tracking-[0.16em] text-bronze mb-2">
                {item.index}
              </p>
              <h2 className="font-display text-lg font-normal text-warm-white mb-2">
                {item.title}
              </h2>
              <p className="font-sans text-sm leading-relaxed text-homev3-text-soft">
                {item.body}
              </p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-homev3-border">
        <div className="max-w-5xl mx-auto px-6 py-6 font-mono text-xs text-homev3-text-faint">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>Atheryon · Unlisted walkthrough</span>
            <span>Synthetic bank sample · No client or live data</span>
          </div>
          <p className="mt-4 max-w-3xl font-sans leading-relaxed text-homev3-text-soft">
            {ENTITY_FOOTER}
          </p>
        </div>
      </footer>
    </div>
  )
}
