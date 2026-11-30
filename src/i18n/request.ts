import { notFound } from "next/navigation"
import * as rootParams from "next/root-params"
import { hasLocale } from "next-intl"
import { getRequestConfig } from "next-intl/server"
import enMessages from "../../messages/en.json"
import viMessages from "../../messages/vi.json"
import { routing } from "./routing"

const messages = {
  en: enMessages,
  vi: viMessages,
}

export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const paramValue = await rootParams.locale()
    if (hasLocale(routing.locales, paramValue)) {
      locale = paramValue
    } else {
      notFound()
    }
  }

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  return {
    locale,
    messages: locale === "vi" ? messages.vi : messages.en,
  }
})
