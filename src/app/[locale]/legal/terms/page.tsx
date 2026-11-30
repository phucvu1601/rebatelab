import type { Metadata } from "next"
export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Initial terms and conditions for using RebateLab.",
}
export default function TermsPage() {
  return (
    <Legal title="Terms and Conditions">
      <p>
        RebateLab is an independent Introducing Broker/affiliate platform, not a
        broker or exchange. Content is provided for general informational
        purposes only.
      </p>
      <p>
        RebateLab may receive compensation from partner brokers when visitors
        register through referral links. No profit or investment outcome is
        guaranteed.
      </p>
      <p>
        Trading Forex and CFDs involves significant risk and may not be suitable
        for everyone. Leverage can amplify both profits and losses.
      </p>
      <p>
        Broker availability and services vary by jurisdiction. Users must meet
        applicable legal age and eligibility requirements, including being at
        least 18 where applicable.
      </p>
      <p>
        These terms are an initial template and should be reviewed for the
        relevant jurisdictions before publication.
      </p>
    </Legal>
  )
}
function Legal({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
        Legal information
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-white">{title}</h1>
      <div className="mt-8 space-y-5 text-sm leading-7 text-[#A7B8AF]">
        {children}
      </div>
    </article>
  )
}
