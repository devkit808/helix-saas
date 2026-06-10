'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    monthly: 0, annual: 0,
    desc: 'For solo developers.',
    features: ['Up to $10K/mo', '2.5% + 30¢/tx', '10+ methods', 'Basic analytics', '5 webhooks'],
    cta: 'Start free', href: '/contact', highlight: false,
  },
  {
    name: 'Growth',
    monthly: 49, annual: 39,
    desc: 'For scaling teams.',
    features: ['Up to $500K/mo', '1.8% + 25¢/tx', '50+ methods', 'Advanced analytics', 'Unlimited webhooks', 'Subscription billing', 'Fraud AI'],
    cta: 'Start trial', href: '/contact', highlight: true,
  },
  {
    name: 'Scale',
    monthly: 149, annual: 119,
    desc: 'For enterprise operations.',
    features: ['Unlimited volume', 'Custom from 1.2%', 'All methods + local', 'Enterprise analytics', 'Dedicated SRE', '99.99% SLA', 'SSO + audit logs'],
    cta: 'Contact sales', href: '/contact', highlight: false,
  },
]

export default function PricingToggle() {
  const [annual, setAnnual] = useState(true)

  return (
    <div>
      <div className="flex justify-center mb-8">
        <div className="inline-flex items-center gap-3 bg-panel border border-rim rounded-xl px-4 py-3">
          <span className={`text-sm font-semibold ${!annual ? 'text-snow' : 'text-muted'}`}>Monthly</span>
          <button onClick={() => setAnnual(!annual)}
            className={`toggle-track ${annual ? 'on' : ''}`}>
            <div className={`toggle-thumb ${annual ? 'on' : 'off'}`} />
          </button>
          <span className={`text-sm font-semibold ${annual ? 'text-snow' : 'text-muted'}`}>Annual</span>
          {annual && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal/15 text-teal border border-teal/20">
              Save 20%
            </span>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mb-10">
        {plans.map((plan, i) => (
          <div key={plan.name} className={`rounded-2xl p-7 flex flex-col ${
            plan.highlight
              ? 'bg-gradient-to-b from-teal/[0.08] to-violet/[0.05] border border-teal/25 shadow-teal'
              : 'hcard'
          }`}>
            {plan.highlight && (
              <div className="text-[9px] font-black uppercase tracking-widest text-teal mb-2">Most popular</div>
            )}
            <div className="text-xs font-black uppercase tracking-wider text-muted mb-1">{plan.name}</div>
            <div className="flex items-end gap-1 my-3">
              {plan.monthly === 0 ? (
                <span className="text-3xl font-black text-snow">Free</span>
              ) : (
                <>
                  <span className="text-snow text-sm font-bold self-start mt-1.5">$</span>
                  <span className="text-3xl font-black text-snow">{annual ? plan.annual : plan.monthly}</span>
                  <span className="text-muted text-xs mb-1">/mo</span>
                </>
              )}
            </div>
            <p className="text-xs text-muted mb-4">{plan.desc}</p>
            <ul className="space-y-2 flex-1 mb-5">
              {plan.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-xs text-muted">
                  <Check size={11} className="text-teal shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Link href={plan.href}
              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                plan.highlight ? 'btn-primary' : 'btn-ghost'
              }`}>
              {plan.cta} <ArrowRight size={13} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
