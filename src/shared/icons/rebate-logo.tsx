import type { SVGProps } from "react"

export function RebateLogo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M15 7h18M18 7v9l-8.5 15.2A8.8 8.8 0 0 0 17.2 43h13.6a8.8 8.8 0 0 0 7.7-11.8L30 16V7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.7 29.5c4.7-3 9.3 2.4 14 0 3.2-1.6 6.3-.9 8.8 1.5A8.7 8.7 0 0 1 30.8 43H17.2a8.7 8.7 0 0 1-4.5-13.5Z"
        fill="#10B981"
        fillOpacity=".9"
      />
      <circle
        cx="29"
        cy="23"
        r="5"
        fill="#F0B90B"
        stroke="#071C19"
        strokeWidth="1.5"
      />
      <path
        d="M29 20v6M26.9 21.2h3.2c1 0 1.8.7 1.8 1.7 0 1.1-.8 1.8-1.8 1.8h-2.4"
        stroke="#071C19"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  )
}
