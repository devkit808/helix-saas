import Reveal from '@/components/Reveal'

const testimonials = [
  {
    quote: "We processed $40M in our first year on Helix. The API is so clean that our engineers actually enjoyed the integration. That's rare.",
    name: 'Mateo Rivera',
    role: 'CTO, Cartful',
    metric: '$40M',
    metricLabel: 'First-year volume',
    accent: 'teal',
    initial: 'MR',
  },
  {
    quote: "Switching from our previous processor cut our failed payment rate by 38%. Helix's intelligent retry logic alone paid for itself in the first month.",
    name: 'Yuki Tanaka',
    role: 'Head of Payments, Lumio',
    metric: '-38%',
    metricLabel: 'Failed payment rate',
    accent: 'violet',
    initial: 'YT',
  },
  {
    quote: "Going global used to mean months of work per market. With Helix we launched in 12 new countries in a single sprint. The local payment support is incredible.",
    name: 'Adaeze Nwosu',
    role: 'VP Engineering, Trado',
    metric: '12',
    metricLabel: 'Countries in one sprint',
    accent: 'rose',
    initial: 'AN',
  },
]

const accentMap: Record<string, { bar: string; metric: string; avatar: string; badge: string }> = {
  teal:   { bar: 'bg-teal',   metric: 'text-teal',   avatar: 'bg-teal/15 text-teal-l',   badge: 'border-teal/20' },
  violet: { bar: 'bg-violet', metric: 'text-vio-l',  avatar: 'bg-violet/15 text-vio-l',  badge: 'border-violet/20' },
  rose:   { bar: 'bg-rose',   metric: 'text-rose-l', avatar: 'bg-rose/15 text-rose-l',   badge: 'border-rose/20' },
}

export default function Testimonials() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <div className="badge-teal mb-6 mx-auto w-fit">From our customers</div>
          <h2 className="text-4xl md:text-5xl font-black text-snow mb-4">
            Trusted by teams<br/>
            <span className="text-grad">moving real money</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => {
            const styles = accentMap[t.accent]
            return (
              <Reveal key={t.name} delay={i * 100} dir="up">
                <div className="hcard p-8 h-full flex flex-col relative overflow-hidden">
                  {/* Colored left border accent */}
                  <div className={`absolute left-0 top-6 bottom-6 w-[3px] rounded-full ${styles.bar}`} />

                  {/* Big metric */}
                  <div className="flex items-end gap-3 mb-6 pl-4">
                    <span className={`text-4xl font-black ${styles.metric}`}>{t.metric}</span>
                    <span className="text-xs text-muted mb-1.5 leading-tight">{t.metricLabel}</span>
                  </div>

                  {/* Quote */}
                  <blockquote className="text-sm text-muted leading-relaxed flex-1 mb-6 pl-4">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  {/* Attribution */}
                  <div className="flex items-center gap-3 pl-4">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-black ${styles.avatar}`}>
                      {t.initial}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-snow/80">{t.name}</div>
                      <div className="text-[10px] text-muted">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
