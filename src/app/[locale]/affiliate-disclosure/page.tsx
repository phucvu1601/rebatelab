import type { Metadata } from "next"
export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "Disclosure of RebateLab's partner and compensation relationships.",
}
export default function AffiliatePage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
        Transparency
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-white">
        Affiliate Disclosure
      </h1>
      <div className="mt-8 space-y-5 text-sm leading-7 text-[#A7B8AF]">
        <p>
          RebateLab is an independent IB and affiliate platform. It may receive
          compensation or rebates from partner brokers when visitors register or
          trade through configured partner links.
        </p>
        <p>
          The presence of a broker or link does not mean RebateLab is a broker,
          is officially endorsed by the broker, or guarantees account acceptance
          or rebate eligibility.
        </p>
        <p>
          Rebate eligibility, payments, account conditions, and partner terms
          are controlled by the relevant broker and may change.
        </p>
      </div>
    </article>
  )
}
