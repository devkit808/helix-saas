const items = [
  '$2.1T',    'Processed annually',
  '180+',     'Countries supported',
  '99.99%',   'Uptime SLA',
  '68ms',     'Avg. processing time',
  '50M+',     'Daily transactions',
  '256-bit',  'AES encryption',
  '0.1s',     'Avg. settlement speed',
  'Level 1',  'PCI DSS certified',
  '$2.1T',    'Processed annually',
  '180+',     'Countries supported',
  '99.99%',   'Uptime SLA',
  '68ms',     'Avg. processing time',
  '50M+',     'Daily transactions',
  '256-bit',  'AES encryption',
  '0.1s',     'Avg. settlement speed',
  'Level 1',  'PCI DSS certified',
]

export default function StatsTicker() {
  const pairs: [string, string][] = []
  for (let i = 0; i < items.length; i += 2) {
    pairs.push([items[i], items[i + 1]])
  }

  return (
    <div className="relative overflow-hidden py-5 border-y border-rim">
      <div className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #04050d, transparent)' }} />
      <div className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(-90deg, #04050d, transparent)' }} />

      <div className="ticker-track">
        {pairs.map(([stat, label], i) => (
          <div key={i} className="flex items-center gap-8 px-8 shrink-0">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-grad">{stat}</span>
              <span className="text-xs text-muted">{label}</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
          </div>
        ))}
      </div>
    </div>
  )
}
