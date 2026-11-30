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
  return { title: t("privacyTitle"), description: t("privacyDescription") }
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Legal" })
  return (
    <LegalDocument
      eyebrow={t("eyebrow")}
      title={t("privacyTitle")}
      paragraphs={t.raw("privacy")}
    />
  )
}
