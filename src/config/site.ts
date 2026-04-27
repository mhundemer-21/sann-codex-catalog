export type Title = {
  slug: string;
  seriesSlug: string | null;
  volumeNumber: number | null;
  status: "available" | "coming_soon";
  title: string;
  subtitle: string;
  shortPitch: string;
  longDescription: string;
  targetBuyer: string;
  outcomes: string[];
  contents: { module: string; title: string; description: string }[];
  templates: { letter: string; title: string; description: string }[];
  priceUsd: number | null;
  stripePriceIdEnvKey: string | null;
  storageKey: string | null;
  coverImagePath: string;
  squareCoverImagePath: string;
  marketingDisclaimer?: string | null;
};

export type Series = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  bundle: {
    slug: string;
    title: string;
    description: string;
    includedTitleSlugs: string[];
    priceUsd: number | null;
    stripePriceIdEnvKey: string | null;
  } | null;
};

export const siteConfig = {
  brandName: "Sann Codex",
  brandTagline: "Operator playbooks for residential service businesses.",
  brandPositioning: "Sann Codex publishes field-tested operating systems for service-business owners. Every title is written by a working operator, includes ready-to-use templates, and is priced as a one-time purchase. No subscriptions. No upsells. No mastermind funnels.",
  domain: "sanncodex.com",
  supportEmail: "support@sanncodex.com",
  legalEntity: "Sann Codex (an imprint of Patriot FM LLC)",
  authorName: "Mike Hundemer",
  authorBioShort: "Founder of Patriot FM and TradeWorx ITM. Operator-author across residential service categories. Writes only what he has run.",
  refundPolicyDays: 30,
  refundPolicy: {
    headline: "30-Day Satisfaction Guarantee",
    sections: [
      { heading: "30-Day Satisfaction Guarantee", body: "If the material does not meet your expectations, email within 30 days describing what fell short. We will issue a full refund. One refund per customer. Download access is revoked upon refund." },
      { heading: "How to Request a Refund", body: "Email support@sanncodex.com from the address you used at checkout and include your Stripe receipt number. Refunds process within 5 business days to the original payment method." }
    ]
  },
  earningsDisclaimer: "Earnings, savings, revenue, margin, and operational outcomes are not guaranteed. Stop Getting Burned is educational material based on operator experience. Results depend on your market, vendors, pricing, execution, assets, and risk tolerance.",

  brandAssets: {
    lockupSvg: "/brand/sann_codex_lockup.svg",
    lockupPng: "/brand/sann_codex_lockup.png",
    wordmarkSvg: "/brand/sann_codex_wordmark.svg",
    wordmarkPng: "/brand/sann_codex_wordmark.png",
    monogramSvg: "/brand/sann_codex_monogram.svg",
    monogramPng: "/brand/sann_codex_monogram.png",
    faviconSvg: "/brand/sann_codex_favicon.svg",
    faviconPng: "/brand/sann_codex_favicon.png"
  },

  primaryColorHex: "#D4A843",
  secondaryColorHex: "#1A1A1A",
  backgroundColor: "#0F0F0F",
  surfaceColor: "#161616",
  borderColor: "#2A2A2A",
  textPrimaryColor: "#F5F1E8",
  textSecondaryColor: "#A8A39A",
  fontHeadingFamily: "'Cormorant Garamond', serif",
  fontBodyFamily: "'Inter', sans-serif",

  series: [
    {
      slug: "wrench-and-ledger",
      name: "Wrench & Ledger",
      tagline: "Operator playbooks for residential service categories.",
      description: "A series of category-specific operating systems for residential service businesses. Each volume covers the same five questions for a different trade: how to launch in 48 hours under $500, how to price work, how to recruit and pay subs, how to run the daily machine, and how to scale from $0 to $20K+ per month. Every volume ships with seven working templates: subcontractor agreement, pricing calculator, float calculator, scripts, weekly P&L tracker, sub scorecard, and proposal calculator.",
      bundle: {
        slug: "wrench-and-ledger-bundle",
        title: "Wrench & Ledger - 4-Volume Bundle",
        description: "All four currently available volumes (Cleaning, Drains, Handyman, Landscaping) at a bundled price. Each volume is also sold individually. Future volumes, including Volume 5 (Fire Life Safety), are sold separately and are not included in this bundle.",
        includedTitleSlugs: ["wrench-ledger-cleaning", "wrench-ledger-drains", "wrench-ledger-handyman", "wrench-ledger-landscaping"],
        priceUsd: null, // SET BEFORE LAUNCH
        stripePriceIdEnvKey: "VITE_STRIPE_PRICE_ID_WL_BUNDLE"
      }
    }
  ] as const satisfies readonly Series[],

  titles: [
    {
      slug: "stop-getting-burned",
      seriesSlug: null,
      volumeNumber: null,
      status: "available",
      title: "Stop Getting Burned",
      subtitle: "How residential property owners and managers can stop overpaying contractors, eat the markup themselves, and run vendor operations like a pro.",
      shortPitch: "The vendor operations playbook for property owners and managers who are tired of getting nickel-and-dimed by contractors.",
      longDescription: "Stop Getting Burned is the field guide for property owners, asset managers, and small management firms who want to take back control of their vendor spend. It teaches the dispatcher's playbook from the buy side: how to scope work so it cannot be padded, how to read an invoice for hidden markup, how to handle disputes without going to court, how to vet a vendor in 20 minutes, and how to run a third-party inspection without paying a third-party fee. Includes thirteen ready-to-send templates plus the full Vendor Toolkit Workbook.",
      targetBuyer: "Single-asset and small-portfolio residential property owners, third-party property managers, and operators who suspect they are overpaying for repairs but lack the time or systems to prove it.",
      outcomes: [
        "A 20-minute vendor vetting process that screens out the bad actors before they touch your property",
        "An invoice review framework that catches markup, padding, and phantom labor in under 5 minutes per invoice",
        "A two-tier dispute system (soft, then hard) that resolves 80%+ of contractor disputes without litigation",
        "A scope-of-work template that locks down change-order abuse before the job starts",
        "A vendor onboarding kit that gets COIs, W-9s, and licensing on file before the first dispatch"
      ],
      contents: [
        { module: "01", title: "How You Get Burned", description: "The seven ways residential vendors extract margin from owners who are not paying attention." },
        { module: "02", title: "The Buy-Side Dispatcher", description: "How professional property managers run vendor operations." },
        { module: "03", title: "Vendor Vetting in 20 Minutes", description: "License lookup, COI verification, reference calls, online reputation scan." },
        { module: "04", title: "Scoping Work So It Cannot Be Padded", description: "Scopes that price the job, not the vendor's discretion. Change-order language and exclusion clauses." },
        { module: "05", title: "Reading an Invoice", description: "The five line items where markup hides." },
        { module: "06", title: "Disputes That Resolve in Days, Not Months", description: "The two-tier dispute model. When to escalate, when to walk away." },
        { module: "07", title: "Running Like a Pro Without the Overhead", description: "The minimum viable vendor operations stack: a vendor list, a COI tracker, an invoice file, a dispatch log." }
      ],
      templates: [
        { letter: "01", title: "Initial Vendor Outreach", description: "First-contact email to a vendor you want to onboard." },
        { letter: "02", title: "Vendor Onboarding Request", description: "Documents required before the first dispatch." },
        { letter: "03", title: "COI Expiration Follow-up", description: "Stops work cleanly when a vendor's coverage lapses." },
        { letter: "04", title: "Invoice Dispute (Soft)", description: "First-pass dispute language that resolves the majority of issues." },
        { letter: "05", title: "Invoice Dispute (Hard)", description: "Escalation language with a clear deadline and stated next step." },
        { letter: "06", title: "Dispatch Phone Script", description: "What to say when assigning a job. Scope, price, ETA." },
        { letter: "07", title: "Declining a Vendor", description: "A clean, professional decline letter." },
        { letter: "08", title: "Change Order Authorization", description: "Locks the vendor to a number before added work begins." },
        { letter: "09", title: "Warranty Claim", description: "Files a warranty claim the vendor cannot dodge." },
        { letter: "10", title: "PM Markup Review", description: "Forces transparency when a third-party PM stacks markup." },
        { letter: "11", title: "Third-Party Inspection Request", description: "Brings in an independent inspector to settle disputed completion." },
        { letter: "12", title: "Tenant Request Response", description: "Closes the loop with the tenant on timing and scope." },
        { letter: "13", title: "State Board Complaint", description: "When a vendor crosses into license violation, fraud, or unsafe work." }
      ],
      priceUsd: null, // SET BEFORE LAUNCH
      stripePriceIdEnvKey: "VITE_STRIPE_PRICE_ID_STOP_GETTING_BURNED",
      storageKey: "fulfillment/stop-getting-burned/Stop_Getting_Burned_Bundle.zip",
      coverImagePath: "/covers/stop-getting-burned.png",
      squareCoverImagePath: "/covers/stop-getting-burned-square.png",
      marketingDisclaimer: "Earnings and results disclaimer: The $2,400 figure referenced in our marketing reflects a benchmark commonly cited in commercial facility maintenance industry research. It is not a guarantee of savings. The three invoice teardowns shown on the sales page reflect real outcomes from audits conducted by the author. Your results depend on your vendor pool, the invoices you audit, and how consistently you apply the methods."
    },
    {
      slug: "wrench-ledger-cleaning",
      seriesSlug: "wrench-and-ledger",
      volumeNumber: 1,
      status: "available",
      title: "The Residential Cleaning Company Playbook",
      subtitle: "How to run a residential cleaning operation as a dispatch business, not a cleaning service.",
      shortPitch: "Build a residential cleaning company that scales without you ever holding a mop.",
      longDescription: "Volume 1 of Wrench & Ledger. The complete operating system for running a residential cleaning company as a sub-dispatch operation. Covers crew recruitment, per-home and recurring contract pricing, route density, the daily ops machine, and the four phases from first dispatch to a stable monthly recurring book.",
      targetBuyer: "Operators who want to start or systematize a residential cleaning company without doing the work themselves. Also: existing cleaners whose income is capped by the hours they can clean.",
      outcomes: [
        "A crew recruitment funnel that produces vetted cleaners in two weeks, not two months",
        "A pricing engine that quotes one-time cleans, recurring cleans, and deep cleans without leaving margin on the table",
        "A route-density model that turns recurring contracts into the highest-margin product in the business",
        "A weekly dashboard that shows revenue, cost, and margin per crew before Friday close",
        "A four-phase scaling roadmap from first dispatch to a recurring monthly book"
      ],
      contents: [
        { module: "01", title: "The Dispatch Model for Cleaning", description: "Why cleaning is a perfect dispatch category." },
        { module: "02", title: "Float and Cash Cycle for Cleaning", description: "Sizing capital around weekly sub pay versus monthly customer billing." },
        { module: "03", title: "48 Hours and $500", description: "Legal, insurance, scheduling tool, intake number, and Google Business Profile." },
        { module: "04", title: "Building a Cleaning Crew Roster", description: "Sourcing, vetting, tier system, pay, retention." },
        { module: "05", title: "Pricing Cleaning Without Doing the Cleaning", description: "Per-home, recurring, deep clean, and add-on pricing." },
        { module: "06", title: "The Daily Machine for Cleaning", description: "Intake, schedule, dispatch, confirm, complete, invoice, review." },
        { module: "07", title: "Lead Gen Without a Marketing Budget", description: "First 90 days at $0 paid spend." },
        { module: "08", title: "Four Phases: $0 to a Stable Recurring Book", description: "Proof, Traction, Recurring, Density." }
      ],
      templates: [
        { letter: "A", title: "Subcontractor Agreement (Cleaning)", description: "Independent contractor agreement tuned for cleaning crews." },
        { letter: "B", title: "Pricing Calculator (Cleaning)", description: "One-time, recurring, deep clean pricing engine." },
        { letter: "C", title: "Customer and Sub Scripts (Cleaning)", description: "Intake, recurring upgrade, objection, complaint, review." },
        { letter: "D", title: "Float Calculator (Cleaning)", description: "Starting capital and monthly cash cycle calculator." },
        { letter: "E", title: "Weekly Dashboard Tracker (Cleaning)", description: "Revenue, sub costs, margin, crew utilization." },
        { letter: "F", title: "Sub Onboarding Checklist (Cleaning)", description: "COI, W-9, scope, quality, first-job ride-along." },
        { letter: "G", title: "Proposal Calculator (Cleaning)", description: "Customer-facing proposal generator." }
      ],
      priceUsd: null, // SET BEFORE LAUNCH
      stripePriceIdEnvKey: "VITE_STRIPE_PRICE_ID_WL_CLEANING",
      storageKey: "fulfillment/wrench-ledger-cleaning/Wrench_Ledger_Cleaning_Bundle.zip",
      coverImagePath: "/covers/wrench-ledger-cleaning.png",
      squareCoverImagePath: "/covers/wrench-ledger-cleaning-square.png"
    },
    {
      slug: "wrench-ledger-drains",
      seriesSlug: "wrench-and-ledger",
      volumeNumber: 2,
      status: "available",
      title: "The Residential Drain Company Playbook",
      subtitle: "How to run a residential drain cleaning operation without owning a single jetter.",
      shortPitch: "Drain work is high-ticket, recurring, and a perfect dispatch category. This is the operating manual.",
      longDescription: "Volume 2 of Wrench & Ledger. The full dispatch playbook for a residential drain cleaning company. Covers tech recruitment, after-hours pricing, the upsell from cabling to hydro-jetting to camera and locate, the daily ops machine for emergency work, and the four-phase scale to a stable book of repeat customers and home warranty contracts.",
      targetBuyer: "Operators who want a high-ticket, weather-resistant, demand-stable service category. Also: drain technicians whose income is capped by the trucks they personally run.",
      outcomes: [
        "A drain tech roster that handles cabling, hydro-jetting, camera, and locate without you owning equipment",
        "A pricing engine for stoppage, jetting, camera, locate, and after-hours premiums that captures the upsell every time",
        "A dispatch model that handles emergency calls without burning out the techs",
        "A path into home warranty and home services contract work",
        "A four-phase scaling model that builds a repeatable, recurring book of business"
      ],
      contents: [
        { module: "01", title: "Why Drain is the Best Dispatch Category", description: "High ticket, weather-resistant, demand-stable. The upsell ladder is built in." },
        { module: "02", title: "Float and Cash Cycle for Drains", description: "After-hours premium pay versus next-day customer payment." },
        { module: "03", title: "48 Hours and $500", description: "Legal, insurance, after-hours intake, dispatch tool, GBP." },
        { module: "04", title: "Building a Drain Tech Roster", description: "Sourcing, vetting, equipment expectations, tier system, pay." },
        { module: "05", title: "Pricing Drain Work and the Upsell Ladder", description: "Stoppage, jetting, camera, locate, after-hours, emergency." },
        { module: "06", title: "The Daily Machine for Drains", description: "Intake, dispatch, complete, upsell, invoice, review." },
        { module: "07", title: "Lead Gen for a Drain Company", description: "GBP, home warranty contracts, plumber referral, word of mouth." },
        { module: "08", title: "Four Phases: $0 to a Stable Book", description: "Proof, Traction, Warranty Contracts, Density." }
      ],
      templates: [
        { letter: "A", title: "Subcontractor Agreement (Drain)", description: "Tuned for licensed drain techs running their own trucks." },
        { letter: "B", title: "Pricing Calculator (Drain)", description: "Stoppage, jetting, camera, locate, after-hours, emergency." },
        { letter: "C", title: "Customer and Sub Scripts (Drain)", description: "Emergency intake, upsell, objection, complaint, review." },
        { letter: "D", title: "Float Calculator (Drain)", description: "After-hours sub pay versus next-day customer payment." },
        { letter: "E", title: "Weekly Dashboard Tracker (Drain)", description: "Revenue, sub costs, margin, tech utilization, after-hours premium." },
        { letter: "F", title: "Sub Onboarding Checklist (Drain)", description: "License, COI, equipment, after-hours availability, scope." },
        { letter: "G", title: "Proposal Calculator (Drain)", description: "Stoppage, jetting, camera, locate line items." }
      ],
      priceUsd: null, // SET BEFORE LAUNCH
      stripePriceIdEnvKey: "VITE_STRIPE_PRICE_ID_WL_DRAINS",
      storageKey: "fulfillment/wrench-ledger-drains/Wrench_Ledger_Drains_Bundle.zip",
      coverImagePath: "/covers/wrench-ledger-drains.png",
      squareCoverImagePath: "/covers/wrench-ledger-drains-square.png"
    },
    {
      slug: "wrench-ledger-handyman",
      seriesSlug: "wrench-and-ledger",
      volumeNumber: 3,
      status: "available",
      title: "The Residential Handyman Playbook",
      subtitle: "How I built a $22K/month home repair brokerage without owning a single tool.",
      shortPitch: "The dispatch model that runs handyman franchises, run independently for under $500.",
      longDescription: "Volume 3 of Wrench & Ledger. The complete operating system for running a residential handyman dispatch business. Eight chapters covering the franchise model without the franchise fee, float management, 48-hour launch, sub recruitment, pricing without trade skills, daily operations, free lead generation, and the four phases from $0 to $22K/month.",
      targetBuyer: "Residential handymen whose bodies are breaking down and income is capped at hours worked. Also: non-trades people who want to start a home repair dispatch operation without learning a trade.",
      outcomes: [
        "A 48-hour launch checklist that gets you legally set up, insured, and answering the phone for under $500",
        "The exact pricing engine used to quote 3,200+ jobs without ever picking up a tool",
        "A sub recruitment and vetting system that builds an A-tier roster",
        "A float management model that prevents the cash gap that kills most new brokers in month two",
        "A daily operations machine that scales from 2 dispatches a day to 25+ without adding overhead"
      ],
      contents: [
        { module: "01", title: "The Franchise Playbook Without the Franchise Fee", description: "How $50K-$80K franchise operations work, run independently for under $500." },
        { module: "02", title: "Float: The Number That Kills Most Brokers", description: "The cash cycle gap between paying subs and collecting from customers." },
        { module: "03", title: "48 Hours and $500", description: "LLC, insurance, bank account, scheduling tool, GBP. Itemized with costs." },
        { module: "04", title: "Building a Sub Roster That Outperforms Employees", description: "Sourcing, four-step vetting, tier system, pay by trade, retention." },
        { module: "05", title: "Quoting Work You Have Never Done With Your Hands", description: "GP-by-subtraction pricing, 25-job pricing sheet, 11-region anchors." },
        { module: "06", title: "Ring to Revenue: The Daily Machine", description: "The 8-step job lifecycle from intake to review request." },
        { module: "07", title: "Leads Without a Marketing Budget", description: "$0 marketing for the first 3 months." },
        { module: "08", title: "Four Phases: $0 to $22K", description: "Proof, Traction, Systems, Machine." }
      ],
      templates: [
        { letter: "A", title: "Subcontractor Agreement (Handyman)", description: "Ready-to-sign independent contractor agreement." },
        { letter: "B", title: "Pricing Calculator (Handyman)", description: "25-job pricing engine with regional anchors." },
        { letter: "C", title: "Customer and Sub Scripts (Handyman)", description: "Intake, objection, review, check-in, unpaid invoice, complaint, decline." },
        { letter: "D", title: "Float Calculator (Handyman)", description: "Starting capital and monthly cash cycle tracker." },
        { letter: "E", title: "Weekly Dashboard Tracker (Handyman)", description: "Daily revenue, sub costs, materials, overhead, owner draw." },
        { letter: "F", title: "Sub Onboarding Checklist (Handyman)", description: "On-time, quality, callback, availability, feedback rating." },
        { letter: "G", title: "Proposal Calculator (Handyman)", description: "Labor + materials + travel + shipping with 40% default markup." }
      ],
      priceUsd: null, // SET BEFORE LAUNCH
      stripePriceIdEnvKey: "VITE_STRIPE_PRICE_ID_WL_HANDYMAN",
      storageKey: "fulfillment/wrench-ledger-handyman/Wrench_Ledger_Handyman_Bundle.zip",
      coverImagePath: "/covers/wrench-ledger-handyman.png",
      squareCoverImagePath: "/covers/wrench-ledger-handyman-square.png"
    },
    {
      slug: "wrench-ledger-landscaping",
      seriesSlug: "wrench-and-ledger",
      volumeNumber: 4,
      status: "available",
      title: "The Residential Landscaping Playbook",
      subtitle: "How to run a residential landscaping company as a recurring dispatch operation.",
      shortPitch: "Landscaping is one of the most recurring service categories there is. This is the operating manual.",
      longDescription: "Volume 4 of Wrench & Ledger. The complete dispatch playbook for a residential landscaping company. Covers crew recruitment, route density, recurring contract pricing, seasonal pricing, daily ops, and the four-phase scaling model with seasonal upsells.",
      targetBuyer: "Operators who want a high-recurring service category with built-in seasonal upsells. Also: existing landscapers whose income is capped by the routes they personally run.",
      outcomes: [
        "A landscaping crew roster that handles weekly maintenance, cleanups, and seasonal upsells",
        "A pricing engine for weekly cuts, recurring contracts, cleanups, fertilization, and one-off jobs",
        "A route-density model that prints margin once you cross break-even per route",
        "A seasonal upsell calendar (spring, fall, winter) that adds 30-40% to recurring revenue",
        "A four-phase scaling model from first dispatch to a stable recurring book"
      ],
      contents: [
        { module: "01", title: "Why Landscaping is the Most Recurring Service Category", description: "Weekly cuts versus one-time. Route density as the lever." },
        { module: "02", title: "Float and Cash Cycle for Landscaping", description: "Weekly sub pay, monthly customer billing, seasonal swings." },
        { module: "03", title: "48 Hours and $500", description: "Legal, insurance, scheduling tool, intake number, GBP." },
        { module: "04", title: "Building a Landscaping Crew Roster", description: "Sourcing, vetting, equipment, tier system, pay, seasonal availability." },
        { module: "05", title: "Pricing Cuts, Contracts, and Cleanups", description: "Per-cut, recurring, cleanup, fertilization, mulch, one-off." },
        { module: "06", title: "The Daily Machine for Landscaping", description: "Route, dispatch, complete, invoice, follow-up, review." },
        { module: "07", title: "Lead Gen for a Landscaping Company", description: "GBP, Nextdoor, neighborhood density, referral." },
        { module: "08", title: "Four Phases: $0 to a Stable Recurring Book", description: "Proof, Traction, Recurring, Density and Seasonal." }
      ],
      templates: [
        { letter: "A", title: "Subcontractor Agreement (Landscaping)", description: "Tuned for landscaping crews running their own equipment." },
        { letter: "B", title: "Pricing Calculator (Landscaping)", description: "Per-cut, recurring, cleanup, fertilization, mulch pricing engine." },
        { letter: "C", title: "Customer and Sub Scripts (Landscaping)", description: "Intake, recurring upgrade, seasonal upsell, objection, complaint, review." },
        { letter: "D", title: "Float Calculator (Landscaping)", description: "Weekly crew pay versus monthly customer billing. Seasonal cash flow." },
        { letter: "E", title: "Weekly Dashboard Tracker (Landscaping)", description: "Revenue, crew costs, margin, route utilization, seasonal upsell tracking." },
        { letter: "F", title: "Sub Onboarding Checklist (Landscaping)", description: "COI, W-9, equipment, route capacity, seasonal availability." },
        { letter: "G", title: "Proposal Calculator (Landscaping)", description: "Customer-facing proposal generator for recurring contracts and seasonal upsells." }
      ],
      priceUsd: null, // SET BEFORE LAUNCH
      stripePriceIdEnvKey: "VITE_STRIPE_PRICE_ID_WL_LANDSCAPING",
      storageKey: "fulfillment/wrench-ledger-landscaping/Wrench_Ledger_Landscaping_Bundle.zip",
      coverImagePath: "/covers/wrench-ledger-landscaping.png",
      squareCoverImagePath: "/covers/wrench-ledger-landscaping-square.png"
    },
    {
      slug: "wrench-ledger-fire-life-safety",
      seriesSlug: "wrench-and-ledger",
      volumeNumber: 5,
      status: "coming_soon",
      title: "The Fire Life Safety Playbook",
      subtitle: "How to run a residential fire life safety inspection and service operation.",
      shortPitch: "Coming soon. Volume 5 of Wrench & Ledger.",
      longDescription: "Volume 5 of Wrench & Ledger. The complete dispatch playbook for a residential fire life safety operation: extinguisher inspection, smoke and CO detector service, sprinkler inspection, and code-driven recurring contracts. Currently in production. Sold separately when released. Not included in the 4-Volume Bundle.",
      targetBuyer: "Operators who want a high-margin, code-driven, recurring inspection category with low equipment overhead. Also: licensed fire technicians whose income is capped at routes they personally run.",
      outcomes: ["Coming soon."],
      contents: [
        { module: "TBD", title: "In production", description: "Volume 5 is being written. Sign up to be notified the day it ships." }
      ],
      templates: [
        { letter: "TBD", title: "In production", description: "Full template suite to match Volumes 1 through 4." }
      ],
      priceUsd: null,
      stripePriceIdEnvKey: null,
      storageKey: null,
      coverImagePath: "/covers/wrench-ledger-fire-life-safety.png",
      squareCoverImagePath: "/covers/wrench-ledger-fire-life-safety-square.png"
    }
  ] as const satisfies readonly Title[],

  faqItems: [
    { question: "What is Sann Codex?", answer: "Sann Codex is the publishing imprint behind Wrench & Ledger and other operator titles. Every title is written by an operator who has run the system being taught and ships with the templates they actually use." },
    { question: "Are these subscriptions?", answer: "No. Every title is a one-time purchase. You own the PDF and the templates. No upsells, no mastermind funnels, no monthly fees." },
    { question: "What format are the deliverables?", answer: "Each purchase is a single ZIP. Inside: the playbook PDF, every template (DOCX or XLSX), and a quick-start sheet." },
    { question: "Can I use the templates in my real business?", answer: "Yes. The templates are commercial-use licensed for the buyer and the buyer's operating entity. They are not transferable, resellable, or redistributable." },
    { question: "Are the Wrench & Ledger volumes sold individually or only as a bundle?", answer: "Both. Each volume (Cleaning, Drains, Handyman, Landscaping) is a complete, standalone playbook and can be purchased on its own. The 4-Volume Bundle is a discounted price for all four together. Future volumes, including Volume 5 (Fire Life Safety), are sold separately and are not included in the bundle." },
    { question: "What is the refund policy?", answer: "30-day satisfaction guarantee. If the material does not meet your expectations, email within 30 days describing what fell short. We will issue a full refund. One refund per customer. Download access is revoked upon refund." },
    { question: "How do I get the file after purchase?", answer: "The Stripe receipt email contains a download link. The link goes through Sann Codex and resolves to a signed URL valid for 24 hours. The download page also lets you re-issue the link by entering the email used at checkout." },
    { question: "Who is behind these books?", answer: "Mike Hundemer. Operator, founder of Patriot FM and TradeWorx ITM. Every title in the catalog is written by a working operator." }
  ]
} as const;
