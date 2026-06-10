import Link from 'next/link'
import { ArrowRight, Shield, Zap, Globe } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">

      {/* Animated gradient mesh blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[700px] h-[700px] rounded-full opacity-[0.18]"
          style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)', filter: 'blur(80px)',
            animation: 'mesh-drift 18s ease-in-out infinite' }} />
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full opacity-[0.14]"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)', filter: 'blur(90px)',
            animation: 'mesh-drift-2 22s ease-in-out infinite' }} />
        <div className="absolute bottom-[-5%] left-[30%] w-[500px] h-[500px] rounded-full opacity-[0.11]"
          style={{ background: 'radial-gradient(circle, #f43f5e, transparent 70%)', filter: 'blur(70px)',
            animation: 'mesh-drift-3 16s ease-in-out infinite' }} />
        {/* Subtle grid */}
        <div className="absolute inset-0"
          style={{ backgroundImage: 'linear-gradient(rgba(6,182,212,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT — text */}
          <div>
            <div className="badge-teal mb-8 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse inline-block" />
              Now live in 180+ countries
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6">
              <span className="text-snow">Accept</span>
              <br />
              <span className="text-grad">payments</span>
              <br />
              <span className="text-snow">anywhere.</span>
            </h1>

            <p className="text-lg text-muted leading-relaxed mb-10 max-w-lg">
              Helix is the payment infrastructure built for modern businesses.
              Sub-100ms processing, global reach, and developer-first APIs that just work.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/pricing" className="btn-primary text-base !py-3.5 !px-7">
                Start for free <ArrowRight size={17} />
              </Link>
              <Link href="/features" className="btn-ghost text-base !py-3.5 !px-7">
                View docs
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-6">
              {[
                { icon: Zap,    text: 'Sub-100ms processing' },
                { icon: Shield, text: 'PCI DSS Level 1' },
                { icon: Globe,  text: '180+ countries' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-muted">
                  <Icon size={14} className="text-teal" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Payment dashboard mockup */}
          <div className="relative hidden lg:block">
            <div className="relative z-10" style={{ animation: 'float-up 6s ease-in-out infinite' }}>

              {/* Main dashboard card */}
              <div className="hcard p-6 shadow-teal border-teal/20">
                {/* Dashboard header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-xs text-muted mb-0.5">Today&apos;s revenue</div>
                    <div className="text-3xl font-black text-snow">$84,291</div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <div className="text-xs px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-semibold">+14.8%</div>
                      <span className="text-xs text-muted">vs yesterday</span>
                    </div>
                  </div>
                  {/* Sparkline */}
                  <div className="w-28 h-14 relative">
                    <svg viewBox="0 0 112 56" fill="none" className="w-full h-full">
                      <defs>
                        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M0 45 L14 38 L28 42 L42 30 L56 25 L70 18 L84 10 L98 6 L112 2"
                        stroke="#06b6d4" strokeWidth="2" fill="none" strokeLinecap="round" />
                      <path d="M0 45 L14 38 L28 42 L42 30 L56 25 L70 18 L84 10 L98 6 L112 2 L112 56 L0 56Z"
                        fill="url(#sparkGrad)" />
                    </svg>
                  </div>
                </div>

                {/* Credit card visual */}
                <div className="rounded-xl p-5 mb-5 relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, #0e1128 0%, #1a0d35 50%, #0d0e24 100%)' }}>
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-20"
                    style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)', filter: 'blur(30px)', transform: 'translate(30px,-30px)' }} />
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-snow/60 tracking-[0.15em] uppercase">Helix</span>
                    <div className="flex gap-1">
                      <div className="w-6 h-6 rounded-full bg-rose/70" />
                      <div className="w-6 h-6 rounded-full bg-yellow-500/70 -ml-2" />
                    </div>
                  </div>
                  <div className="font-mono text-sm text-snow/70 tracking-[0.2em] mb-4">
                    4532 •••• •••• 8291
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <div className="text-[9px] text-snow/30 uppercase tracking-wider mb-0.5">Card holder</div>
                      <div className="text-xs text-snow/70 font-semibold">SARAH LAURENT</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-snow/30 uppercase tracking-wider mb-0.5">Expires</div>
                      <div className="text-xs text-snow/70 font-semibold">09/28</div>
                    </div>
                  </div>
                </div>

                {/* Recent transactions */}
                <div className="space-y-2.5">
                  {[
                    { name: 'Shopify merchant', amount: '+$12,450', time: '2 min ago',  status: 'success' },
                    { name: 'Stripe Connect',   amount: '+$8,200',  time: '7 min ago',  status: 'success' },
                    { name: 'API payment',      amount: '+$3,100',  time: '12 min ago', status: 'success' },
                    { name: 'Refund — Order #9241', amount: '-$89', time: '28 min ago', status: 'refund' },
                  ].map(tx => (
                    <div key={tx.name} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${tx.status === 'refund' ? 'bg-rose/70' : 'bg-emerald-400'}`} />
                        <span className="text-xs text-snow/60">{tx.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-muted">{tx.time}</span>
                        <span className={`text-xs font-semibold ${tx.status === 'refund' ? 'text-rose/80' : 'text-emerald-400'}`}>
                          {tx.amount}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating notification badge — top right */}
              <div className="absolute -top-3 -right-3 hcard px-3 py-2 flex items-center gap-2 shadow-teal text-xs"
                style={{ borderRadius: 10 }}>
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <div className="absolute inset-0 rounded-full bg-emerald-400" style={{ animation: 'pulse-ring 2s ease-out infinite' }} />
                </div>
                <span className="text-snow/70 font-medium">Payment approved</span>
              </div>

              {/* Latency badge — bottom left */}
              <div className="absolute -bottom-3 -left-3 hcard px-3 py-2 flex items-center gap-2 text-xs"
                style={{ borderRadius: 10 }}>
                <Zap size={11} className="text-teal" />
                <span className="text-muted font-medium">Latency</span>
                <span className="font-black text-teal">68ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
