import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { notFound } from "next/navigation"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { routing } from "@/i18n/routing"
import { Footer } from "@/shared/components/layout/footer"
import { Navbar } from "@/shared/components/layout/navbar"
import { ThemeProvider } from "@/shared/components/providers/theme-provider"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://rebatelab.io"),
  title: {
    default: "RebateLab – Trading Broker Partners & Rebate Information",
    template: "%s | RebateLab",
  },
  description:
    "Explore partner trading platforms, registration options, referral links, and rebate program information with RebateLab.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rebatelab.io",
    siteName: "RebateLab",
  },
  icons: { icon: "/favicon.ico" },
  alternates: { canonical: "https://rebatelab.io" },
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextIntlClientProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
