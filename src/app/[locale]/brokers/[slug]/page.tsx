import { ExternalLink, Globe } from "lucide-react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { brokers, getBroker } from "@/data/brokers"
import { ReferralActions } from "@/features/brokers/referral-actions"
import { Link } from "@/i18n/navigation"

export function generateStaticParams() {
  return brokers.flatMap((broker) => [
    { slug: broker.slug, locale: "en" },
    { slug: broker.slug, locale: "vi" },
  ])
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const broker = getBroker(slug)
  return broker
    ? {
        title: `${broker.name} Referral Information`,
        description: broker.description,
      }
    : { title: "Broker Not Found" }
}

export default async function BrokerDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { slug } = await params
  const broker = getBroker(slug)
  if (!broker) notFound()

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <Link
        href="/brokers"
        className="text-sm text-emerald-400 hover:text-emerald-300"
      >
        ← All brokers
      </Link>
      <div className="mt-6 grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <div className="rounded-2xl border border-white/8 bg-[#102F28] p-6">
            <div className="grid size-16 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-xl font-bold text-white">
              {broker.shortName}
            </div>
            <h1 className="mt-5 text-4xl font-semibold text-white">
              {broker.name}
            </h1>
            <p className="mt-4 text-sm leading-7 text-[#A7B8AF]">
              {broker.description}
            </p>
            {broker.officialWebsite && (
              <a
                href={broker.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-white hover:bg-white/5"
              >
                <Globe className="size-4" />
                Official Website
                <ExternalLink className="size-4" />
              </a>
            )}
          </div>
          <div className="mt-5 rounded-2xl border border-white/8 bg-[#102F28] p-6">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-400">
              Rebate Information
            </p>
            <p className="mt-3 text-sm leading-7 text-[#A7B8AF]">
              {broker.rebateDescription}
            </p>
            {broker.regulatoryInformation && (
              <>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[.16em] text-emerald-400">
                  Available Information
                </p>
                <p className="mt-3 text-sm leading-7 text-[#A7B8AF]">
                  {broker.regulatoryInformation}
                </p>
              </>
            )}
          </div>
        </div>
        <ReferralActions
          url={broker.referralUrl}
          code={broker.referralCode}
          name={broker.name}
        />
      </div>
    </section>
  )
}
