import type { Metadata } from 'next'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Helix Terms of Service — the rules that govern your use of the Helix payment platform.',
}

export default function TermsPage() {
  return (
    <div className="pt-16">
      <section className="py-20 px-6 max-w-3xl mx-auto">
        <Reveal>
          <div className="badge-teal mb-6 w-fit">Legal</div>
          <h1 className="text-4xl md:text-5xl font-black text-snow mb-4">Terms of Service</h1>
          <p className="text-muted mb-12">Last updated: January 1, 2025</p>
        </Reveal>

        <div className="space-y-10 text-sm text-muted leading-relaxed">
          {[
            {
              title: '1. Acceptance of Terms',
              content: 'By accessing or using the Helix payment platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree, you may not use our services. These terms apply to all users, including merchants, developers, and any other party who accesses the platform.',
            },
            {
              title: '2. Description of Services',
              content: 'Helix provides payment processing infrastructure enabling merchants to accept payments from customers worldwide. Services include payment acceptance, transaction processing, fraud detection, payout disbursement, reporting, and related developer APIs. Service availability and features may vary by region.',
            },
            {
              title: '3. Merchant Obligations',
              content: 'You agree to use our services only for lawful purposes and in accordance with these terms. You are responsible for maintaining accurate account information, securing your API credentials, complying with applicable laws including PCI DSS requirements, and ensuring your use of the platform does not facilitate illegal activity, money laundering, or transactions in prohibited categories.',
            },
            {
              title: '4. Fees and Payment',
              content: 'Transaction fees are charged as specified in your plan at the time of each transaction. Fees are non-refundable except as required by law. Helix reserves the right to modify fees with 30 days\' written notice. You authorize Helix to deduct fees from settlement amounts owed to you.',
            },
            {
              title: '5. Transaction Processing and Settlement',
              content: 'Helix will process transactions submitted through the API subject to fraud checks and compliance review. Settlement timelines vary by account status and region. Helix reserves the right to withhold funds, place rolling reserves, or delay settlement where fraud risk or chargeback exposure is elevated.',
            },
            {
              title: '6. Chargebacks and Disputes',
              content: 'You are liable for all chargebacks, refunds, and associated fees on transactions processed through your account. Helix may deduct chargeback amounts and fees from future settlements. Maintaining a chargeback ratio above 1% may result in account suspension or termination.',
            },
            {
              title: '7. Termination',
              content: 'Either party may terminate this agreement at any time with 30 days\' notice. Helix may suspend or terminate accounts immediately if fraudulent activity, policy violations, or legal concerns are identified. Upon termination, you remain liable for all fees and chargebacks incurred prior to termination.',
            },
            {
              title: '8. Limitation of Liability',
              content: 'To the maximum extent permitted by law, Helix shall not be liable for any indirect, incidental, special, consequential, or punitive damages. Our total liability shall not exceed the greater of $100 or the fees paid by you in the three months preceding the claim.',
            },
            {
              title: '9. Governing Law',
              content: 'These terms are governed by the laws of the State of California, United States, without regard to conflict of law provisions. Disputes shall be resolved through binding arbitration in San Francisco, California, except for injunctive relief which may be sought in any court of competent jurisdiction.',
            },
            {
              title: '10. Contact',
              content: 'Questions about these Terms may be directed to legal@helixpay.io or Helix Technologies, Inc., 548 Market Street, Suite 1200, San Francisco, CA 94104.',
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
