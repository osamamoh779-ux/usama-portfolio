import { localize } from "@/i18n";

/**
 * Every client on the site lives here. To add one, copy an entry and edit it:
 * the filters, cards, client count and conversation total update by themselves.
 * Figures come from the connected Meta and TikTok ad accounts; keep the period.
 */
export type Market = "Kuwait" | "Saudi" | "Egypt";
export type Sector =
  | "medical"
  | "legal"
  | "wellness"
  | "retail"
  | "events"
  | "contracting"
  | "food";
export type Metric = { value: string; label: string; sublabel: string };
export type ClientCase = {
  id: string;
  sector: Sector;
  market: Market;
  name: string;
  category: string;
  scope: string;
  platforms: string;
  metrics: Metric[];
  /** Number of screenshots named `${prefix}-1`, `${prefix}-2`... in assets/kuwait-egypt */
  evidenceCount: number;
  prefix: string;
  /** File name in assets/logos */
  logo?: string;
  extension?: string;
  period?: string;
  summary?: string;
  evidenceLabels?: string[];
  /** Newest totals, shown above the screenshot-backed period */
  latest?: { period: string; metrics: Metric[] };
  /** Counted in the site-wide total (Sep 1 – Dec 29, 2026 only) */
  conversations?: number;
  /** Cases with their own page component */
  view?: "summer" | "homz" | "fashion" | "beauty";
};

export const sectors: { id: Sector; label: string }[] = localize([
  { id: "medical", label: "Medical & Clinics" },
  { id: "legal", label: "Legal" },
  { id: "wellness", label: "Spa & Wellness" },
  { id: "retail", label: "Retail & E-commerce" },
  { id: "events", label: "Events & Entertainment" },
  { id: "contracting", label: "Contracting & Building" },
  { id: "food", label: "Food" },
]);

