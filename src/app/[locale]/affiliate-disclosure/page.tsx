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
  return { title: t("affiliateTitle"), description: t("affiliateDescription") }
}

export default async function AffiliatePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({
    locale,
    namespace: "AffiliateDisclosurePage",
  })
  return (
    <LegalDocument
      eyebrow={t("eyebrow")}
      title={t("title")}
      paragraphs={t.raw("paragraphs")}
    />
  )
}
