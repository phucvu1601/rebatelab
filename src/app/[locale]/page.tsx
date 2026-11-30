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
import { getTranslations } from "next-intl/server"
import { brokers } from "@/data/brokers"
import { BrokerGrid } from "@/features/brokers/broker-card"
import { FAQAccordion } from "@/features/faq/faq-accordion"
import { HeroIllustration } from "@/features/home/hero-illustration"
import { Link } from "@/i18n/navigation"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  return {
    title: t("homeTitle"),
    description: t("homeDescription"),
  }
}

const steps = [
  { icon: Search, id: "choose" },
  { icon: MousePointerClick, id: "register" },
  { icon: UserRoundPlus, id: "complete" },
  { icon: WalletCards, id: "eligibility" },
]

const faqs = [
  ["whatIsRebateLab", "whatIsRebateLab"],
  ["ibPreview", "ibPreview"],
  ["rebatePreview", "rebatePreview"],
  ["registerPreview", "registerPreview"],
  ["codePreview", "codePreview"],
  ["isBroker", "isBroker"],
]

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "HomePage" })
  const faqT = await getTranslations({ locale, namespace: "FAQs" })

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="absolute left-[-12rem] top-[-14rem] size-[38rem] rounded-full bg-emerald-400/[.07] blur-[100px]" />
        <div className="mx-auto grid min-h-[610px] max-w-7xl items-center gap-8 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/5 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <BadgeCheck className="size-3.5" />
              {t("eyebrow")}
            </div>
            <h1 className="mt-6 max-w-xl text-5xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl">
              {t("headlineFirst")}
              <br />
              <span className="text-[#34D399]">{t("headlineSecond")}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#A7B8AF]">
              {t("description")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/brokers"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#10B981] px-5 text-sm font-semibold text-[#071C19] transition hover:bg-[#34D399]"
              >
                {t("exploreBrokers")} <ArrowRight className="size-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center rounded-lg border border-white/10 bg-white/[.02] px-5 text-sm font-semibold text-white transition hover:bg-white/[.06]"
              >
                {t("howItWorksLink")}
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
              {t("partnerEyebrow")}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              {t("partnerTitle")}
            </h2>
            <p className="mt-3 text-[#A7B8AF]">{t("partnerDescription")}</p>
          </div>
          <BrokerGrid items={brokers} />
          <div className="mt-7 text-center">
            <Link
              href="/brokers"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              {t("viewAllBrokers")} <ArrowRight className="size-4" />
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
              {t("stepsEyebrow")}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              {t("stepsTitle")}
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: StepIcon, id: stepKey }, index) => {
              return (
                <article
                  key={stepKey}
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
                    {t(`steps.${stepKey}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#A7B8AF]">
                    {t(`steps.${stepKey}.description`)}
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
              {t("whyEyebrow")}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              {t("whyTitle")}
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: CircleCheck, id: "access" },
              { icon: ShieldCheck, id: "transparent" },
              { icon: BadgeCheck, id: "convenient" },
            ].map(({ icon: FeatureIcon, id: featureKey }) => {
              return (
                <article
                  key={featureKey}
                  className="rounded-2xl border border-white/8 bg-[#102F28] p-6"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-emerald-400/10 text-emerald-400">
                    <FeatureIcon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-semibold text-white">
                    {t(`features.${featureKey}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#A7B8AF]">
                    {t(`features.${featureKey}.description`)}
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
              {t("faqEyebrow")}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              {t("faqTitle")}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#A7B8AF]">
              {t("faqDescription")}
            </p>
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400"
            >
              {t("viewFullFaq")} <ArrowRight className="size-4" />
            </Link>
          </div>
          <FAQAccordion
            items={faqs.map(([questionKey, answerKey]) => ({
              question: faqT(`${questionKey}.question`),
              answer: faqT(`${answerKey}.answer`),
            }))}
          />
        </div>
      </section>
    </>
  )
}
