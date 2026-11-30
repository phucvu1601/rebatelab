import type { MetadataRoute } from "next"
import { brokers } from "@/data/brokers"
import { routing } from "@/i18n/routing"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = routing.locales
  const paths = [
    "",
    "/brokers",
    "/about",
    "/faq",
    "/legal/terms",
    "/legal/privacy",
    "/legal/risk-disclosure",
    "/affiliate-disclosure",
  ]
  return locales.flatMap((locale) => [
    ...paths.map((path) => ({
      url: `https://rebatelab.io/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...brokers.map((broker) => ({
      url: `https://rebatelab.io/${locale}/brokers/${broker.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ])
}
