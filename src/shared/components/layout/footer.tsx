import { brokers } from "@/data/brokers"
import { Link } from "@/i18n/navigation"
import { RebateLogo } from "@/shared/components/icons/rebate-logo"

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#071C19]">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2.5 text-[#F4F7F5]"
              aria-label="RebateLab home"
            >
              <span className="grid size-9 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/8 text-emerald-400">
                <RebateLogo className="size-7" />
              </span>
              <span className="font-semibold">RebateLab</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#A7B8AF]">
              An independent partner platform helping visitors discover trading
              brokers and partner registration options.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link className="text-[#A7B8AF] hover:text-white" href="/brokers">
                Broker Directory
              </Link>
              <Link className="text-[#A7B8AF] hover:text-white" href="/faq">
                FAQ
              </Link>
              <Link className="text-[#A7B8AF] hover:text-white" href="/about">
                About
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Brokers</h3>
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
            <h3 className="text-sm font-semibold text-white">Legal</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link
                className="text-[#A7B8AF] hover:text-white"
                href="/legal/terms"
              >
                Terms & Conditions
              </Link>
              <Link
                className="text-[#A7B8AF] hover:text-white"
                href="/legal/privacy"
              >
                Privacy Policy
              </Link>
              <Link
                className="text-[#A7B8AF] hover:text-white"
                href="/legal/risk-disclosure"
              >
                Risk Disclosure
              </Link>
              <Link
                className="text-[#A7B8AF] hover:text-white"
                href="/affiliate-disclosure"
              >
                Affiliate Disclosure
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/8 pt-6 text-xs leading-5 text-[#A7B8AF]">
          <p>
            <strong className="text-[#F0B90B]">Risk warning:</strong> Trading
            Forex and CFDs involves significant risk and may result in the loss
            of invested capital. Rebates are subject to broker program terms.
          </p>
          <p className="mt-3">
            © {new Date().getFullYear()} RebateLab. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
