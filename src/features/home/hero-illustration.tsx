"use client"

import { useTranslations } from "next-intl"

export function HeroIllustration() {
  const t = useTranslations("HeroIllustration")

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[470px]">
      <div className="absolute inset-[12%] rounded-full bg-emerald-400/12 blur-3xl" />
      <div className="absolute inset-[8%] rounded-[2.5rem] border border-white/8 bg-[linear-gradient(145deg,rgba(16,47,40,.95),rgba(7,28,25,.65))] shadow-[0_30px_100px_rgba(0,0,0,.28)]" />
      <svg
        className="absolute inset-[14%] h-[72%] w-[72%]"
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={t("alt")}
      >
        <defs>
          <linearGradient
            id="liquid"
            x1="86"
            y1="190"
            x2="230"
            y2="280"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#34D399" />
            <stop offset="1" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="white" stopOpacity=".24" />
            <stop offset="1" stopColor="white" stopOpacity=".04" />
          </linearGradient>
        </defs>
        <ellipse
          cx="160"
          cy="278"
          rx="92"
          ry="15"
          fill="#34D399"
          fillOpacity=".08"
        />
        <path
          d="M128 70h64M140 70v58l-63 112c-14 25 4 56 33 56h100c29 0 47-31 33-56l-63-112V70"
          stroke="url(#glass)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M82 226c43-20 76 16 119 0 14-5 29-3 43 5l-3 9c-14 25-32 56-61 56H120c-29 0-47-31-33-56l-5-14Z"
          fill="url(#liquid)"
          fillOpacity=".92"
        />
        <path
          d="M92 205c38-14 65 18 103 2 18-8 35-5 48 5"
          stroke="#34D399"
          strokeOpacity=".55"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="178" cy="174" r="31" fill="#F0B90B" />
        <circle cx="178" cy="174" r="23" stroke="#D59D00" strokeWidth="2" />
        <path
          d="M178 157v34M165 162h20c8 0 12 5 12 11 0 7-5 12-12 12h-14"
          stroke="#8A6500"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="104" cy="112" r="5" fill="#34D399" fillOpacity=".7" />
        <circle cx="226" cy="125" r="7" fill="#34D399" fillOpacity=".45" />
      </svg>
    </div>
  )
}
