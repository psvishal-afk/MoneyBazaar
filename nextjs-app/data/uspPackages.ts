export interface ChartPoint {
  label: string;
  pct: number;
  val: string;
}

export interface UspPackage {
  id: string;
  badge: string;
  icon: string;
  title: string;
  brief: string;
  stat1Label: string;
  stat1Value: string;
  stat2Label: string;
  stat2Value: string;
  summaryBullets: string[];
  fullHeadline: string;
  fullDescription: string;
  investmentChart: ChartPoint[];
  growthChart: ChartPoint[];
  payoutChart: ChartPoint[];
}

export const PREMIUM_USP_PACKAGES: UspPackage[] = [
  {
    id: "kbc-retire",
    badge: "Flagship USP #1 • KBC Pack",
    icon: "🏆",
    title: "KBC — Kaun Banega Crorepati SIP + SWP",
    brief: "Start with a ₹5,000/month SIP, build a ₹1.76 Cr retirement corpus, and activate a ₹1.15 Lakh/month tax-free SWP pension while your principal keeps growing.",
    stat1Label: "Small Monthly SIP",
    stat1Value: "₹5,000 / mo",
    stat2Label: "Retirement SWP",
    stat2Value: "₹1.15 L / mo",
    summaryBullets: [
      "Invest ₹5,000/month during working years -> ₹1.76 Crore corpus",
      "7.8% SWP at retirement pays ₹1,15,000/month lifelong pension",
      "Inbuilt ₹1 Crore Term Life Cover from Day 1"
    ],
    fullHeadline: "KBC (Kaun Banega Crorepati) — Small Monthly SIP to ₹1.76 Cr + Lifelong SWP",
    fullDescription: "Curated by Mr. Nilesh Mishra's Wealth Desk for effortless crorepati retirement.",
    investmentChart: [
      { label: "Years 1–10", pct: 40, val: "₹6.0 Lakhs" },
      { label: "Years 11–25", pct: 100, val: "₹15.0 Lakhs" }
    ],
    growthChart: [
      { label: "Year 15 Corpus", pct: 36, val: "₹30.64 Lakhs" },
      { label: "Year 25 Corpus", pct: 100, val: "₹1.76 Crore" }
    ],
    payoutChart: [
      { label: "Age 55 Monthly SWP", pct: 65, val: "₹1.15 L / mo" },
      { label: "Age 85 Legacy Left", pct: 100, val: "₹4.12 Crore" }
    ]
  },
  {
    id: "vamsha-kalpa-3gen",
    badge: "Flagship USP #2 • 3-Generation Dynasty",
    icon: "👑",
    title: "Vamsha-Kalpa: 3-Generation Perpetual Dynasty Trust",
    brief: "One disciplined SIP builds an exponential family treasury across 3 generations — funding family SWP forever while the corpus keeps multiplying.",
    stat1Label: "3-Gen Dynasty Corpus",
    stat1Value: "₹24.8 Crore+",
    stat2Label: "Perpetual Family SWP",
    stat2Value: "₹14.5 L / mo",
    summaryBullets: [
      "Gen 1: ₹15k/mo for 20 yrs -> ₹1.98 Cr Base Vault",
      "Gen 2: Draws ₹1.4 L/mo SWP while corpus grows to ₹8.9 Cr",
      "Gen 3+: Exponential ₹24.8 Cr+ corpus -> ₹14.5 L/mo forever"
    ],
    fullHeadline: "Vamsha-Kalpa 3-Generation Dynasty Pack — Financial Independence Forever",
    fullDescription: "Withdrawals stay below annual compounding so family wealth grows exponentially across 3+ generations.",
    investmentChart: [
      { label: "Gen 1 (Yrs 1–20)", pct: 100, val: "₹36.0 Lakhs" },
      { label: "Gen 2 & 3 (Zero New SIP)", pct: 100, val: "₹0 Added" }
    ],
    growthChart: [
      { label: "End of Gen 1", pct: 12, val: "₹1.98 Crore" },
      { label: "End of Gen 2", pct: 55, val: "₹8.90 Crore" },
      { label: "Gen 3 Dynasty", pct: 100, val: "₹24.80 Crore+" }
    ],
    payoutChart: [
      { label: "Gen 2 Monthly SWP", pct: 35, val: "₹1.40 L / mo" },
      { label: "Gen 3+ Perpetual SWP", pct: 100, val: "₹14.50 L / mo" }
    ]
  }
];
