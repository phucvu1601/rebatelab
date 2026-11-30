import type { Metadata } from "next"
import { FAQAccordion } from "@/features/faq/faq-accordion"
export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about RebateLab, partner brokers, referrals, rebates, and registration.",
}
const faqs = [
  [
    "What is RebateLab?",
    "RebateLab is an independent affiliate and Introducing Broker partner platform. It provides information and access to configured registration resources; it is not a broker or exchange.",
  ],
  [
    "What is an Introducing Broker?",
    "An Introducing Broker refers prospective clients to a broker under a partner arrangement. The broker controls account services, eligibility, and applicable terms.",
  ],
  [
    "What is a trading rebate?",
    "A trading rebate is a potential compensation or credit described under a broker's applicable program. Actual availability and calculation depend on the broker.",
  ],
  [
    "How do I register through RebateLab?",
    "Open a broker's detail page and use its configured official registration or referral link. Complete the broker's own identity and account verification process.",
  ],
  [
    "How does the referral code work?",
    "If a referral code is configured, enter it in the broker registration flow where supported. Acceptance and application remain subject to the broker's systems and terms.",
  ],
  [
    "Do all referral links and codes currently work?",
    "No. Broker referral links and codes shown here are only displayed when configured. Missing information is clearly marked as coming soon or unavailable.",
  ],
  [
    "How are QR codes created?",
    "QR codes are generated locally from a configured referral URL and contain no fabricated registration destination.",
  ],
  [
    "Am I eligible for a rebate?",
    "Eligibility is determined by the relevant broker and its applicable program terms. RebateLab cannot guarantee eligibility, payment, or outcomes.",
  ],
  [
    "How are payments or rebates handled?",
    "Payment methods and timing are determined by the relevant broker program. Review its current terms before registering or trading.",
  ],
]
export default function FAQPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
        Help center
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-white">
        Frequently Asked Questions
      </h1>
      <p className="mt-4 text-[#A7B8AF]">
        Clear answers for using RebateLab and understanding partner information.
      </p>
      <div className="mt-9">
        <FAQAccordion
          items={faqs.map(([question, answer]) => ({ question, answer }))}
        />
      </div>
    </section>
  )
}
