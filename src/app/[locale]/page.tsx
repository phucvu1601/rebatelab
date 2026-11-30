import {
  ArrowRight,
  BadgeCheck,
  CircleCheck,
  MousePointerClick,
  Search,
  ShieldCheck,
  UserRoundPlus,
  WalletCards,
} from "lucide-react"
import type { Metadata } from "next"
import { brokers } from "@/data/brokers"
import { BrokerGrid } from "@/features/brokers/broker-card"
import { FAQAccordion } from "@/features/faq/faq-accordion"
import { HeroIllustration } from "@/features/home/hero-illustration"
import { Link } from "@/i18n/navigation"

export const metadata: Metadata = {
  title: "RebateLab – Trading Broker Partners & Rebate Information",
  description:
    "Explore partner trading platforms, registration options, referral links, and rebate program information with RebateLab.",
}

const steps = [
  [Search, "Choose a Broker", "Compare available partner platforms."],
  [
    MousePointerClick,
    "Register via RebateLab",
    "Use the configured referral or registration option.",
  ],
  [
    UserRoundPlus,
    "Complete Registration",
    "Create and verify your account according to broker requirements.",
  ],
  [
    WalletCards,
    "Check Eligibility",
    "Confirm rebate conditions directly with the broker program.",
  ],
]

const faqs = [
  [
    "What is RebateLab?",
    "RebateLab is an independent partner platform that helps visitors discover trading brokers and access available referral and rebate information.",
  ],
  [
    "What is an Introducing Broker?",
    "An Introducing Broker introduces prospective clients to a broker and may receive compensation under an applicable partner arrangement.",
  ],
  [
    "What is a trading rebate?",
    "A trading rebate is a type of compensation or return described in a broker's applicable partner or rebate program. Terms vary by broker.",
  ],
  [
    "How do I register through RebateLab?",
    "Choose a broker, open its details page, and use the configured registration link or referral code when available.",
  ],
  [
    "How does the referral code work?",
    "Where a code is configured, enter it in the relevant broker registration field. The broker determines whether it is accepted and how it is applied.",
  ],
  [
    "Is RebateLab a broker?",
    "No. RebateLab is not a broker, exchange, or financial advisory service.",
  ],
]

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="absolute left-[-12rem] top-[-14rem] size-[38rem] rounded-full bg-emerald-400/[.07] blur-[100px]" />
        <div className="mx-auto grid min-h-[610px] max-w-7xl items-center gap-8 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/5 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <BadgeCheck className="size-3.5" />
              Independent IB partner platform
            </div>
            <h1 className="mt-6 max-w-xl text-5xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl">
              Trade Smarter.
              <br />
              <span className="text-[#34D399]">Get More Back.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#A7B8AF]">
              Discover trading platforms and explore available rebate
              opportunities through RebateLab&apos;s partner network.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/brokers"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#10B981] px-5 text-sm font-semibold text-[#071C19] transition hover:bg-[#34D399]"
              >
                Explore Brokers <ArrowRight className="size-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center rounded-lg border border-white/10 bg-white/[.02] px-5 text-sm font-semibold text-white transition hover:bg-white/[.06]"
              >
                How It Works
              </a>
            </div>
          </div>
          <HeroIllustration />
        </div>
      </section>

      <section className="border-b border-white/8 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
              Partner network
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              Our Partner Brokers
            </h2>
            <p className="mt-3 text-[#A7B8AF]">
              Explore our network of trading platform partners.
            </p>
          </div>
          <BrokerGrid items={brokers} />
          <div className="mt-7 text-center">
            <Link
              href="/brokers"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              View all brokers <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-b border-white/8 bg-[#0A211D] py-20"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
              Simple process
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              How It Works
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([Icon, title, text], index) => {
              const StepIcon = Icon as typeof Search
              return (
                <article
                  key={String(title)}
                  className="relative rounded-2xl border border-white/8 bg-[#102F28] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-emerald-400/10 text-emerald-400">
                      <StepIcon className="size-5" />
                    </span>
                    <span className="text-sm font-mono text-white/20">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-semibold text-white">
                    {String(title)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#A7B8AF]">
                    {String(text)}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-white/8 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-9">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
              Why RebateLab
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              Clear access, clear information
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [
                CircleCheck,
                "Easy Access",
                "Find partner registration links in one place.",
              ],
              [
                ShieldCheck,
                "Transparent Information",
                "Clearly understand available referral and rebate terms.",
              ],
              [
                BadgeCheck,
                "Convenient Registration",
                "Access referral links, codes, and QR codes from one place.",
              ],
            ].map(([Icon, title, text]) => {
              const FeatureIcon = Icon as typeof CircleCheck
              return (
                <article
                  key={String(title)}
                  className="rounded-2xl border border-white/8 bg-[#102F28] p-6"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-emerald-400/10 text-emerald-400">
                    <FeatureIcon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-semibold text-white">
                    {String(title)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#A7B8AF]">
                    {String(text)}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              Common questions
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#A7B8AF]">
              Learn how RebateLab partner information and referral options work.
            </p>
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400"
            >
              View full FAQ <ArrowRight className="size-4" />
            </Link>
          </div>
          <FAQAccordion
            items={faqs.map(([question, answer]) => ({ question, answer }))}
          />
        </div>
      </section>
    </>
  )
}
