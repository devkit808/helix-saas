import Reveal from '@/components/Reveal'
import { Globe, Lock, BarChart2, Repeat2, Layers, Webhook, Bell, Coins } from 'lucide-react'

const features = [
  {
    icon: Globe,
    title: 'Global coverage',
    desc: '180+ countries, 135+ currencies, every local payment method. Automatic currency conversion with real-time FX rates.',
    accent: 'teal',
  },
  {
    icon: Lock,
    title: 'Bank-grade security',
    desc: 'PCI DSS Level 1, 3D Secure 2.0, machine-learning fraud detection, and end-to-end encryption on every transaction.',
    accent: 'violet',
  },
  {
    icon: BarChart2,
    title: 'Real-time analytics',
    desc: 'Live dashboards tracking revenue, conversion rates, chargebacks, and disputes across all payment methods and regions.',
    accent: 'rose',
  },
  {
    icon: Repeat2,
    title: 'Subscriptions & billing',
    desc: 'Smart recurring billing with automatic retry logic, dunning management, and proration handling built in.',
    accent: 'teal',
  },
  {
    icon: Layers,
    title: 'Multi-platform',
    desc: 'One integration for web, iOS, Android, and in-person terminals. Consistent API and unified reporting across all channels.',
    accent: 'violet',
  },
  {
    icon: Webhook,
    title: 'Webhooks & events',
    desc: 'Reliable event delivery with automatic retries, signed payloads, and a built-in event explorer for debugging.',
    accent: 'rose',
  },
  {
    icon: Bell,
    title: 'Smart alerts',
    desc: 'Instant notifications for failed payments, high chargeback rates, or unusual transaction volumes — before they become problems.',
    accent: 'teal',
  },
  {
    icon: Coins,
    title: 'Instant payouts',
    desc: 'Move money to any bank account in 135+ currencies within seconds. Programmable payout schedules for marketplaces.',
    accent: 'violet',
  },
]

const accentStyle: Record<string, { border: string; icon: string; glow: string }> = {
  teal:   { border: 'group-hover:border-teal/30',   icon: 'text-teal   bg-teal/10',   glow: 'group-hover:shadow-teal' },
  violet: { border: 'group-hover:border-violet/30', icon: 'text-vio-l  bg-violet/10', glow: 'group-hover:shadow-violet' },
  rose:   { border: 'group-hover:border-rose/30',   icon: 'text-rose-l bg-rose/10',   glow: 'group-hover:shadow-rose' },
}

export default function FeatureGrid() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <div className="badge-teal mb-6 mx-auto w-fit">Platform features</div>
          <h2 className="text-4xl md:text-5xl font-black text-snow mb-4">
            Everything payments,<br />
            <span className="text-grad">nothing extra</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            Every feature you need to accept, manage, and move money — without the complexity of stitching together separate tools.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => {
            const { border, icon, glow } = accentStyle[f.accent]
            const Icon = f.icon
            return (
              <Reveal key={f.title} delay={i * 55} dir="scale">
                <div className={`group gcard p-7 h-full border border-rim transition-all duration-300 ${border} ${glow}`}>
                  <div className={`inline-flex w-10 h-10 items-center justify-center rounded-xl mb-5 ${icon}`}>
                    <Icon size={17} />
                  </div>
                  <h3 className="text-sm font-bold text-snow mb-2">{f.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
