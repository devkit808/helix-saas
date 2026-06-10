'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const leftLinks  = [
  { href: '/features', label: 'Features' },
  { href: '/pricing',  label: 'Pricing' },
  { href: '/about',    label: 'Developers' },
]
const rightLinks = [
  { href: '/about',    label: 'About' },
  { href: '/contact',  label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-void/80 backdrop-blur-xl border-b border-rim' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative">

          {/* Left nav links */}
          <nav className="hidden lg:flex items-center gap-1">
            {leftLinks.map(l => (
              <Link key={l.href} href={l.href}
                className="px-4 py-2 text-sm text-muted hover:text-snow transition-colors rounded-md hover:bg-white/[0.04]">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Center logo — absolutely centered */}
          <Link href="/"
            className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 select-none">
            <div className="relative w-7 h-7">
              <div className="absolute inset-0 rounded-full bg-grad-brand opacity-90 animate-spin-slow" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }} />
              <div className="absolute inset-[3px] rounded-full bg-void" />
            </div>
            <span className="text-lg font-black tracking-tight text-snow">HELIX</span>
          </Link>

          {/* Right: links + CTA */}
          <div className="hidden lg:flex items-center gap-1">
            {rightLinks.map(l => (
              <Link key={l.href} href={l.href}
                className="px-4 py-2 text-sm text-muted hover:text-snow transition-colors rounded-md hover:bg-white/[0.04]">
                {l.label}
              </Link>
            ))}
            <div className="w-px h-4 bg-white/10 mx-2" />
            <Link href="/contact" className="px-4 py-2 text-sm text-muted hover:text-snow transition-colors">
              Log in
            </Link>
            <Link href="/pricing" className="btn-primary ml-1 !py-2 !px-4 !text-sm">
              Get started
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button className="lg:hidden p-2 text-muted hover:text-snow ml-auto" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-void/95 backdrop-blur-xl pt-16 lg:hidden">
          <nav className="flex flex-col gap-1 p-6">
            {[...leftLinks, ...rightLinks].map(l => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="px-4 py-3 text-base text-muted hover:text-snow transition-colors rounded-lg hover:bg-white/[0.04]">
                {l.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <Link href="/contact" onClick={() => setOpen(false)} className="btn-ghost text-center justify-center">
                Log in
              </Link>
              <Link href="/pricing" onClick={() => setOpen(false)} className="btn-primary text-center justify-center">
                Get started free
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
