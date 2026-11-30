import type { Metadata } from "next"
export const metadata: Metadata = {
  title: "About RebateLab",
  description:
    "Learn about RebateLab's role as an independent partner platform.",
}
export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
        About us
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-white">
        An independent partner platform
      </h1>
      <div className="mt-8 space-y-5 text-base leading-8 text-[#A7B8AF]">
        <p>
          RebateLab is an independent partner platform that helps visitors
          discover online trading brokers and access available partner
          registration programs.
        </p>
        <p>
          Our goal is to make broker information, referral links, and
          rebate-related information easier to access through a simple and
          transparent experience.
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-white/8 bg-[#102F28] p-6">
          <h2 className="font-semibold text-white">Our mission</h2>
          <p className="mt-3 text-sm leading-7 text-[#A7B8AF]">
            Present partner options and referral resources clearly, without
            obscuring broker terms or risks.
          </p>
        </article>
        <article className="rounded-2xl border border-white/8 bg-[#102F28] p-6">
          <h2 className="font-semibold text-white">Affiliate relationship</h2>
          <p className="mt-3 text-sm leading-7 text-[#A7B8AF]">
            RebateLab may receive compensation when visitors register through
            configured partner links. This does not make RebateLab a broker or
            the partner firm's representative.
          </p>
        </article>
      </div>
    </section>
  )
}
