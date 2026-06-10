import type { Metadata } from 'next'
import { Mail, Phone, Briefcase } from 'lucide-react'
import ContactForm from './ContactForm'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the Helix team — sales, support, or partnerships.',
}

export default function ContactPage() {
  return (
    <div className="pt-16">
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <Reveal className="mb-10">
          <div className="badge-teal mb-5 w-fit">Contact</div>
          <h1 className="text-5xl md:text-6xl font-black text-snow leading-tight mb-3">
            Let&apos;s talk payments
          </h1>
          <p className="text-muted text-lg">
            Our team responds within one business day — usually faster.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12">
          <Reveal>
            <ContactForm />
          </Reveal>

          <div className="space-y-6 md:pt-2">
            {[
              { icon: Mail,     title: 'Support',      email: 'support@helixpay.io',  desc: 'Integration help, billing, account issues.' },
              { icon: Briefcase,title: 'Sales',         email: 'sales@helixpay.io',    desc: 'Demos, enterprise pricing, custom rates.' },
              { icon: Phone,    title: 'Partnerships',  email: 'partners@helixpay.io', desc: 'Integrations, referrals, co-marketing.' },
            ].map(item => (
              <Reveal key={item.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal/10 border border-teal/15 flex items-center justify-center shrink-0">
                  <item.icon size={15} className="text-teal" />
                </div>
                <div>
                  <div className="text-sm font-bold text-snow/70 mb-0.5">{item.title}</div>
                  <div className="text-sm text-teal mb-1">{item.email}</div>
                  <div className="text-xs text-muted">{item.desc}</div>
                </div>
              </Reveal>
            ))}

            <div className="pt-4 border-t border-rim">
              <div className="text-xs text-muted/40 leading-relaxed">
                Helix Technologies, Inc.<br />
                548 Market Street, Suite 1200<br />
                San Francisco, CA 94104
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
