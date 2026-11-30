"use client"

import { Menu, X } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { Link } from "@/i18n/navigation"
import { RebateLogo } from "@/shared/components/icons/rebate-logo"
import { LocaleSelector } from "@/shared/components/layout/header/locale-selector"

const links = [
  { href: "/", label: "home" },
  { href: "/brokers", label: "brokers" },
  { href: "/#how-it-works", label: "howItWorks" },
  { href: "/faq", label: "faq" },
  { href: "/about", label: "about" },
]

export function Navbar() {
  const t = useTranslations("Navigation")
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#071C19]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold text-[#F4F7F5]"
          aria-label={t("homeLabel")}
        >
          <span className="grid size-9 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/8 text-emerald-400">
            <RebateLogo className="size-7" />
          </span>
          <span className="text-lg tracking-tight">RebateLab</span>
        </Link>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label={t("primaryLabel")}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[#A7B8AF] transition-colors hover:text-white"
            >
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LocaleSelector />
          <Link
            href="/brokers"
            className="rounded-lg bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-[#071C19] transition hover:bg-[#34D399]"
          >
            {t("exploreBrokers")}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid size-10 place-items-center rounded-lg border border-white/10 text-white md:hidden"
          aria-expanded={open}
          aria-label={open ? t("closeMenu") : t("openMenu")}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-white/8 bg-[#071C19] px-5 py-5 md:hidden"
          aria-label={t("mobileLabel")}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-[#A7B8AF] hover:bg-white/5 hover:text-white"
              >
                {t(link.label)}
              </Link>
            ))}
            <div className="mt-3 flex items-center justify-between">
              <LocaleSelector />
              <Link
                href="/brokers"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-[#071C19]"
              >
                {t("exploreBrokers")}
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
