import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  return { title: t("aboutTitle"), description: t("aboutDescription") }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "AboutPage" })
  return (
    <section className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-400">
        {t("eyebrow")}
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-white">{t("title")}</h1>
      <div className="mt-8 space-y-5 text-base leading-8 text-[#A7B8AF]">
        <p>{t("intro")}</p>
        <p>{t("missionDescription")}</p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-white/8 bg-[#102F28] p-6">
          <h2 className="font-semibold text-white">{t("missionTitle")}</h2>
          <p className="mt-3 text-sm leading-7 text-[#A7B8AF]">
            {t("principles")}
          </p>
        </article>
        <article className="rounded-2xl border border-white/8 bg-[#102F28] p-6">
          <h2 className="font-semibold text-white">{t("affiliateTitle")}</h2>
          <p className="mt-3 text-sm leading-7 text-[#A7B8AF]">
            {t("affiliateDescription")}
          </p>
        </article>
      </div>
    </section>
  )
}
