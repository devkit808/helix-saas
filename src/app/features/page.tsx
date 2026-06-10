import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Globe, Lock, BarChart2, Repeat2, Layers, Webhook, Bell, Coins, Code2, Shield, Zap } from 'lucide-react'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Features',
  description: 'Explore the full Helix platform — global coverage, fraud prevention, subscriptions, real-time analytics, and developer-first APIs.',
}

const sections = [
  {
    label: 'Acceptance',
    title: 'Every payment method, everywhere',
    desc: 'From credit cards to crypto — one integration covers 180+ countries and 50+ payment methods.',
    features: [
      { icon: Globe,   title: 'Global reach',       desc: '180 countries, 135 currencies, automatic FX conversion, and local acquiring for higher approval rates.' },
      { icon: Layers,  title: 'Unified checkout',   desc: 'One customizable checkout for web, iOS, Android, and in-person. Consistent UX across every channel.' },
      { icon: Coins,   title: 'All payment types',  desc: 'Cards, ACH, SEPA, iDEAL, wallets, BNPL, crypto, and 40+ local methods — all from a single API.' },
    ],
    accent: 'teal',
  },
  {
    label: 'Intelligence',
    title: 'Security and fraud prevention',
    desc: 'ML-powered fraud detection that learns your business and adapts in real time.',
    features: [
      { icon: Lock,    title: 'Adaptive ML',       desc: 'Our models analyze 1,000+ signals per transaction — device, behavior, network — to block fraud before it happens.' },
      { icon: Shield,  title: 'PCI Level 1',       desc: 'Full PCI DSS Level 1 compliance, 3D Secure 2.0, tokenization, and end-to-end encryption on every payment.' },
      { icon: Bell,    title: 'Real-time alerts',  desc: 'Instant notifications for suspicious patterns, chargeback spikes, and unusual volumes — before disputes hit.' },
    ],
    accent: 'violet',
  },
  {
    label: 'Infrastructure',
    title: 'Built for developers and scale',
    desc: 'The APIs, SDKs, and tooling that engineering teams actually want to work with.',
    features: [
      { icon: Code2,    title: 'Clean REST API',    desc: 'Predictable, versioned REST API with idempotency, pagination, and clear error messages. No surprises.' },
      { icon: Webhook,  title: 'Reliable webhooks', desc: 'Signed, ordered event delivery with automatic retry, dead-letter queues, and a built-in event explorer.' },
      { icon: Zap,      title: '99.99% uptime',     desc: 'Distributed across 12 data centers on 4 continents. Redundant routing with sub-100ms global latency.' },
    ],
    accent: 'rose',
  },
]

const accentMap: Record<string, { badge: string; icon: string; glow: string }> = {
  teal:   { badge: 'bg-teal/10 border-teal/20 text-teal-l',   icon: 'bg-teal/10 text-teal',   glow: 'text-teal' },
  violet: { badge: 'bg-violet/10 border-violet/20 text-vio-l', icon: 'bg-violet/10 text-vio-l', glow: 'text-vio-l' },
  rose:   { badge: 'bg-rose/10 border-rose/20 text-rose-l',   icon: 'bg-rose/10 text-rose-l', glow: 'text-rose-l' },
}

export default function FeaturesPage() {
  return (
    <div className="pt-16">
      <section className="py-20 px-6 text-center max-w-3xl mx-auto">
        <Reveal>
          <div className="badge-teal mb-6 mx-auto w-fit">Platform</div>
          <h1 className="text-5xl md:text-6xl font-black text-snow leading-tight mb-5">
            Every tool you need to move money
          </h1>
          <p className="text-muted text-lg leading-relaxed mb-8">
            Helix is the complete payment infrastructure — not a patchwork of tools. One integration, every capability.
          </p>
          <Link href="/pricing" className="btn-primary">
            Get started <ArrowRight size={15} />
          </Link>
        </Reveal>
      </section>

      {sections.map((sec, si) => {
        const styles = accentMap[sec.accent]
        return (
          <section key={sec.label} className="py-16 px-6 max-w-6xl mx-auto">
            <div className="h-divider mb-16" />
            <Reveal className="mb-10">
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border mb-5 ${styles.badge}`}>
                {sec.label}
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-snow mb-3">{sec.title}</h2>
              <p className="text-muted max-w-xl">{sec.desc}</p>
            </Reveal>
            <div className="grid md:grid-cols-3 gap-5">
              {sec.features.map((f, fi) => {
                const Icon = f.icon
                return (
                  <Reveal key={f.title} delay={fi * 80} dir="up">
                    <div className="hcard p-7 h-full">
                      <div className={`inline-flex w-10 h-10 items-center justify-center rounded-xl mb-5 ${styles.icon}`}>
                        <Icon size={17} />
                      </div>
                      <h3 className="text-sm font-bold text-snow mb-2">{f.title}</h3>
                      <p className="text-xs text-muted leading-relaxed">{f.desc}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </section>
        )
      })}

      <section className="py-20 px-6 text-center max-w-xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-black text-snow mb-4">Ready to ship?</h2>
          <p className="text-muted mb-8">First $50,000 in transaction volume is completely free.</p>
          <Link href="/pricing" className="btn-primary">View pricing <ArrowRight size={15} /></Link>
        </Reveal>
      </section>
    </div>
  )
}
