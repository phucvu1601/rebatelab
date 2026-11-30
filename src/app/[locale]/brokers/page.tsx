import type { Metadata } from "next"
import { brokers } from "@/data/brokers"
import { BrokerGrid } from "@/features/brokers/broker-card"

export const metadata: Metadata = {
  title: "Explore Partner Brokers",
  description:
    "Compare partner trading platforms and explore their registration options.",
}

export default function BrokersPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="mb-9">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
          Broker directory
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-white">
          Explore Our Partner Brokers
        </h1>
        <p className="mt-4 text-[#A7B8AF]">
          Compare partner platforms and explore their registration options.
        </p>
      </div>
      <BrokerGrid items={brokers} />
    </section>
  )
}
