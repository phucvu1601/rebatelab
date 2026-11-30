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
  return { title: t("termsTitle"), description: t("termsDescription") }
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Legal" })
  return (
    <LegalDocument
      eyebrow={t("eyebrow")}
      title={t("termsTitle")}
      paragraphs={t.raw("terms")}
    />
  )
}
