export interface Broker {
  id: string
  slug: string
  name: string
  shortName: string
  description: string
  officialWebsite: string | null
  referralUrl: string | null
  referralCode: string | null
  rebateDescription: string
  regulatoryInformation: string | null
  isActive: boolean
}

export const brokers: Broker[] = [
  {
    id: "exness",
    slug: "exness",
    name: "Exness",
    shortName: "EX",
    description:
      "Explore Exness registration options and available partner information.",
    officialWebsite: "https://www.exness.com/",
    referralUrl: null,
    referralCode: null,
    rebateDescription:
      "Rebate details are not yet configured. Eligibility and terms must be confirmed directly with the applicable broker program.",
    regulatoryInformation: null,
    isActive: true,
  },
  {
    id: "xm",
    slug: "xm",
    name: "XM",
    shortName: "XM",
    description:
      "Discover XM registration pathways and partner program information.",
    officialWebsite: "https://www.xm.com/",
    referralUrl: null,
    referralCode: null,
    rebateDescription:
      "Rebate details are not yet configured. Eligibility and terms must be confirmed directly with the applicable broker program.",
    regulatoryInformation: null,
    isActive: true,
  },
  {
    id: "tickmill",
    slug: "tickmill",
    name: "Tickmill",
    shortName: "TM",
    description: "View Tickmill registration options and referral resources.",
    officialWebsite: "https://www.tickmill.com/",
    referralUrl: null,
    referralCode: null,
    rebateDescription:
      "Rebate details are not yet configured. Eligibility and terms must be confirmed directly with the applicable broker program.",
    regulatoryInformation: null,
    isActive: true,
  },
  {
    id: "hfm",
    slug: "hfm",
    name: "HFM",
    shortName: "HFM",
    description:
      "Explore HFM registration options and available partner information.",
    officialWebsite: "https://www.hfm.com/",
    referralUrl: null,
    referralCode: null,
    rebateDescription:
      "Rebate details are not yet configured. Eligibility and terms must be confirmed directly with the applicable broker program.",
    regulatoryInformation: null,
    isActive: true,
  },
]

export function getBroker(slug: string) {
  return brokers.find((broker) => broker.slug === slug)
}
