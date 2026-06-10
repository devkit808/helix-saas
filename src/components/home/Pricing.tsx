'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'
import Reveal from '@/components/Reveal'

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    annualPrice: 0,
    desc: 'For indie developers and early-stage projects.',
    features: [
      '2.5% + 30¢ per transaction',
      'Up to $10K/mo volume',
      'Cards + bank transfers',
      'Basic analytics',
      'Community support',
      '5 webhook endpoints',
    ],
    cta: 'Start for free',
    href: '/contact',
    highlight: false,
    accent: 'teal',
  },
  {
    name: 'Growth',
    monthlyPrice: 49,
    annualPrice: 39,
    desc: 'For scaling businesses with global ambitions.',
    features: [
      '1.8% + 25¢ per transaction',
      'Up to $500K/mo volume',
      '50+ payment methods',
      'Advanced analytics',
      'Priority support',
      'Unlimited webhooks',
      'Subscription billing',
      'Fraud protection AI',
    ],
    cta: 'Start free trial',
    href: '/pricing',
    highlight: true,
    accent: 'brand',
  },
  {
    name: 'Scale',
    monthlyPrice: 149,
    annualPrice: 119,
    desc: 'For enterprise-grade operations.',
    features: [
      'Custom rates from 1.2%',
      'Unlimited volume',
      'All payment methods',
      'Real-time dashboards',
      'Dedicated SRE support',
      'Custom integrations',
      'SLA 99.99% uptime',
      'SOC 2 + audit logs',
    ],
    cta: 'Contact sales',
    href: '/contact',
    highlight: false,
    accent: 'violet',
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-12">
          <div className="badge-teal mb-6 mx-auto w-fit">Pricing</div>
          <h2 className="text-4xl md:text-5xl font-black text-snow mb-4">
            Transparent pricing,<br/>no surprises
          </h2>
          <p className="text-muted max-w-md mx-auto mb-8">
            Start free. Scale as you grow. No setup fees, no hidden charges.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-panel border border-rim rounded-xl px-4 py-3">
            <span className={`text-sm font-semibold transition-colors ${!annual ? 'text-snow' : 'text-muted'}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`toggle-track ${annual ? 'on' : ''}`}
              aria-label="Toggle billing period">
              <div className={`toggle-thumb ${annual ? 'on' : 'off'}`} />
            </button>
            <span className={`text-sm font-semibold transition-colors ${annual ? 'text-snow' : 'text-muted'}`}>
              Annual
            </span>
            {annual && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal/15 text-teal border border-teal/20">
                Save 20%
              </span>
            )}
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 80} dir="up">
              <div className={`relative h-full flex flex-col rounded-2xl p-8 transition-all duration-300 ${
                plan.highlight
                  ? 'bg-gradient-to-b from-teal/[0.08] to-violet/[0.06] border border-teal/30 shadow-teal'
                  : 'hcard'
              }`}>
                {plan.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{ background: 'linear-gradient(135deg, #06b6d4, #7c3aed)', color: '#fff' }}>
                    Most popular
                  </div>
                )}

                <div className="mb-6">
                  <div className="text-xs font-black uppercase tracking-[0.15em] text-muted mb-1">{plan.name}</div>
                  <div className="flex items-end gap-1.5 my-3">
                    {plan.monthlyPrice === 0 ? (
                      <span className="text-4xl font-black text-snow">Free</span>
                    ) : (
                      <>
                        <span className="text-snow text-xl font-bold self-start mt-2">$</span>
                        <span className="text-4xl font-black text-snow">
                          {annual ? plan.annualPrice : plan.monthlyPrice}
                        </span>
                        <span className="text-muted text-sm mb-1.5">/mo</span>
                      </>
                    )}
                  </div>
                  {annual && plan.monthlyPrice > 0 && (
                    <div className="text-xs text-muted">
                      Billed annually (${plan.annualPrice * 12}/yr)
                    </div>
                  )}
                  <p className="text-xs text-muted mt-2">{plan.desc}</p>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                      <Check size={13} className="text-teal mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href={plan.href}
                  className={`flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
                    plan.highlight
                      ? 'btn-primary'
                      : 'btn-ghost'
                  }`}>
                  {plan.cta} <ArrowRight size={14} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center">
          <p className="text-xs text-muted">
            All plans include a 14-day free trial. No credit card required. Cancel anytime.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
