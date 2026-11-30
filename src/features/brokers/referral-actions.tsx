"use client"

import { Check, Copy, Download, ExternalLink } from "lucide-react"
import Image from "next/image"
import QRCode from "qrcode"
import { useEffect, useState } from "react"

export function ReferralActions({
  url,
  code,
  name,
}: {
  url: string | null
  code: string | null
  name: string
}) {
  const [copied, setCopied] = useState<string | null>(null)
  const [qr, setQr] = useState<string | null>(null)

  useEffect(() => {
    if (!url) {
      setQr(null)
      return
    }
    QRCode.toDataURL(url, {
      width: 280,
      margin: 2,
      color: { dark: "#071C19", light: "#F4F7F5" },
    })
      .then(setQr)
      .catch(() => setQr(null))
  }, [url])

  async function copy(value: string, kind: string) {
    await navigator.clipboard.writeText(value)
    setCopied(kind)
    window.setTimeout(() => setCopied(null), 1800)
  }

  function downloadQr() {
    if (!qr) return
    const anchor = document.createElement("a")
    anchor.href = qr
    anchor.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-referral-qr.png`
    anchor.click()
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-2xl border border-white/8 bg-[#102F28] p-5">
        <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-400">
          Referral Link
        </p>
        {url ? (
          <>
            <div className="mt-4 break-all rounded-lg border border-white/8 bg-black/10 px-4 py-3 text-sm text-[#A7B8AF]">
              {url}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => copy(url, "link")}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-white hover:bg-white/5"
              >
                {copied === "link" ? (
                  <Check className="size-4 text-emerald-400" />
                ) : (
                  <Copy className="size-4" />
                )}
                {copied === "link" ? "Copied" : "Copy Link"}
              </button>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#10B981] px-4 text-sm font-semibold text-[#071C19] hover:bg-[#34D399]"
              >
                Open Registration <ExternalLink className="size-4" />
              </a>
            </div>
          </>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-white/10 px-4 py-6 text-sm text-[#A7B8AF]">
            Referral link coming soon. No unverified link is displayed.
          </div>
        )}
      </section>

      {code && (
        <section className="rounded-2xl border border-white/8 bg-[#102F28] p-5">
          <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-400">
            Referral Code
          </p>
          <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-white/8 bg-black/10 px-4 py-3">
            <code className="text-lg font-semibold tracking-wider text-white">
              {code}
            </code>
            <button
              type="button"
              onClick={() => copy(code, "code")}
              className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 text-white hover:bg-white/5"
              aria-label="Copy referral code"
            >
              {copied === "code" ? (
                <Check className="size-4 text-emerald-400" />
              ) : (
                <Copy className="size-4" />
              )}
            </button>
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-white/8 bg-[#102F28] p-5 lg:col-span-2">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-400">
              QR Code
            </p>
            <p className="mt-2 text-sm text-[#A7B8AF]">
              {url
                ? "Scan to open the configured referral URL."
                : "QR generation is unavailable until a referral URL is configured."}
            </p>
          </div>
          {qr && (
            <button
              type="button"
              onClick={downloadQr}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-white hover:bg-white/5"
            >
              <Download className="size-4" />
              Download PNG
            </button>
          )}
        </div>
        {qr ? (
          <Image
            src={qr}
            alt={`${name} referral QR code`}
            width={224}
            height={224}
            unoptimized
            className="mt-5 size-56 rounded-xl border border-white/10 bg-[#F4F7F5] p-3"
          />
        ) : (
          <div className="mt-5 grid size-56 place-items-center rounded-xl border border-dashed border-white/10 text-center text-sm text-[#A7B8AF]">
            Coming Soon
          </div>
        )}
      </section>
    </div>
  )
}
