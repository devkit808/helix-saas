import Link from 'next/link'

const cols = [
  {
    title: 'Product',
    links: [
      { label: 'Features',    href: '/features' },
      { label: 'Pricing',     href: '/pricing' },
      { label: 'Changelog',   href: '/about' },
      { label: 'Roadmap',     href: '/about' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Documentation', href: '/features' },
      { label: 'API Reference', href: '/features' },
      { label: 'SDKs',          href: '/features' },
      { label: 'Webhooks',      href: '/features' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About',   href: '/about' },
      { label: 'Blog',    href: '/about' },
      { label: 'Careers', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy',    href: '/privacy' },
      { label: 'Terms of Service',  href: '/terms' },
      { label: 'Cookie Policy',     href: '/privacy' },
      { label: 'Security',          href: '/features' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-rim">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="relative w-6 h-6">
                <div className="absolute inset-0 rounded-full bg-grad-brand opacity-90" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }} />
                <div className="absolute inset-[3px] rounded-full bg-void" />
              </div>
              <span className="text-sm font-black tracking-tight text-snow">HELIX</span>
            </Link>
            <p className="text-xs text-muted leading-relaxed mb-4">
              Global payment infrastructure for modern businesses.
            </p>
            <div className="text-[10px] text-muted/50">
              PCI DSS Level 1 Certified<br/>SOC 2 Type II
            </div>
          </div>

          {/* Links */}
          {cols.map(col => (
            <div key={col.title}>
              <div className="text-[10px] font-black uppercase tracking-[0.15em] text-muted/50 mb-4">{col.title}</div>
              <ul className="space-y-2.5">
                {col.links.map(l => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-xs text-muted hover:text-snow transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="h-divider mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted/40">
          <span>&copy; {new Date().getFullYear()} Helix Technologies, Inc. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-muted transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-muted transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
