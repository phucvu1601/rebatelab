import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { brokers } from "@/data/brokers"
import { BrokerGrid } from "@/features/brokers/broker-card"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  return {
    title: t("brokersTitle"),
    description: t("brokersDescription"),
  }
}

export default async function BrokersPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "BrokerDirectory" })
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="mb-9">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
          {t("eyebrow")}
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-white">{t("title")}</h1>
        <p className="mt-4 text-[#A7B8AF]">{t("description")}</p>
      </div>
      <BrokerGrid items={brokers} />
    </section>
  )
}
