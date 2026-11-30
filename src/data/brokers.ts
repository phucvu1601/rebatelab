export interface Broker {
  id: string
  slug: string
  name: string
  shortName: string
  officialWebsite: string | null
  referralUrl: string | null
  referralCode: string | null
  regulatoryInformation: string | null
  isActive: boolean
}

export const brokers: Broker[] = [
  {
    id: "exness",
    slug: "exness",
    name: "Exness",
    shortName: "EX",
    officialWebsite: "https://www.exness.com/",
    referralUrl: null,
    referralCode: null,
    regulatoryInformation: null,
    isActive: true,
  },
  {
    id: "xm",
    slug: "xm",
    name: "XM",
    shortName: "XM",
    officialWebsite: "https://www.xm.com/",
    referralUrl: null,
    referralCode: null,
    regulatoryInformation: null,
    isActive: true,
  },
  {
    id: "tickmill",
    slug: "tickmill",
    name: "Tickmill",
    shortName: "TM",
    officialWebsite: "https://www.tickmill.com/",
    referralUrl: null,
    referralCode: null,
    regulatoryInformation: null,
    isActive: true,
  },
  {
    id: "hfm",
    slug: "hfm",
    name: "HFM",
    shortName: "HFM",
    officialWebsite: "https://www.hfm.com/",
    referralUrl: null,
    referralCode: null,
    regulatoryInformation: null,
    isActive: true,
  },
]

export function getBroker(slug: string) {
  return brokers.find((broker) => broker.slug === slug)
}
