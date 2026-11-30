import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { FAQAccordion } from "@/features/faq/faq-accordion"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  return { title: t("faqTitle"), description: t("faqDescription") }
}

const faqs = [
  "whatIsRebateLab",
  "whatIsIb",
  "whatIsRebate",
  "register",
  "referralCode",
  "linksAvailable",
  "qrCodes",
  "eligibility",
  "payments",
]

export default async function FAQPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "FAQPage" })
  const faqT = await getTranslations({ locale, namespace: "FAQs" })

  return (
    <section className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
        {t("eyebrow")}
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-white">{t("title")}</h1>
      <p className="mt-4 text-[#A7B8AF]">{t("description")}</p>
      <div className="mt-9">
        <FAQAccordion
          items={faqs.map((key) => ({
            question: faqT(`${key}.question`),
            answer: faqT(`${key}.answer`),
          }))}
        />
      </div>
    </section>
  )
}
