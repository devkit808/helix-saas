'use client'
import { useState } from 'react'
import { Send } from 'lucide-react'

export default function ContactForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="hcard p-8 flex flex-col items-center justify-center min-h-[300px] text-center">
        <div className="w-12 h-12 rounded-full bg-teal/15 flex items-center justify-center mb-4">
          <Send size={20} className="text-teal" />
        </div>
        <h3 className="text-lg font-bold text-snow mb-2">Message sent</h3>
        <p className="text-sm text-muted">We&apos;ll get back to you within one business day.</p>
      </div>
    )
  }

  return (
    <form className="hcard p-8 space-y-5" onSubmit={e => { e.preventDefault(); setSent(true) }}>
      <div className="grid sm:grid-cols-2 gap-5">
        {[['First name', 'text'], ['Last name', 'text']].map(([label, type]) => (
          <div key={label}>
            <label className="block text-xs font-semibold text-muted mb-2">{label}</label>
            <input type={type} placeholder={label}
              className="w-full bg-void border border-rim rounded-lg px-4 py-3 text-sm text-snow placeholder:text-muted/30 outline-none focus:border-teal/40 transition-colors" />
          </div>
        ))}
      </div>
      {[['Work email', 'email', 'you@company.com'], ['Company', 'text', 'Acme Inc.']].map(([label, type, ph]) => (
        <div key={label}>
          <label className="block text-xs font-semibold text-muted mb-2">{label}</label>
          <input type={type} placeholder={ph}
            className="w-full bg-void border border-rim rounded-lg px-4 py-3 text-sm text-snow placeholder:text-muted/30 outline-none focus:border-teal/40 transition-colors" />
        </div>
      ))}
      <div>
        <label className="block text-xs font-semibold text-muted mb-2">Message</label>
        <textarea rows={4} placeholder="Tell us about your use case..."
          className="w-full bg-void border border-rim rounded-lg px-4 py-3 text-sm text-snow placeholder:text-muted/30 outline-none focus:border-teal/40 transition-colors resize-none" />
      </div>
      <button type="submit" className="btn-primary w-full justify-center">
        Send message <Send size={14} />
      </button>
    </form>
  )
}
