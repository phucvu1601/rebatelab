"use client"

import { ArrowUpRight, BadgeCheck } from "lucide-react"
import { useTranslations } from "next-intl"
import type { Broker } from "@/data/brokers"
import { Link } from "@/i18n/navigation"

export function BrokerCard({ broker }: { broker: Broker }) {
  const t = useTranslations("Brokers")

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/8 bg-[#102F28] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/25 hover:shadow-[0_16px_50px_rgba(16,185,129,.08)]">
      <div className="flex items-start justify-between">
        <div className="grid size-14 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-lg font-bold text-white">
          {broker.shortName}
        </div>
        {broker.isActive && (
          <span className="flex items-center gap-1 rounded-full border border-emerald-400/15 bg-emerald-400/8 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
            <BadgeCheck className="size-3.5" />
            {t("partnerData")}
          </span>
        )}
      </div>
      <h3 className="mt-5 text-xl font-semibold text-white">{broker.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-[#A7B8AF]">
        {t(`descriptions.${broker.id}`)}
      </p>
      <Link
        href={`/brokers/${broker.slug}`}
        className="mt-6 flex items-center justify-between rounded-lg border border-white/8 px-4 py-3 text-sm font-semibold text-[#F4F7F5] transition group-hover:border-emerald-400/20 group-hover:bg-emerald-400/5"
      >
        {t("viewDetails")} <ArrowUpRight className="size-4 text-emerald-400" />
      </Link>
    </article>
  )
}

export function BrokerGrid({ items }: { items: Broker[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((broker) => (
        <BrokerCard key={broker.id} broker={broker} />
      ))}
    </div>
  )
}