const allClients: ClientCase[] = localize([
  {
    id: "solis",
    logo: "solis.webp",
    sector: "wellness",
    market: "Saudi",
    name: "Solis Spa",
    category: "Spa / Wellness",
    scope: "WhatsApp and messaging campaigns for Jeddah and Makkah",
    platforms: "Meta Ads",
    period: "Meta Ads Manager · Dec 15 – 29, 2026",
    conversations: 673,
    metrics: [
      {
        value: "673",
        label: "Messaging conversations",
        sublabel: "SAR 2,133.12 spend",
      },
      {
        value: "SAR 3.17",
        label: "Blended cost / conversation",
        sublabel: "Total spend ÷ conversations",
      },
      { value: "27,980", label: "Meta impressions", sublabel: "12,102 reach" },
    ],
    evidenceCount: 1,
    prefix: "solis",
    extension: "webp",
    evidenceLabels: ["Meta Ads Manager — campaigns"],
  },
  {
    id: "opera",
    logo: "opera.webp",
    sector: "medical",
    market: "Egypt",
    name: "Opera Clinics",
    category: "Clinic / Aesthetic Services",
    scope:
      "Messaging, engagement and video campaigns with audience and creative testing",
    platforms: "Meta Ads",
    period: "Meta Ads Manager · 14 campaigns · Dec 1 – 29, 2026",
    conversations: 2238,
    metrics: [
      {
        value: "2,238",
        label: "Messaging conversations",
        sublabel: "EGP 106,345.23 spend",
      },
      {
        value: "EGP 47.52",
        label: "Blended cost / conversation",
        sublabel: "Total spend ÷ conversations",
      },
      {
        value: "1,015,092",
        label: "Meta impressions",
        sublabel: "14 campaigns",
      },
    ],
    evidenceCount: 1,
    prefix: "opera",
    extension: "webp",
    evidenceLabels: ["Meta Ads Manager — campaigns"],
  },
  {
    id: "cedar",
    logo: "cedar.webp",
    sector: "medical",
    market: "Kuwait",
    name: "Cedar Clinic",
    category: "Clinic, Dental & Laboratory",
    scope:
      "WhatsApp messaging campaigns and creative testing across clinic, dental and laboratory",
    platforms: "Meta Ads",
    period: "Meta Ads Manager · 16 campaigns · Oct 30 – Dec 29, 2026",
    conversations: 1223,
    metrics: [
      {
        value: "1,223",
        label: "Messaging conversations",
        sublabel: "$4,780.45 spend",
      },
      {
        value: "$3.91",
        label: "Blended cost / conversation",
        sublabel: "Total spend ÷ conversations",
      },
      { value: "446,352", label: "Meta impressions", sublabel: "16 campaigns" },
    ],
    evidenceCount: 1,
    prefix: "cedar",
    extension: "webp",
    evidenceLabels: ["Meta Ads Manager — campaigns"],
  },
  {
    id: "liberty-jahra",
    logo: "liberty.webp",
    sector: "medical",
    market: "Kuwait",
    name: "Liberty Dental Jahra",
    category: "Dental Clinic",
    scope: "WhatsApp messaging campaigns and creative testing",
    platforms: "Meta Ads",
    period: "Meta Ads Manager · 3 campaigns · Nov 5 – Dec 29, 2026",
    conversations: 260,
    metrics: [
      {
        value: "260",
        label: "Messaging conversations",
        sublabel: "$1,004.06 spend",
      },
      {
        value: "$3.86",
        label: "Blended cost / conversation",
        sublabel: "Total spend ÷ conversations",
      },
      { value: "143,286", label: "Meta impressions", sublabel: "3 campaigns" },
    ],
    evidenceCount: 1,
    prefix: "liberty-jahra",
    extension: "webp",
    evidenceLabels: ["Meta Ads Manager — campaigns"],
  },
  {
    id: "liberty-farwaniya",
    logo: "liberty.webp",
    sector: "medical",
    market: "Kuwait",
    name: "Liberty Dental Farwaniya",
    category: "Dental Clinic",
    scope: "WhatsApp messaging campaigns and creative testing",
    platforms: "Meta Ads",
    period: "Meta Ads Manager · Nov 16 – Dec 29, 2026",
    conversations: 146,
    metrics: [
      {
        value: "146",
        label: "Messaging conversations",
        sublabel: "$636.54 spend",
      },
      {
        value: "$4.36",
        label: "Blended cost / conversation",
        sublabel: "Total spend ÷ conversations",
      },
      { value: "64,205", label: "Meta impressions", sublabel: "3 campaigns" },
    ],
    evidenceCount: 1,
    prefix: "liberty-farwaniya",
    extension: "webp",
    evidenceLabels: ["Meta Ads Manager — campaigns"],
  },
  {
    id: "lava",
    logo: "lava.webp",
    sector: "medical",
    market: "Kuwait",
    name: "Lava Dental Clinic",
    category: "Dental Clinic",
    scope: "WhatsApp messaging campaigns and creative testing",
    platforms: "Meta Ads",
    period: "Meta Ads Manager · Nov 1 – Dec 29, 2026",
    conversations: 324,
    metrics: [
      {
        value: "324",
        label: "Messaging conversations",
        sublabel: "$953.04 spend",
      },
      {
        value: "$2.94",
        label: "Blended cost / conversation",
        sublabel: "Total spend ÷ conversations",
      },
      { value: "147,979", label: "Meta impressions", sublabel: "52,860 reach" },
    ],
    evidenceCount: 1,
    prefix: "lava",
    extension: "webp",
    evidenceLabels: ["Meta Ads Manager — campaigns"],
  },
  {
    id: "cbs",
    logo: "cbs.webp",
    sector: "medical",
    market: "Kuwait",
    name: "CBS ABA Center",
    category: "Behavioral Therapy Center",
    scope: "WhatsApp messaging campaign with seven creatives",
    platforms: "Meta Ads",
    period: "Meta Ads Manager · Nov 19 – Dec 29, 2026",
    conversations: 72,
    metrics: [
      {
        value: "72",
        label: "Messaging conversations",
        sublabel: "$453.33 spend",
      },
      {
        value: "$6.30",
        label: "Blended cost / conversation",
        sublabel: "Total spend ÷ conversations",
      },
      { value: "24,381", label: "Meta impressions", sublabel: "8,249 reach" },
    ],
    evidenceCount: 1,
    prefix: "cbs",
    extension: "webp",
    evidenceLabels: ["Meta Ads Manager — campaigns"],
  },
  {
    id: "iqan",
    logo: "iqan.webp",
    sector: "legal",
    market: "Kuwait",
    name: "Iqan Legal Consulting",
    category: "Law Firm",
    scope: "Awareness, video views and TikTok community growth",
    platforms: "Meta Ads + TikTok Ads",
    period:
      "Meta: Sep 1 – Dec 29, 2026 · TikTok: account total through Dec 29, 2026",
    metrics: [
      {
        value: "109,007",
        label: "Meta impressions",
        sublabel: "58,055 reach · $362.34 spend",
      },
      {
        value: "209,213",
        label: "TikTok impressions",
        sublabel: "153,271 reach · $100 spend",
      },
      {
        value: "887",
        label: "TikTok paid follows",
        sublabel: "$0.11 average per follow",
      },
    ],
    evidenceCount: 1,
    prefix: "iqan",
    extension: "webp",
    evidenceLabels: ["Meta Ads Manager — campaigns"],
  },
  {
    id: "silaw",
    logo: "silaw.webp",
    sector: "legal",
    market: "Kuwait",
    name: "SILAW",
    category: "Law Firm",
    scope: "WhatsApp messaging campaign for arbitration services",
    platforms: "Meta Ads",
    period: "Campaign launched Dec 2026",
    metrics: [
      { value: "Dec 2026", label: "Campaign launch", sublabel: "Meta Ads" },
      { value: "WhatsApp", label: "Objective", sublabel: "Messaging campaign" },
    ],
    evidenceCount: 0,
    prefix: "silaw",
  },
  {
    id: "atheen",
    logo: "atheen.webp",
    sector: "retail",
    market: "Kuwait",
    name: "Atheen Perfumes",
    category: "Perfumes / Retail",
    scope: "WhatsApp conversations and gift-box sales campaigns",
    platforms: "Meta Ads",
    period: "Meta Ads Manager · 2 campaigns · Nov 10 – Dec 29, 2026",
    conversations: 91,
    metrics: [
      {
        value: "91",
        label: "Messaging conversations",
        sublabel: "$301.53 spend",
      },
      {
        value: "$3.31",
        label: "Blended cost / conversation",
        sublabel: "Total spend ÷ conversations",
      },
      { value: "15,508", label: "Meta impressions", sublabel: "2 campaigns" },
    ],
    evidenceCount: 1,
    prefix: "atheen",
    extension: "webp",
    evidenceLabels: ["Meta Ads Manager — campaigns"],
  },
  {
    id: "tfrd",
    logo: "tfrd.webp",
    sector: "retail",
    market: "Kuwait",
    name: "TF|RD Abaya",
    category: "Fashion / Abayas",
    scope: "WhatsApp messaging campaign",
    platforms: "Meta Ads",
    period: "Campaign launched Dec 2026",
    metrics: [
      { value: "Dec 2026", label: "Campaign launch", sublabel: "Meta Ads" },
      { value: "WhatsApp", label: "Objective", sublabel: "Messaging campaign" },
    ],
    evidenceCount: 0,
    prefix: "tfrd",
  },
  {
    id: "fashionsky",
    sector: "retail",
    market: "Saudi",
    name: "Fashion Sky Store",
    category: "Fashion E-commerce",
    scope: "Website sales campaigns",
    platforms: "TikTok Ads",
    period: "TikTok Ads Manager · 2026",
    metrics: [
      {
        value: "275,628",
        label: "TikTok impressions",
        sublabel: "141,971 reach",
      },
      { value: "2,485", label: "Clicks", sublabel: "SAR 1,307.98 spend" },
      {
        value: "SAR 0.53",
        label: "Average cost / click",
        sublabel: "Spend ÷ clicks",
      },
    ],
    evidenceCount: 0,
    prefix: "fashionsky",
  },
  {
    id: "babyjooy",
    sector: "retail",
    market: "Saudi",
    name: "BabyJooy",
    category: "E-commerce",
    scope: "Website sales campaigns",
    platforms: "TikTok Ads",
    period: "TikTok Ads Manager · 2026",
    metrics: [
      {
        value: "326,711",
        label: "TikTok impressions",
        sublabel: "182,151 reach",
      },
      { value: "6,708", label: "Clicks", sublabel: "SAR 1,159.36 spend" },
      {
        value: "SAR 0.17",
        label: "Average cost / click",
        sublabel: "Spend ÷ clicks",
      },
    ],
    evidenceCount: 0,
    prefix: "babyjooy",
  },
  {
    id: "melectric",
    logo: "melectric.webp",
    sector: "retail",
    market: "Saudi",
    name: "Melectric KSA",
    category: "E-commerce",
    scope: "Website and product sales campaigns",
    platforms: "TikTok Ads",
    period: "TikTok Ads Manager · 2026",
    metrics: [
      {
        value: "142,259",
        label: "TikTok impressions",
        sublabel: "99,641 reach",
      },
      { value: "863", label: "Clicks", sublabel: "SAR 1,375.81 spend" },
    ],
    evidenceCount: 0,
    prefix: "melectric",
  },
  {
    id: "dorea",
    logo: "dorea.webp",
    sector: "retail",
    market: "Saudi",
    name: "Dorea Perfumes",
    category: "Perfumes / E-commerce",
    scope: "Campaign setup and testing",
    platforms: "TikTok Ads",
    period: "TikTok Ads Manager · 2026",
    metrics: [
      {
        value: "17,074",
        label: "TikTok impressions",
        sublabel: "15,553 reach",
      },
      { value: "149", label: "Clicks", sublabel: "SAR 65.28 spend" },
    ],
    evidenceCount: 0,
    prefix: "dorea",
  },
  {
    id: "alsoroor",
    logo: "alsoroor.webp",
    sector: "contracting",
    market: "Egypt",
    name: "Mohamed Sorour Building Materials",
    category: "Building Materials",
    scope: "Messaging, engagement and page-growth campaigns",
    platforms: "Meta Ads",
    period: "Meta Ads Manager · 2026, through Dec 29",
    metrics: [
      {
        value: "549",
        label: "Messaging conversations",
        sublabel: "EGP 2,192.65 spend",
      },
      {
        value: "EGP 3.99",
        label: "Blended cost / conversation",
        sublabel: "Total spend ÷ conversations",
      },
      { value: "802", label: "Page likes", sublabel: "50,182 impressions" },
    ],
    evidenceCount: 1,
    prefix: "alsoroor",
    extension: "webp",
    evidenceLabels: ["Meta Ads Manager — campaigns"],
  },
  {
    id: "greenslim",
    logo: "greenslim.webp",
    sector: "retail",
    market: "Egypt",
    name: "Green Slim Store",
    category: "E-commerce",
    scope: "Page growth and engagement campaigns",
    platforms: "Meta Ads",
    period: "Meta Ads Manager · Jun 13 – Dec 29, 2026",
    metrics: [
      { value: "828", label: "Page likes", sublabel: "EGP 1,754.21 spend" },
      { value: "25,919", label: "Impressions", sublabel: "21,078 reach" },
    ],
    evidenceCount: 0,
    prefix: "greenslim",
  },
  {
    id: "summer",
    logo: "summer.webp",
    view: "summer",
    sector: "events",
    market: "Saudi",
    name: "Summer Fun",
    category: "Entertainment & Tourism",
    scope: "",
    platforms: "Meta, TikTok, Snapchat & Google",
    metrics: [{ value: "4.1M", label: "TikTok impressions", sublabel: "" }],
    evidenceCount: 7,
    prefix: "",
    latest: {
      period: "TikTok Ads Manager · 2026, through Dec 29",
      metrics: [
        {
          value: "4,099,261",
          label: "TikTok impressions",
          sublabel: "1,556,320 reach",
        },
        {
          value: "4,202",
          label: "TikTok paid follows",
          sublabel: "Community growth",
        },
        {
          value: "SAR 9,589",
          label: "TikTok spend",
          sublabel: "Full 2026 season",
        },
      ],
    },
  },
  {
    id: "homz",
    logo: "homz.webp",
    view: "homz",
    sector: "events",
    market: "Egypt",
    name: "HOMZ Events",
    category: "Concert — Amr Hassan",
    scope: "",
    platforms: "Meta Ads",
    metrics: [{ value: "1,344", label: "Booked conversations", sublabel: "" }],
    evidenceCount: 7,
    prefix: "",
  },
  {
    id: "noir",
    view: "fashion",
    sector: "retail",
    market: "Saudi",
    name: "Noir Abaya & Fashion",
    category: "Fashion / Abayas",
    scope: "",
    platforms: "Meta & Google Ads",
    metrics: [{ value: "975", label: "Conversions (Noir)", sublabel: "" }],
    evidenceCount: 7,
    prefix: "",
  },
  {
    id: "glowy",
    view: "beauty",
    sector: "retail",
    market: "Saudi",
    name: "Glowy Skin & Beauty",
    category: "Beauty / E-commerce",
    scope: "",
    platforms: "Meta & Google Ads",
    metrics: [{ value: "4.3", label: "Google Ads ROAS", sublabel: "" }],
    evidenceCount: 7,
    prefix: "",
  },
  {
    id: "houssam",
    logo: "houssam.webp",
    sector: "medical",
    conversations: 147,
    latest: {
      period: "Meta Ads Manager · Sep 1 – Dec 29, 2026",
      metrics: [
        {
          value: "417,489",
          label: "Meta impressions",
          sublabel: "135,585 reach",
        },
        {
          value: "100,195",
          label: "Video views",
          sublabel: "$2,277.71 total account spend",
        },
        {
          value: "147",
          label: "Messaging conversations",
          sublabel: "Awareness-led campaigns",
        },
      ],
    },
    market: "Kuwait",
    name: "Dr Houssam Badawi",
    category: "Doctor / Plastic Surgery",
    scope:
      "Meta awareness, engagement, video-view campaigns and creative testing",
    platforms: "Meta Ads",
    period: "Selected 8 Meta campaigns · Instagram insights: Sep 3–30, 2026",
    summary:
      "The selected Meta campaigns generated 195,311 impressions and 176,836 video plays from $457.66 in spend. Instagram account insights recorded 205.9K views, with approximately 163.8K from ads. Account insights and campaign-level results are shown separately.",
    metrics: [
      {
        value: "195,311",
        label: "Meta impressions",
        sublabel: "Selected 8 campaigns",
      },
      {
        value: "176,836",
        label: "Meta video plays",
        sublabel: "$457.66 campaign spend",
      },
      {
        value: "205.9K",
        label: "Instagram account views",
        sublabel: "Sep 3–30 · paid + organic",
      },
    ],
    evidenceCount: 5,
    prefix: "houssam-native",
    extension: "webp",
    evidenceLabels: [
      "Meta Ads Manager — campaigns",
      "Meta Ads Manager — engagement and clicks",
      "Meta Ads Manager — video metrics",
      "Meta Ads Manager — views and reach",
      "Meta Ads Manager — campaigns, Sep 1 – Dec 29",
    ],
  },
  {
    id: "artwooden",
    logo: "artwooden.webp",
    sector: "contracting",
    conversations: 568,
    latest: {
      period: "Meta Ads Manager · Sep 1 – Dec 29, 2026",
      metrics: [
        {
          value: "568",
          label: "Messaging conversations",
          sublabel: "$4,591.07 total account spend",
        },
        {
          value: "$8.08",
          label: "Blended cost / conversation",
          sublabel: "Total spend ÷ conversations",
        },
        {
          value: "633,259",
          label: "Meta impressions",
          sublabel: "158,363 reach",
        },
      ],
    },
    market: "Kuwait",
    name: "Artwooden Villa",
    category: "Contracting / Villa Construction",
    scope: "Meta messaging, creative testing and TikTok visibility campaigns",
    platforms: "Meta Ads + TikTok Ads",
    period:
      "Report through Oct 1, 2026 · Instagram: Sep 3–30 · TikTok: Sep 6–Oct 1",
    summary:
      "Meta generated 126 messaging conversations from $1,277.53 in spend, across the four selected campaigns. The control creative produced 30 conversations at $3.81 each. TikTok generated 157 paid follows from $60 in spend, supporting visibility and community growth.",
    metrics: [
      {
        value: "126",
        label: "Meta conversations",
        sublabel: "$1,277.53 Meta spend",
      },
      {
        value: "$3.81",
        label: "Control ad cost / conversation",
        sublabel: "30 conversations · ad-level result",
      },
      {
        value: "157",
        label: "TikTok paid follows",
        sublabel: "$60 TikTok spend",
      },
    ],
    evidenceCount: 5,
    prefix: "artwooden-native",
    extension: "webp",
    evidenceLabels: [
      "Meta Ads Manager — campaigns",
      "Meta Ads Manager — ads",
      "TikTok Ads Manager — campaigns",
      "TikTok Ads Manager — engagement and follows",
      "Meta Ads Manager — campaigns, Sep 1 – Dec 29",
    ],
  },
  {
    id: "alqibla",
    sector: "medical",
    conversations: 1211,
    latest: {
      period: "Meta Ads Manager · Sep 1 – Dec 29, 2026",
      metrics: [
        {
          value: "1,211",
          label: "Messaging conversations",
          sublabel: "$3,991.19 total account spend",
        },
        {
          value: "$3.29",
          label: "Blended cost / conversation",
          sublabel: "Total spend ÷ conversations",
        },
        {
          value: "340,258",
          label: "Meta impressions",
          sublabel: "109,160 reach",
        },
      ],
    },
    market: "Kuwait",
    name: "Alqibla Clinic 8",
    category: "Clinic / Aesthetic Services",
    scope:
      "Meta messaging campaigns, creative testing and TikTok community growth",
    platforms: "Meta Ads + TikTok Ads",
    logo: "alqibla-logo.webp",
    period: "September 2026 · Instagram: Sep 3–30 · TikTok: Sep 6–Oct 1",
    summary:
      "Meta generated 153 messaging conversations from $878.97 in spend. The XERF control creative delivered 24 conversations at $3.13 each. TikTok generated 230 paid follows from $120 in spend. Messaging results represent conversations, with bookings tracked separately.",
    metrics: [
      {
        value: "153",
        label: "Meta conversations",
        sublabel: "$5.74 average cost per conversation",
      },
      {
        value: "230",
        label: "TikTok paid follows",
        sublabel: "$120 TikTok spend",
      },
      {
        value: "$3.13",
        label: "XERF cost / conversation",
        sublabel: "24 conversations · ad-level result",
      },
    ],
    evidenceCount: 7,
    prefix: "alqibla-native",
    extension: "webp",
    evidenceLabels: [
      "Meta Ads Manager — campaign results",
      "Meta Ads Manager — engagement",
      "Meta Ads Manager — ads",
      "TikTok Ads Manager — campaigns",
      "TikTok Ads Manager — video metrics",
      "TikTok Ads Manager — engagement",
      "Meta Ads Manager — campaigns, Sep 1 – Dec 29",
    ],
  },
  {
    id: "signature",
    sector: "medical",
    market: "Kuwait",
    name: "Signature Clinic",
    category: "Clinic / Aesthetic Services",
    scope:
      "Meta messaging, broad vs. interest testing, creative optimization and TikTok community growth",
    platforms: "Meta Ads + TikTok Ads",
    logo: "signature-logo.webp",
    period: "Meta: Sep 1–Oct 1, 2026 · TikTok: Sep 6–Oct 1, 2026",
    summary:
      "Meta delivered 573 messaging conversations from $1,019.78 in spend. The Broad & Interest campaign contributed 357 conversations at $1.63 each. TikTok added 143 paid follows and 156 paid profile visits from $70.10 in spend.",
    metrics: [
      {
        value: "573",
        label: "Meta conversations",
        sublabel: "$1.78 average cost per conversation",
      },
      {
        value: "$1,019.78",
        label: "Meta spend",
        sublabel: "Sep 1–Oct 1, 2026",
      },
      {
        value: "143",
        label: "TikTok paid follows",
        sublabel: "156 paid profile visits",
      },
    ],
    evidenceCount: 7,
    prefix: "signature-native",
    extension: "webp",
    evidenceLabels: [
      "Meta Ads Manager — campaign results",
      "Meta Ads Manager — CTR, CPM and CPC",
      "Meta Ads Manager — engagement",
      "TikTok Ads Manager — campaign overview",
      "TikTok Ads Manager — profile growth",
      "TikTok Ads Manager — video views",
      "TikTok Ads Manager — engagement",
    ],
  },
  {
    id: "glow",
    sector: "medical",
    conversations: 534,
    latest: {
      period: "Meta Ads Manager · Sep 1 – Dec 29, 2026",
      metrics: [
        {
          value: "534",
          label: "Messaging conversations",
          sublabel: "$2,336.11 total account spend",
        },
        {
          value: "$4.37",
          label: "Blended cost / conversation",
          sublabel: "Total spend ÷ conversations",
        },
        {
          value: "138,813",
          label: "Meta impressions",
          sublabel: "46,607 reach",
        },
      ],
    },
    market: "Kuwait",
    name: "To Glow Clinic",
    category: "Clinic / Aesthetic Services",
    scope:
      "Media buying, campaign management, creative testing and performance tracking",
    platforms: "Meta Ads + TikTok Ads",
    logo: "to-glow-logo.webp",
    period: "Latest supplied Meta + TikTok report · through October 1, 2026",
    summary:
      "Meta generated 276 messaging conversations from $1,846.16 in spend, at $6.69 per conversation. TikTok supported visibility and community growth with 164,141 impressions, 115,408 reach and 457 paid follows from $115 in spend. Platform metrics are reported separately to reflect their different objectives.",
    metrics: [
      {
        value: "276",
        label: "Meta conversations",
        sublabel: "$6.69 average cost per conversation",
      },
      {
        value: "164,141",
        label: "TikTok impressions",
        sublabel: "115,408 reach",
      },
      {
        value: "457",
        label: "TikTok paid follows",
        sublabel: "$115 TikTok spend",
      },
    ],
    evidenceCount: 7,
    prefix: "to-glow-native",
    extension: "webp",
    evidenceLabels: [
      "Meta Ads Manager — campaigns",
      "Meta Ads Manager — engagement",
      "Meta Ads Manager — ads",
      "TikTok Ads Manager — campaigns",
      "TikTok Ads Manager — video metrics",
      "TikTok Ads Manager — paid follows",
      "Meta Ads Manager — campaigns, Sep 1 – Dec 29",
    ],
  },
  {
    id: "asmaa",
    logo: "asmaa.webp",
    sector: "medical",
    market: "Kuwait",
    name: "Dr Asmaa",
    category: "Doctor / Medical Brand",
    scope: "Messaging, lead, awareness and profile-growth campaign management",
    platforms: "Meta Ads",
    metrics: [
      { value: "88.9K", label: "Impressions", sublabel: "Selected signal" },
      { value: "41.5K", label: "Reach", sublabel: "Selected signal" },
      {
        value: "294",
        label: "Messaging conversations",
        sublabel: "Selected signal",
      },
    ],
    evidenceCount: 9,
    prefix: "dr-asmaa",
  },
  {
    id: "nova",
    logo: "nova.webp",
    sector: "medical",
    market: "Kuwait",
    name: "Nova Med",
    category: "Healthcare / Medical Brand",
    scope: "Traffic, messaging and profile-growth campaign management",
    platforms: "Meta Ads",
    metrics: [
      { value: "34.1K", label: "Impressions", sublabel: "Selected signal" },
      { value: "18.4K", label: "Reach", sublabel: "Selected signal" },
      {
        value: "1,352",
        label: "Profile-growth results",
        sublabel: "Selected signal",
      },
    ],
    evidenceCount: 3,
    prefix: "nova-med",
  },
  {
    id: "lama",
    logo: "lama.webp",
    sector: "medical",
    market: "Kuwait",
    name: "Dr Lama",
    category: "Doctor / Medical Brand",
    scope: "Messaging, engagement, awareness and traffic campaign management",
    platforms: "Meta Ads",
    metrics: [
      { value: "54.3K", label: "Impressions", sublabel: "Selected signal" },
      { value: "28.9K", label: "Reach", sublabel: "Selected signal" },
      {
        value: "116",
        label: "Messaging conversations",
        sublabel: "Selected signal",
      },
    ],
    evidenceCount: 7,
    prefix: "dr-lama",
  },
  {
    id: "ibrahim",
    logo: "ibrahim.webp",
    sector: "food",
    market: "Egypt",
    name: "Ibrahim Hammad Butchery",
    category: "Food Retail / Butchery",
    scope:
      "Messaging, engagement, follower-growth and traffic campaign management",
    platforms: "Meta Ads",
    metrics: [
      {
        value: "596",
        label: "Messaging conversations",
        sublabel: "EGP 3,927.45 total account spend",
      },
      {
        value: "EGP 6.59",
        label: "Blended cost / conversation",
        sublabel: "Total spend ÷ conversations",
      },
      { value: "80,003", label: "Impressions", sublabel: "40,432 reach" },
    ],
    evidenceCount: 3,
    period: "Meta Ads Manager · account total through Dec 29, 2026",
    prefix: "ibrahim-hammad",
  },
]);

/** Shown first, strongest results at the top. */
export const featured = [
  "opera",
  "cedar",
  "summer",
  "homz",
  "alqibla",
  "solis",
  "artwooden",
  "glow",
];
/** Campaigns that just launched and have no results to show yet. */
const launching = ["silaw", "tfrd"];

const rank = (client: ClientCase) => {
  const position = featured.indexOf(client.id);
  if (position >= 0) return position;
  return featured.length + (launching.includes(client.id) ? 1 : 0);
};

/** Featured, then by conversations, then the order above; launches last. */
export const clients = [...allClients].sort(
  (a, b) => rank(a) - rank(b) || (b.conversations ?? 0) - (a.conversations ?? 0)
);
