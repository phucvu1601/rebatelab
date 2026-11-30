import type { Metadata } from "next"
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy information for RebateLab visitors.",
}
export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
        Legal information
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-white">Privacy Policy</h1>
      <div className="mt-8 space-y-5 text-sm leading-7 text-[#A7B8AF]">
        <p>
          This MVP does not require accounts or collect trading credentials.
          Referral links may lead to third-party broker websites whose privacy
          practices apply.
        </p>
        <p>
          We may use basic technical information and cookies for site operation
          and analytics if implemented. Any analytics or contact collection
          should be disclosed before production use.
        </p>
        <p>
          Do not submit sensitive personal or financial information through this
          website. Account and identity verification should occur only on the
          relevant broker's official platform.
        </p>
        <p>
          This initial policy template should be reviewed for the relevant
          jurisdictions before publication.
        </p>
      </div>
    </article>
  )
}
