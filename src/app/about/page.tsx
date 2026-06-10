import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'About',
  description: 'The story behind Helix — built by engineers who were frustrated that global payments still felt like 1995.',
}

const values = [
  { title: 'Reliability above everything', desc: 'Payment downtime costs real money. We obsess over latency, uptime, and failover so your transactions never stop.' },
  { title: 'Developer experience is product', desc: 'If the API is annoying to use, we have failed. Clean docs, predictable errors, and zero magic side-effects.' },
  { title: 'Global by default', desc: 'We don\'t bolt on international support. Every feature we ship works in every market from day one.' },
  { title: 'Trust is earned in milliseconds', desc: 'Every failed payment is a failed moment of trust. Our only job is to make sure that moment never happens.' },
]

const team = [
  { n: 'Elena Kovacs',   r: 'CEO & Co-founder',    i: 'EK', c: 'bg-teal/15 text-teal-l' },
  { n: 'James Park',     r: 'CTO & Co-founder',    i: 'JP', c: 'bg-violet/15 text-vio-l' },
  { n: 'Nia Osei',       r: 'Head of Product',     i: 'NO', c: 'bg-rose/15 text-rose-l' },
  { n: 'Luca Ferrari',   r: 'Head of Engineering', i: 'LF', c: 'bg-teal/15 text-teal-l' },
  { n: 'Priya Menon',    r: 'Head of Design',      i: 'PM', c: 'bg-violet/15 text-vio-l' },
  { n: 'Omar Hassan',    r: 'VP Revenue',          i: 'OH', c: 'bg-rose/15 text-rose-l' },
]

export default function AboutPage() {
  return (
    <div className="pt-16">
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <Reveal>
          <div className="badge-teal mb-6 w-fit">Our mission</div>
          <h1 className="text-5xl md:text-6xl font-black text-snow leading-[1.08] mb-8">
            Payments shouldn&apos;t<br />feel like the nineties
          </h1>
          <p className="text-xl text-muted leading-relaxed max-w-2xl mb-5">
            We built Helix after spending years integrating payment APIs that were designed for a different era. Slow, fragmented, and impossible to debug at 2am.
          </p>
          <p className="text-lg text-muted/60 leading-relaxed max-w-2xl">
            Founded in 2021 in San Francisco. Backed by operators who know what it costs when payments fail.
          </p>
        </Reveal>
      </section>

      <div className="h-divider max-w-6xl mx-auto" />

      <section className="py-16 px-6 max-w-6xl mx-auto">
        <Reveal className="mb-8">
          <h2 className="text-3xl font-black text-snow">What we believe</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 70}>
              <div className="hcard p-8">
                <h3 className="text-sm font-bold text-snow mb-2">{v.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="h-divider max-w-6xl mx-auto" />

      <section className="py-16 px-6 max-w-5xl mx-auto">
        <Reveal className="mb-8">
          <h2 className="text-3xl font-black text-snow">The team</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {team.map((m, i) => (
            <Reveal key={m.n} delay={i * 60} className="text-center">
              <div className={`w-14 h-14 rounded-2xl ${m.c} flex items-center justify-center text-xs font-black mx-auto mb-3`}>
                {m.i}
              </div>
              <div className="text-xs font-bold text-snow/70">{m.n}</div>
              <div className="text-[10px] text-muted mt-0.5">{m.r}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 text-center max-w-xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-black text-snow mb-4">Join us</h2>
          <p className="text-muted mb-8">We&apos;re building the infrastructure the internet runs on. Come help.</p>
          <Link href="/contact" className="btn-primary">See open roles <ArrowRight size={15} /></Link>
        </Reveal>
      </section>
    </div>
  )
}
