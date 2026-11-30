"use client"

import { ChevronDown } from "lucide-react"
import { useState } from "react"

export interface FAQItem {
  question: string
  answer: string
}

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-[#102F28] px-5">
      {items.map((item, index) => {
        const expanded = open === index
        return (
          <div key={item.question}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-white"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`size-4 shrink-0 text-emerald-400 transition-transform ${expanded ? "rotate-180" : ""}`}
              />
            </button>
            {expanded && (
              <p className="pb-5 pr-8 text-sm leading-7 text-[#A7B8AF]">
                {item.answer}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
