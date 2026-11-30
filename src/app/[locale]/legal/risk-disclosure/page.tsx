import type { Metadata } from "next"
export const metadata: Metadata = {
  title: "Risk Disclosure",
  description: "Important risk information for Forex and CFD trading.",
}
export default function RiskPage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#F0B90B]">
        Important risk information
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-white">
        Risk Disclosure
      </h1>
      <div className="mt-8 space-y-5 text-sm leading-7 text-[#A7B8AF]">
        <p>
          Trading Forex and CFDs involves significant risk and may not be
          suitable for everyone. Leverage can amplify both profits and losses,
          potentially exceeding the initial investment.
        </p>
        <p>
          No profit or investment outcome is guaranteed. Rebates or partner
          programs do not protect users against trading losses or compensate for
          market risk.
        </p>
        <p>
          Broker availability and services vary by jurisdiction. Visitors should
          independently review current broker terms, regulatory information,
          fees, and eligibility requirements.
        </p>
        <p>
          RebateLab is not a broker or financial adviser and does not provide
          investment, legal, or tax advice.
        </p>
      </div>
    </article>
  )
}
