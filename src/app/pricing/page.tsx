import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Minus, ArrowRight } from 'lucide-react'
import Reveal from '@/components/Reveal'
import PricingToggle from './PricingToggle'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Helix pricing — free up to $50K/mo. Growth at $39/mo annual. Scale from $119/mo annual. Transparent rates, no setup fees.',
}

const rows: [string, string, string, string][] = [
  ['Transaction fee',       '2.5% + 30¢', '1.8% + 25¢', 'Custom from 1.2%'],
  ['Monthly volume limit',  '$10K',        '$500K',       'Unlimited'],
  ['Payment methods',       '10+',         '50+',         'All methods'],
  ['Currencies',            '20',          '80+',         '135+'],
  ['Analytics dashboard',   'Basic',       'Advanced',    'Enterprise'],
  ['Subscription billing',  '—',           '✓',           '✓'],
  ['Fraud protection AI',   '—',           'Standard',    'Advanced'],
  ['Webhooks',              '5',           'Unlimited',   'Unlimited'],
  ['Team members',          '1',           '10',          'Unlimited'],
  ['Custom checkout',       '—',           '✓',           '✓'],
  ['Instant payouts',       '—',           '✓',           '✓'],
  ['Dedicated SRE support', '—',           '—',           '✓'],
  ['SLA uptime',            '—',           '99.9%',       '99.99%'],
  ['SSO / SAML',            '—',           '—',           '✓'],
  ['Audit logs',            '—',           '—',           '✓'],
]

const planNames = ['Starter', 'Growth', 'Scale']

export default function PricingPage() {
  return (
    <div className="pt-16">
      <section className="py-20 px-6 text-center max-w-3xl mx-auto">
        <Reveal>
          <div className="badge-teal mb-6 mx-auto w-fit">Pricing</div>
          <h1 className="text-5xl md:text-6xl font-black text-snow leading-tight mb-5">
            No surprises.<br/>Just results.
          </h1>
          <p className="text-muted text-lg mb-4">
            Start free. Pay as you grow. Cancel anytime.
          </p>
        </Reveal>
      </section>

      <section className="px-6 max-w-5xl mx-auto mb-8">
        <Reveal>
          <PricingToggle />
        </Reveal>
      </section>

      {/* Feature comparison table */}
      <section className="px-6 max-w-5xl mx-auto mb-24">
        <Reveal dir="scale">
          <div className="hcard overflow-hidden">
            <div className="grid grid-cols-4">
              <div className="p-5 border-r border-rim border-b border-rim">
                <div className="text-[10px] text-muted/40 font-black uppercase tracking-widest">All features</div>
              </div>
              {planNames.map((p, i) => (
                <div key={p}
                  className={`p-5 text-center border-b border-rim ${i < 2 ? 'border-r border-rim' : ''} ${i === 1 ? 'bg-teal/[0.04]' : ''}`}>
                  {i === 1 && <div className="text-[8px] font-black text-teal uppercase tracking-widest mb-1">Popular</div>}
                  <div className={`text-xs font-black uppercase tracking-wider mb-1 ${i === 1 ? 'text-teal-l' : 'text-muted'}`}>{p}</div>
                </div>
              ))}
            </div>

            {rows.map(([feature, starter, growth, scale], ri) => (
              <div key={feature}
                className={`grid grid-cols-4 border-b border-rim/60 last:border-0 ${ri % 2 === 1 ? 'bg-white/[0.01]' : ''}`}>
                <div className="px-5 py-3 text-xs text-muted/60 border-r border-rim">{feature}</div>
                {[starter, growth, scale].map((v, ci) => (
                  <div key={ci}
                    className={`px-4 py-3 flex items-center justify-center ${ci < 2 ? 'border-r border-rim' : ''} ${ci === 1 ? 'bg-teal/[0.02]' : ''}`}>
                    {v === '✓' ? (
                      <Check size={12} className={ci === 1 ? 'text-teal' : 'text-snow/30'} />
                    ) : v === '—' ? (
                      <Minus size={12} className="text-white/[0.08]" />
                    ) : (
                      <span className={`text-[11px] font-semibold ${ci === 1 ? 'text-teal-l' : 'text-muted/50'}`}>{v}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8 text-center">
          <p className="text-xs text-muted mb-6">All plans include 14-day free trial. No credit card required.</p>
          <Link href="/contact" className="btn-primary">
            Talk to sales <ArrowRight size={14} />
          </Link>
        </Reveal>
      </section>
    </div>
  )
}
