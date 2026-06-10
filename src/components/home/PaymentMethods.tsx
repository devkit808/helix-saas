import Reveal from '@/components/Reveal'

const methods = [
  { name: 'Visa',            color: '#1a1f71' },
  { name: 'Mastercard',      color: '#eb001b' },
  { name: 'Amex',            color: '#007bc1' },
  { name: 'PayPal',          color: '#0070ba' },
  { name: 'Apple Pay',       color: '#999999' },
  { name: 'Google Pay',      color: '#4285f4' },
  { name: 'SEPA',            color: '#0d6da0' },
  { name: 'Klarna',          color: '#ffb3c7' },
  { name: 'Stripe',          color: '#635bff' },
  { name: 'ACH',             color: '#2fa84f' },
  { name: 'iDEAL',           color: '#cc0066' },
  { name: 'Bancontact',      color: '#005498' },
  { name: 'Sofort',          color: '#ef6c00' },
  { name: 'WeChat Pay',      color: '#09bb07' },
  { name: 'Alipay',          color: '#1677ff' },
  { name: 'BLIK',            color: '#e2001a' },
]

export default function PaymentMethods() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-snow mb-3">
            Every payment method,<br/>out of the box
          </h2>
          <p className="text-muted">
            One API. All the payment methods your customers trust.
          </p>
        </Reveal>

        <Reveal dir="scale">
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2">
            {methods.map((m) => (
              <div key={m.name}
                className="hcard flex items-center justify-center py-3 px-2 text-xs font-bold text-muted hover:text-snow transition-colors text-center">
                {m.name}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8 text-center">
          <p className="text-xs text-muted">
            + 50 more payment methods available. Coverage expands monthly.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
