import Reveal from '@/components/Reveal'
import { Code2, CreditCard, Banknote } from 'lucide-react'

const steps = [
  {
    n: '01',
    icon: Code2,
    title: 'Integrate in minutes',
    desc: 'Drop in our SDK or use the REST API. We support all major languages and frameworks — from Next.js to Python to iOS.',
    color: 'teal',
    glow: 'rgba(6,182,212,0.2)',
  },
  {
    n: '02',
    icon: CreditCard,
    title: 'Accept any payment',
    desc: 'Cards, bank transfers, wallets, buy-now-pay-later, crypto — every payment method your customers expect, globally.',
    color: 'violet',
    glow: 'rgba(124,58,237,0.2)',
  },
  {
    n: '03',
    icon: Banknote,
    title: 'Get paid instantly',
    desc: 'Real-time settlements directly to your bank account. No holding periods, no surprise fees, no paperwork.',
    color: 'rose',
    glow: 'rgba(244,63,94,0.18)',
  },
]

const colorMap: Record<string, string> = {
  teal:   'text-teal border-teal/25 bg-teal/10',
  violet: 'text-vio-l border-violet/25 bg-violet/10',
  rose:   'text-rose-l border-rose/25 bg-rose/10',
}

const dotMap: Record<string, string> = {
  teal:   'bg-teal',
  violet: 'bg-violet',
  rose:   'bg-rose',
}

export default function HowItWorks() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-16">
          <div className="badge-teal mb-6 mx-auto w-fit">How it works</div>
          <h2 className="text-4xl md:text-5xl font-black text-snow mb-4">
            Live in three steps
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            From zero to accepting payments globally — most teams ship their first transaction in under an afternoon.
          </p>
        </Reveal>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-0 relative">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.n} className="relative">
                <Reveal dir={i === 0 ? 'left' : i === 2 ? 'right' : 'up'} delay={i * 120}>
                  <div className="gcard p-8 mx-2 h-full group cursor-default">
                    {/* Step number */}
                    <div className="text-[10px] font-black text-muted tracking-[0.2em] uppercase mb-5">{step.n}</div>

                    {/* Icon */}
                    <div className={`inline-flex w-12 h-12 items-center justify-center rounded-xl border mb-6 ${colorMap[step.color]}`}>
                      <Icon size={20} />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-bold text-snow mb-3">{step.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{step.desc}</p>

                    {/* Bottom glow dot */}
                    <div className={`w-2 h-2 rounded-full mt-6 ${dotMap[step.color]}`} />
                  </div>
                </Reveal>

                {/* Connector line between steps */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 right-0 w-4 z-10">
                    <div className="w-full h-px bg-gradient-to-r from-teal/30 to-violet/30" />
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-violet/60" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
