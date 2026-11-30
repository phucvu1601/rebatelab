import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { LegalDocument } from "@/shared/components/legal-document"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  return { title: t("riskTitle"), description: t("riskDescription") }
}

export default async function RiskPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Legal" })
  return (
    <LegalDocument
      eyebrow={t("riskEyebrow")}
      title={t("riskTitle")}
      paragraphs={t.raw("risk")}
    />
  )
}
