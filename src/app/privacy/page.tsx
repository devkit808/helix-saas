import type { Metadata } from 'next'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Helix Privacy Policy — how we collect, use, and protect your data.',
}

export default function PrivacyPage() {
  return (
    <div className="pt-16">
      <section className="py-20 px-6 max-w-3xl mx-auto">
        <Reveal>
          <div className="badge-teal mb-6 w-fit">Legal</div>
          <h1 className="text-4xl md:text-5xl font-black text-snow mb-4">Privacy Policy</h1>
          <p className="text-muted mb-12">Last updated: January 1, 2025</p>
        </Reveal>

        <div className="space-y-10 text-sm text-muted leading-relaxed">
          {[
            {
              title: '1. Information We Collect',
              content: 'We collect information you provide directly to us when creating an account, processing transactions, or contacting support — including name, email address, payment information, and company details. We also collect technical data such as IP addresses, browser type, and usage patterns through cookies and similar technologies.',
            },
            {
              title: '2. How We Use Your Information',
              content: 'We use collected information to provide, maintain, and improve our payment processing services; process transactions and send related notices; respond to comments, questions, and requests; monitor and analyze usage patterns; detect, investigate, and prevent fraudulent transactions; and comply with legal obligations.',
            },
            {
              title: '3. Payment Data Security',
              content: 'Helix is certified as a PCI DSS Level 1 service provider, the highest level of certification available in the payments industry. All payment card data is encrypted using AES-256 and transmitted using TLS 1.2 or higher. We never store full card numbers on our servers.',
            },
            {
              title: '4. Data Sharing',
              content: 'We do not sell, trade, or rent your personal information to third parties. We may share information with service providers who assist in our operations, when required by law or to protect rights, or in connection with a business transaction such as a merger. All third-party providers are bound by contractual data protection obligations.',
            },
            {
              title: '5. Data Retention',
              content: 'We retain your information for as long as your account is active or as needed to provide services. Transaction records are retained for a minimum of seven years to comply with financial regulations. You may request deletion of non-required data at any time.',
            },
            {
              title: '6. Your Rights',
              content: 'Depending on your location, you may have the right to access, correct, or delete your personal data; object to certain processing; request data portability; and withdraw consent. To exercise these rights, contact our privacy team at privacy@helixpay.io. We will respond within 30 days.',
            },
            {
              title: '7. Cookies',
              content: 'We use cookies and similar tracking technologies to track activity on our services and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. Refusing cookies may affect some features of our service.',
            },
            {
              title: '8. Contact Us',
              content: 'If you have questions about this Privacy Policy, please contact us at privacy@helixpay.io or write to: Helix Technologies, Inc., 548 Market Street, Suite 1200, San Francisco, CA 94104.',
            },
          ].map(section => (
            <Reveal key={section.title}>
              <h2 className="text-base font-bold text-snow mb-3">{section.title}</h2>
              <p>{section.content}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
