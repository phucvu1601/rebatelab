"use client"

import { useTranslations } from "next-intl"
import { brokers } from "@/data/brokers"
import { Link } from "@/i18n/navigation"
import { RebateLogo } from "@/shared/components/icons/rebate-logo"

export function Footer() {
  const t = useTranslations("Footer")
  const nav = useTranslations("Navigation")

  return (
    <footer className="border-t border-white/8 bg-[#071C19]">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2.5 text-[#F4F7F5]"
              aria-label={nav("homeLabel")}
            >
              <span className="grid size-9 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/8 text-emerald-400">
                <RebateLogo className="size-7" />
              </span>
              <span className="font-semibold">RebateLab</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#A7B8AF]">
              {t("description")}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">{t("explore")}</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link className="text-[#A7B8AF] hover:text-white" href="/brokers">
                {t("brokerDirectory")}
              </Link>
              <Link className="text-[#A7B8AF] hover:text-white" href="/faq">
                {t("faq")}
              </Link>
              <Link className="text-[#A7B8AF] hover:text-white" href="/about">
                {t("about")}
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">{t("brokers")}</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              {brokers.map((broker) => (
                <Link
                  key={broker.id}
                  className="text-[#A7B8AF] hover:text-white"
                  href={`/brokers/${broker.slug}`}
                >
                  {broker.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">{t("legal")}</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link
                className="text-[#A7B8AF] hover:text-white"
                href="/legal/terms"
              >
                {t("terms")}
              </Link>
              <Link
                className="text-[#A7B8AF] hover:text-white"
                href="/legal/privacy"
              >
                {t("privacy")}
              </Link>
              <Link
                className="text-[#A7B8AF] hover:text-white"
                href="/legal/risk-disclosure"
              >
                {t("riskDisclosure")}
              </Link>
              <Link
                className="text-[#A7B8AF] hover:text-white"
                href="/affiliate-disclosure"
              >
                {t("affiliateDisclosure")}
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/8 pt-6 text-xs leading-5 text-[#A7B8AF]">
          <p>
            <strong className="text-[#F0B90B]">{t("riskWarningLabel")}</strong>{" "}
            {t("riskWarning")}
          </p>
          <p className="mt-3">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>
    </footer>
  )
}
