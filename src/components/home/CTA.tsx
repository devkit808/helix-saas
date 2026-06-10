import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/Reveal'

export default function CTA() {
  return (
    <section className="cta-grad py-28 px-6 relative">
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <Reveal dir="scale">
          <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-teal mb-8">
            <div className="w-8 h-px bg-teal/50" />
            Start today
            <div className="w-8 h-px bg-teal/50" />
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-snow leading-tight mb-6">
            The world&apos;s money<br/>moves through<br/>
            <span className="text-grad">Helix</span>
          </h2>
          <p className="text-lg text-muted mb-10 max-w-lg mx-auto">
            Join 15,000+ businesses processing billions every month.
            Your first $50,000 in transactions are completely free.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/pricing" className="btn-primary !py-4 !px-8 text-base">
              Get started free <ArrowRight size={17} />
            </Link>
            <Link href="/contact" className="btn-ghost !py-4 !px-8 text-base">
              Talk to sales
            </Link>
          </div>

          <p className="text-xs text-muted mt-8">
            No credit card required &mdash; free up to $50K/mo
          </p>
        </Reveal>
      </div>
    </section>
  )
}
