export type EvidenceClassification =
  | "observed"
  | "documented"
  | "partially-documented"
  | "third-party-confirmed"
  | "simulated"
  | "inferred"
  | "not-tested";


export interface AnalystEvaluation {
  editorialNarrative: string;
  idealEnterpriseWorkloads: string[];
  knownLimitations: string[];
  coreStrengths: string[];
}

export interface CustomerSentiment {
  aggregateRatings: {
    platform: string;
    rating: string;
    reviewCount: string;
    notes?: string;
    /** Shown for context but not averaged (e.g. a broader parent-product listing). */
    excludeFromAverage?: boolean;
  }[];
  positiveThemes: string[];
  negativeThemes: string[];
  contradictions?: string;
}

export interface AICapabilities {
  assessment: string;
  strengths: string[];
  weaknesses: string[];
  governance?: string;
}

export interface PricingDetails {
  model: string;
  breakdown: { component: string; price: string }[];
  tcoConsiderations: string[];
  uncertainty?: string;
}

export interface EvidenceSource {
  title: string;
  type: string;
  description: string;
  url: string;
  date?: string;
}

export interface Vendor {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  founded: number;
  hq: string;
  website: string;
  rating: number; // fallback only; overwritten by computeAggregateRating() when sourced ratings exist
  reviewCount: number; // fallback only; see computeAggregateRating()
  pricing: string;
  freeTrial: boolean;
  bestFor: string[];
  pros: string[];
  cons: string[];
  features: string[];
  integrations: string[];
  certifications: string[];
  deployment: string[];
  hidden?: boolean; // If true, vendor is excluded from public listings
  // ASCS 12-Dimension Research Evaluation
  ascsScores: Record<number, number>;
  ascsEvidence: Record<number, EvidenceClassification>;
  ascsComposite: number;
  architectureProfile: {
    erpCoupling: "Native / Deep Transactional" | "Bi-Directional Sync" | "Connector-Based / Middleware" | "Third-Party ETL / API" | "Uncoupled / Standalone";
    reasoningEngine: string;
    agenticTier: "Autonomous Multi-Step" | "Deterministic Co-Pilot" | "Task Automation" | "Analytics-Only";
  };
  workloadFit: {
    idealDeployment: string;
    keyTradeOff: string;
  };
  analystEvaluation?: AnalystEvaluation;
  customerSentiment?: CustomerSentiment;
  aiCapabilities?: AICapabilities;
  pricingDetails?: PricingDetails;
  evidenceSources?: EvidenceSource[];
  parentCompany?: {
    name: string;
    website: string;
    relationship: string;
    description: string;
    services: string[];
  };
}

export const VENDORS: Vendor[] = [
  {
    slug: "salesforce",
    name: "Salesforce",
    tagline: "An AI-powered CRM — Einstein AI, Agentforce, Data Cloud",
    category: "Enterprise CRM & Ecosystem",
    founded: 1999,
    hq: "San Francisco, CA",
    website: "https://salesforce.com",
    rating: 4.4,
    reviewCount: 25877,
    pricing: "From $25/user/mo (Starter) to $550/user/mo (Agentforce)",
    freeTrial: true,
    bestFor: ["Enterprise CRM", "Large sales teams", "Organizations needing massive ecosystem", "AI-native CRM strategies"],
    pros: [
      "Extensive CRM ecosystem with vendor-reported 7,000+ AppExchange integrations",
      "Einstein AI integrated across Salesforce products",
      "Agentforce is designed to enable autonomous AI agents for sales and service",
      "Security certifications: SOC 2, ISO 27001, FedRAMP, HIPAA",
      "Large talent pool — vendor reports wide availability of certified administrators",
      "Strong customization depth — extensive flexibility for complex workflows",
    ],
    cons: [
      "Users report Year-1 TCO typically 2.5x to 3x the license fee",
      "Pricing structure includes add-on costs beyond the base license",
      "Implementation timelines of six months are reported at Enterprise tier",
      "Requires dedicated Salesforce admin — admin cost often exceeds license cost for <50 reps",
      "Billing and contract practices: auto-renewal and billing issues are frequently mentioned on public review platforms",
      "Vendor lock-in risk — data migration is complex and expensive",
    ],
    features: ["Pipeline Management", "Einstein GPT", "Agentforce", "Data Cloud", "Flow Automation", "Tableau CRM", "Revenue Intelligence", "Marketing Cloud"],
    integrations: ["Microsoft 365", "Google Workspace", "Slack", "SAP", "Oracle", "HubSpot", "Marketo", "DocuSign", "Zoom", "LinkedIn"],
    certifications: ["SOC 2 Type II", "ISO 27001", "FedRAMP", "HIPAA", "GDPR", "CSA STAR"],
    deployment: ["Cloud (SaaS)", "Hyperforce"],
    analystEvaluation: {
      editorialNarrative: "Industry reports suggest Salesforce holds approximately 20.7% of the global CRM market and is used by over 150,000 companies. The platform spans Sales Cloud, Service Cloud, Marketing Cloud, Commerce Cloud, Data Cloud, and the Agentforce AI platform. Public customer-market evidence shows generally positive product sentiment across major review platforms, with notably divergent billing and support experience reported on consumer-focused review sites. The platform's fundamental paradox: extensive flexibility creates unlimited complexity. Reviews CXO analysis notes a fundamental paradox: the platform's extensive flexibility simultaneously enables complex customization and introduces substantial complexity.",
      idealEnterpriseWorkloads: ["Enterprise sales organizations with complex multi-stage processes", "Multi-cloud deployments (Sales + Service + Marketing)", "Organizations needing extensive AppExchange ecosystem", "Companies with dedicated Salesforce admin capacity"],
      knownLimitations: ["Users report Year-1 TCO typically 2.5x to 3x the license fee", "Six to eighteen month implementation timelines for Enterprise/Unlimited", "Admin dependency — consultancy support runs $150-$300/hour", "CPQ migration complexity (CIOs learned about end-of-sale through Reddit)", "August 2025 6% price increase creates budgeting uncertainty"],
      coreStrengths: ["Extensive CRM ecosystem (7,000+ AppExchange integrations)", "Extensive customization flexibility in the CRM market", "Agentforce autonomous agents with Atlas Reasoning Engine", "Einstein Trust Layer enterprise AI safety framework", "Massive global admin talent pool and Trailhead training ecosystem"]
    },
    customerSentiment: {
      aggregateRatings: [
        { platform: "G2", rating: "4.4/5", reviewCount: "27,723", notes: "Agentforce Sales (formerly Sales Cloud) listing" },
        { platform: "Capterra", rating: "4.4/5", reviewCount: "18,833", notes: "Salesforce Sales Cloud" },
        { platform: "Gartner Peer Insights", rating: "4.4/5", reviewCount: "2,475", notes: "Salesforce Sales Cloud" },
        { platform: "TrustRadius", rating: "8.8/10", reviewCount: "3,472", notes: "Agentforce Sales (formerly Sales Cloud)" },
        { platform: "Trustpilot", rating: "1.3/5", reviewCount: "644", notes: "Consumer site; 84% one-star; billing/support complaints" },
      ],
      positiveThemes: [
        "Customization depth — reviewers consistently praise ability to handle complex, multi-stage sales processes",
        "AppExchange ecosystem — 7,000+ integrations create breadth no competitor fully matches",
        "Reporting and analytics — pipeline visibility and reporting receive strong marks",
        "Enterprise scale — handles complex multi-org, multi-currency, multi-territory deployments",
        "Community and training — Trailhead, Trailblazer Community, large certification ecosystem",
      ],
      negativeThemes: [
        "Total cost of ownership — most dominant negative theme. 'Real Year-1 TCO is typically 2.5x to 3x the license fee'",
        "Implementation complexity — six-month timelines norm at Enterprise tier; 12-18 months for multi-cloud Unlimited",
        "Admin dependency — Reviews CXO research indicates dedicated administrators are frequently required, and for teams under 50 reps, this cost often exceeds the license cost",
        "Billing and contract practices — auto-renewal and billing issues are frequently mentioned on public consumer review platforms",
        "UI complexity — Reviews CXO synthesis indicates the interface can present a steep learning curve for new users",
        "Price increases — August 2025 6% increase (first in seven years) creates budgeting uncertainty",
      ],
      contradictions: "Product-focused review platforms show strong positive sentiment, while consumer-focused review sites report dramatically worse billing and support experiences. Both perspectives are valid — they measure different things.",
    },
    pricingDetails: {
      model: "Per-user/month, tiered by edition. Annual billing required for Enterprise+.",
      breakdown: [
        { component: "Starter Suite", price: "$25/user/month" },
        { component: "Pro Suite", price: "$100/user/month" },
        { component: "Enterprise", price: "$175/user/month" },
        { component: "Unlimited", price: "$350/user/month" },
        { component: "Agentforce 1 Sales", price: "$550/user/month" },
        { component: "Data Cloud (standalone)", price: "$1.25/1,000 credits" },
        { component: "Agentforce conversations", price: "$2/conversation" },
      ],
      tcoConsiderations: [
        "Users report Year-1 TCO typically 2.5x to 3x the license fee",
        "Implementation costs: $50K-$500K+ depending on scope",
        "Dedicated admin required — $80K-$150K/year salary",
        "Consultancy support: $150-$300/hour",
        "MuleSoft integration for ERP: $50K-$200K additional",
        "Data Cloud adds significant cost for AI capabilities",
        "Budget on assumption renewal quote will be higher than original",
      ],
      uncertainty: "December 2026 edition simplification (Core 500K / Advanced 1M / Max 2.75M Flex Credits at $550/user/mo) and provisional external MCP/API enterprise agent metering ($0.01–$0.10/action, not yet billed) remain subject to change.",
    },
    evidenceSources: [
      { title: "Salesforce CRM Pricing Page", type: "Official", description: "Current pricing reviewed July 2026", url: "https://www.salesforce.com/pricing/", date: "July 2026" },
      { title: "Salesforce Sales Cloud Reviews", type: "Independent", description: "Public customer reviews across independent platforms", url: "https://www.g2.com/products/salesforce-sales-cloud/reviews", date: "Retrieved Aug 2026" },
      { title: "Salesforce Customer Reviews", type: "Customer", description: "Consumer-focused customer experience reports", url: "https://www.trustpilot.com/review/salesforce.com", date: "Retrieved Aug 2026" },
      { title: "Salesforce Enterprise Reviews", type: "Analyst", description: "Enterprise buyer reviews and assessments", url: "https://www.gartner.com/reviews/market/sales-force-automation/vendor/salesforce", date: "Retrieved Aug 2026" },
      { title: "Salesforce CPQ Analysis", type: "Industry", description: "CPQ migration issues and Revenue Cloud concerns", url: "https://www.cio.com/article/salesforce-cpq/", date: "2025" },
    ],
    ascsScores: { "1": 7.2, "2": 9.8, "3": 8.2, "4": 8.8, "5": 9.4, "6": 8.8, "7": 7.5, "8": 9.9, "9": 8.2, "10": 7.8, "11": 9.9, "12": 9.9 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "observed", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 8.7,
    architectureProfile: { "erpCoupling": "Connector-Based / Middleware", "reasoningEngine": "Einstein Trust Layer + Agentforce LLM Gateway", "agenticTier": "Autonomous Multi-Step" },
    workloadFit: { "idealDeployment": "Global enterprise sales organizations standardized on Salesforce CRM requiring extensive AppExchange integrations and global admin talent pools.", "keyTradeOff": "High Total Cost of Ownership (TCO) with add-on licensing and substantial integration overhead for native ERP data grounding." },
  },
  {
    slug: "microsoft-dynamics-365",
    name: "Microsoft Dynamics 365",
    tagline: "AI-Powered Business Applications — Copilot Across ERP & CRM",
    category: "CRM + ERP / Enterprise Operations",
    founded: 2016,
    hq: "Redmond, WA",
    website: "https://dynamics.microsoft.com",
    rating: 4.3,
    reviewCount: 7165,
    pricing: "From $65/user/mo (Sales Professional) to $300/user/mo (Finance Premium)",
    freeTrial: true,
    bestFor: ["Microsoft-ecosystem enterprises", "Unified ERP + CRM", "Hybrid deployment needs", "Organizations seeking modular adoption"],
    pros: [
      "Unified ERP + CRM platform — Finance, Supply Chain, Sales, Service in one",
      "Copilot AI assistants embedded across all Dynamics 365 apps",
      "Deep integration with Microsoft 365, Teams, Azure, Power Platform",
      "Enterprise security: FedRAMP High, SOC 1/2/3, ISO 27001, HIPAA",
      "Modular architecture — license individual modules independently",
      "Power Platform extensibility — low-code customization via Power Automate and Power Apps",
    ],
    cons: [
      "Industry reports indicate 50-75% of large ERP projects can run over initial budget or timeline",
      "Licensing complexity — multi-tier, multi-application model is confusing to budget",
      "Customization debt — systems become 'untouchable' after heavy customization",
      "Post-go-live costs far exceed initial implementation budget",
      "CRM capabilities less mature than Salesforce for pure sales use cases",
      "Copilot capabilities vary widely in production-readiness across modules",
    ],
    features: ["Sales Hub", "Customer Service Hub", "Copilot AI", "Power Automate", "Power BI", "Dataverse", "Business Central", "Supply Chain Management"],
    integrations: ["Microsoft 365", "Teams", "Azure", "Power Platform", "LinkedIn", "SAP", "Oracle", "Adobe", "DocuSign"],
    certifications: ["SOC 2 Type II", "ISO 27001", "FedRAMP High", "HIPAA", "GDPR"],
    deployment: ["Cloud (SaaS)", "Hybrid", "On-Prem (limited)"],
    analystEvaluation: {
      editorialNarrative: "Microsoft Dynamics 365 is a modular suite of cloud-based business applications spanning both ERP and CRM. It runs on Microsoft Azure and integrates natively with Microsoft 365, Teams, and the Power Platform. Microsoft reports over 60,000 organizations worldwide use Dynamics 365, with particular traction in the upper mid-market, capturing share from legacy SAP ECC and Oracle E-Business Suite customers. The platform's modular architecture is both its greatest strength and its most significant risk — organizations can adopt incrementally, but the complexity of orchestrating multiple modules creates implementation risk. Implementation evidence is cautionary: Industry reports indicate 50-75% of large ERP projects can run over initial budget, and industry reports cite 80% project underperformance rates. Reviews CXO analysis identifies cases where implementation spending substantially exceeded initial budget, leading to system replacement.",
      idealEnterpriseWorkloads: ["Microsoft 365-centric organizations seeking unified ERP + CRM", "Upper mid-market companies (200-2000 employees) migrating from legacy ERP", "Hybrid deployment scenarios requiring Azure Arc on-premises extension", "Organizations with dedicated Microsoft partner support"],
      knownLimitations: ["50-75% of large ERP projects run over budget or timeline", "Licensing complexity across multiple apps adds up quickly", "Customization debt creates 'untouchable' systems after heavy customization", "Post-go-live costs far exceed initial implementation budget", "Copilot maturity varies significantly by module"],
      coreStrengths: ["Unified ERP + CRM in a single platform", "Native Microsoft 365, Teams, Azure integration", "Modular architecture enabling incremental adoption", "Power Platform low-code extensibility", "Enterprise-grade security (FedRAMP High, SOC 1/2/3)"]
    },
    customerSentiment: {
      aggregateRatings: [
        { platform: "G2", rating: "3.8/5", reviewCount: "1,629", notes: "Dynamics 365 Sales listing" },
        { platform: "Capterra", rating: "4.4/5", reviewCount: "5,797", notes: "Dynamics 365 umbrella listing (all apps); Sales listing has too few reviews" },
        { platform: "Gartner Peer Insights", rating: "4.3/5", reviewCount: "616", notes: "Microsoft Dynamics 365 Sales" },
        { platform: "TrustRadius", rating: "8.1/10", reviewCount: "1,029", notes: "Microsoft Dynamics 365 (no separate Sales listing)" },
      ],
      positiveThemes: [
        "Microsoft 365 Integration — most consistently praised capability across all review sources",
        "Modular Architecture — organizations appreciate ability to adopt individual modules without full suite commitment",
        "Power Platform Extensibility — low-code customization receives strong marks from technical reviewers",
        "Reporting and Analytics — Power BI integration provides strong embedded analytics",
        "Scalability — reviewers consistently note the platform handles growth well",
      ],
      negativeThemes: [
        "Implementation Complexity — Industry reports indicate 50-75% of large ERP projects can run over initial budget or timeline",
        "Licensing Complexity — multi-tier, multi-application model described as confusing and difficult to budget",
        "Customization Debt — Reviews CXO research notes that ease of customization can lead to heavily modified systems that become difficult to maintain over time",
        "Post-Go-Live Costs — Reviews CXO synthesis highlights that ongoing partner reliance and data cleanup often exceed initial budgets",
        "AI Readiness vs. Reality — Copilot capabilities vary widely in production-readiness across modules",
      ],
      contradictions: "Different review platforms show varying ratings, suggesting different user segments report different experiences. The implementation failure rate (50-75%) contrasts with strong platform capabilities once deployed.",
    },
    pricingDetails: {
      model: "Per-user/month, tiered by module and edition. Attach licensing reduces cost for additional apps.",
      breakdown: [
        { component: "Sales Professional", price: "$65/user/month" },
        { component: "Sales Enterprise", price: "$105/user/month" },
        { component: "Sales Premium", price: "$150/user/month" },
        { component: "Business Central Essentials", price: "$80/user/month" },
        { component: "Finance", price: "$210/user/month" },
        { component: "Supply Chain Management", price: "$210/user/month" },
        { component: "Attach licensing (additional apps)", price: "$30/user/month" },
      ],
      tcoConsiderations: [
        "Implementation costs: $75K (small) to $2M+ (enterprise)",
        "Attach licensing makes multi-app deployments more affordable",
        "Post-go-live costs (partner reliance, data cleanup) often exceed initial budget",
        "Copilot Credits consumed by agent actions ($0.25 per autonomous trigger)",
        "Microsoft 365 E3/E5 base license required for Copilot features",
      ],
      uncertainty: "Copilot Credits pricing and consumption rates are evolving. Implementation costs vary dramatically by partner and scope.",
    },
    evidenceSources: [
      { title: "Microsoft Dynamics 365 Pricing", type: "Official", description: "Current pricing reviewed July 2026", url: "https://dynamics.microsoft.com/en-us/pricing/", date: "July 2026" },
      { title: "Microsoft Dynamics 365 Reviews", type: "Independent", description: "Public customer reviews across independent platforms", url: "https://www.g2.com/products/microsoft-dynamics-365/reviews", date: "Retrieved Aug 2026" },
      { title: "Microsoft Dynamics 365 Enterprise Reviews", type: "Analyst", description: "Enterprise buyer assessments and market analysis", url: "https://www.gartner.com/reviews/market/customer-service-representative/microsoft/dynamics-365", date: "Retrieved Aug 2026" },
      { title: "Financial Leadership Perspectives", type: "CXO", description: "Implementation experience reports from finance leaders", url: "https://www.linkedin.com/posts/kunalfpatel_", date: "2025" },
      { title: "Microsoft Service Trust Portal", type: "Official", description: "SOC 1/2/3, FedRAMP High, ISO 27001 compliance", url: "https://servicetrust.microsoft.com", date: "Retrieved Aug 2026" },
    ],
    ascsScores: { "1": 9.4, "2": 8.9, "3": 9, "4": 8.7, "5": 9, "6": 8.3, "7": 7.8, "8": 9.9, "9": 8.2, "10": 8.4, "11": 9.2, "12": 9.4 },
    ascsEvidence: { "1": "observed", "2": "observed", "3": "observed", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 8.9,
    architectureProfile: { "erpCoupling": "Native / Deep Transactional", "reasoningEngine": "Azure OpenAI Service + Microsoft Graph Copilot", "agenticTier": "Autonomous Multi-Step" },
    workloadFit: { "idealDeployment": "Enterprises invested in Microsoft 365, Azure, and Dynamics seeking unified CRM and ERP operational telemetry in one ecosystem.", "keyTradeOff": "Steep administrative complexity when orchestrating between Azure Dataverse and heterogeneous third-party platforms." },
  },
  {
    slug: "hubspot",
    name: "HubSpot",
    tagline: "Smart CRM + Sales, Marketing & Service Hubs — Powered by Breeze AI",
    category: "CRM",
    founded: 2006,
    hq: "Cambridge, MA",
    website: "https://www.hubspot.com",
    rating: 4.4,
    reviewCount: 14400,
    pricing: "Free → Starter $15–$20/seat/mo → Professional $90–$100/seat/mo → Enterprise $150/seat/mo",
    freeTrial: true,
    bestFor: ["Growing B2B companies", "Marketing + Sales alignment", "Mid-market teams prioritizing fast adoption"],
    pros: [
      "Consistently high usability scores — fast onboarding and minimal rep friction",
      "Free CRM tier and $15–$20/seat Starter plan provide a low-friction entry point",
      "Breeze AI assistant, Copilot, and Prospecting Agent embedded across hubs",
      "Unified Marketing, Sales, and Service data model reduces internal sync overhead",
      "Strong 1,500+ App Marketplace ecosystem for SaaS and inbound GTM stacks",
    ],
    cons: [
      "Sharp 'Professional cliff': jumping from Starter ($15–$20/seat) to Professional ($90–$100/seat) plus $1,500 mandatory onboarding",
      "Enterprise tier ($150/seat/mo + $3,500 onboarding) and seat-type splits (Core vs. Sales seats) escalate TCO rapidly",
      "Limited native ERP transactional coupling — relies on middleware or third-party connectors for SAP/Oracle",
      "Breeze AI autonomous agents consume metered HubSpot Credits (unused credits do not roll over)",
      "Rigid annual contract, auto-renewal, and downgrade policies frequently criticized on Trustpilot",
    ],
    features: ["Breeze AI & Copilot", "Breeze Prospecting Agent", "Sales Hub", "Marketing Hub", "Service Hub", "Operations Hub", "Custom Reports", "Workflows", "Sequences"],
    integrations: ["1,500+ via App Marketplace", "Slack", "Microsoft 365", "Google Workspace", "Salesforce", "Zoom", "Shopify", "Stripe", "Zapier"],
    certifications: ["SOC 2 Type II", "SOC 3", "ISO 27001 (AWS Infra)", "HIPAA (Enterprise w/ BAA)", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    analystEvaluation: {
      editorialNarrative: "HubSpot has evolved from an inbound marketing tool into a full-suite Smart CRM and Sales Hub platform serving startups through mid-market and select enterprise teams. Across major B2B software marketplaces (G2, Capterra, Gartner Peer Insights), HubSpot averages 4.4/5 for intuitive UI, fast deployment, and unified marketing-to-sales attribution. However, buyer sentiment splits sharply on commercial flexibility: jumping from Starter ($15–$20/seat/mo) to Professional ($90–$100/seat/mo) introduces mandatory onboarding fees ($1,500–$3,500), Core vs. Sales seat gating, and metered HubSpot Credits for Breeze AI agents—while consumer/billing feedback on Trustpilot highlights rigid renewal and downgrade terms.",
      idealEnterpriseWorkloads: [
        "High-velocity B2B sales and marketing teams seeking unified pipeline and attribution",
        "Mid-market organizations prioritizing rapid rep adoption over heavy custom coding",
        "Companies standardizing inbound marketing, sales sequences, and service ticketing on one SaaS stack"
      ],
      knownLimitations: [
        "Limited native transactional ERP connectivity (no deep SAP/Oracle operational grounding without middleware)",
        "Steep price jump at Professional ($90–$100/seat) and Enterprise ($150/seat) plus mandatory $1,500–$3,500 onboarding",
        "Breeze AI autonomous workflows consume monthly HubSpot Credits that expire without rollover",
        "Strict annual contract and seat-downgrade terms frequently cited in billing disputes"
      ],
      coreStrengths: [
        "Industry-leading ease of use and fast time-to-value compared to legacy enterprise CRMs",
        "Unified Smart CRM data layer across Marketing, Sales, Service, and Operations Hubs",
        "1,500+ App Marketplace integrations for modern SaaS GTM tooling",
        "Accessible entry pricing (Free and Starter tiers) for early-stage scaling"
      ]
    },
    customerSentiment: {
      aggregateRatings: [
        { platform: "G2", rating: "4.4/5", reviewCount: "14,463", notes: "HubSpot Sales Hub; strong usability, pipeline, and workflow ratings" },
        { platform: "Capterra", rating: "4.5/5", reviewCount: "587", notes: "HubSpot Sales Hub; praised for productivity and starter value" },
        { platform: "Gartner Peer Insights", rating: "4.4/5", reviewCount: "482", notes: "Sales Hub (Sales Force Automation Platforms)" },
        { platform: "TrustRadius", rating: "8.9/10", reviewCount: "584", notes: "HubSpot Sales Hub" },
        { platform: "Trustpilot", rating: "1.7/5", reviewCount: "1,000+", notes: "Consumer site; billing, renewal and downgrade complaints" },
      ],
      positiveThemes: [
        "Ease of use & fast adoption — minimal rep training required compared to Salesforce",
        "Unified marketing and sales data — single source of truth for inbound-to-pipeline tracking",
        "Workflow automation & email sequences — strong everyday sales productivity",
        "Low-friction entry — Free CRM and Starter tier deliver immediate value for smaller teams",
      ],
      negativeThemes: [
        "Pricing cliffs — steep jump to Professional/Enterprise tiers plus mandatory onboarding fees",
        "Contract & billing rigidity — strict renewal windows and difficulty downgrading seats mid-term",
        "Complex customization ceiling — advanced custom objects and reporting carry a steeper learning curve",
        "Limited ERP depth — requires external ETL/middleware for deep supply-chain or finance sync",
      ],
      contradictions: "HubSpot averages 4.4/5 across B2B review platforms (G2 4.4, Capterra 4.5, Gartner Peer Insights 4.4, TrustRadius 8.9/10) for usability and adoption, yet scores ~1.7/5 on Trustpilot due to rigid annual contracts, seat-tier jumps, and billing disputes.",
    },
    aiCapabilities: {
      assessment: "Breeze AI embeds generative Copilot assistance, data enrichment, and specialized agents (such as the Breeze Prospecting Agent) across HubSpot hubs, backed by metered HubSpot Credits.",
      strengths: [
        "Native Breeze Copilot embedded inside contact, deal, email, and reporting workflows",
        "Breeze Prospecting Agent and enrichment automate outbound research and sequence drafting",
        "Predictable in-app UX without requiring external model orchestration"
      ],
      weaknesses: [
        "Metered HubSpot Credit consumption (500/3,000/5,000 credits by tier; ~$0.01/extra credit, no rollover)",
        "Advanced autonomous agents effectively require Professional or Enterprise foundations",
        "Reasoned context is largely bounded to CRM/marketing data rather than live ERP operational telemetry"
      ],
      governance: "SOC 2 Type II, SOC 3, GDPR DPA with Standard Contractual Clauses, and HIPAA support on Enterprise plans with a signed BAA."
    },
    pricingDetails: {
      model: "Per-seat/month (Core Seats vs. Sales Seats) across Free, Starter, Professional, and Enterprise tiers, plus mandatory onboarding fees and metered HubSpot Credits for Breeze AI.",
      breakdown: [
        { component: "Free CRM", price: "$0 (up to 2 users, basic tools)" },
        { component: "Starter", price: "$15–$20/seat/month" },
        { component: "Professional", price: "$90–$100/seat/month (+ $1,500 onboarding)" },
        { component: "Enterprise", price: "$150/seat/month (+ $3,500 onboarding)" },
        { component: "Breeze AI Credit Overages", price: "~$0.01/extra credit (500–5,000 included/mo)" },
      ],
      tcoConsiderations: [
        "Mandatory one-time onboarding fees ($1,500 Professional; $3,500 Enterprise) add immediate Year-1 cost",
        "Distinction between Core Seats and Sales Seats can expand licensing spend as teams scale sequences",
        "Unused monthly HubSpot Credits do not roll over, requiring usage monitoring on AI-heavy teams",
        "Annual contract lock-in makes mid-term seat reductions difficult",
      ],
      uncertainty: "Effective enterprise seat rates vary with negotiated discounts, marketing-contact volume add-ons, and Breeze AI credit consumption.",
    },
    evidenceSources: [
      { title: "HubSpot Sales Hub Pricing", type: "Official", description: "2026 Sales Hub seat tiers, onboarding fees, and included limits.", url: "https://www.hubspot.com/pricing/sales", date: "2026" },
      { title: "HubSpot Trust Center", type: "Official", description: "SOC 2 Type II, SOC 3, GDPR DPA, AWS ISO 27001, and Enterprise HIPAA documentation.", url: "https://trust.hubspot.com/", date: "2026" },
      { title: "HubSpot Sales Hub Reviews on G2", type: "Independent", description: "4.4/5 across 14,463 verified B2B user reviews.", url: "https://www.g2.com/products/hubspot-sales-hub/reviews", date: "Retrieved Dec 2026" },
      { title: "HubSpot Sales Hub Reviews on Capterra", type: "Independent", description: "4.5/5 verified SMB and mid-market user reviews.", url: "https://www.capterra.com/p/152373/HubSpot-Sales-Hub/", date: "Retrieved Dec 2026" },
      { title: "HubSpot Reviews on Trustpilot", type: "Customer", description: "Consumer and billing/contract sentiment (~1.7/5 across 1,000+ reviews).", url: "https://www.trustpilot.com/review/hubspot.com", date: "Retrieved Dec 2026" },
    ],
    ascsScores: { "1": 5.2, "2": 9, "3": 6.5, "4": 7.8, "5": 8.5, "6": 7.4, "7": 8.4, "8": 8.8, "9": 7.6, "10": 6.8, "11": 9, "12": 9 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "observed", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.7,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "HubSpot Breeze AI & Copilot (HubSpot Credits)", "agenticTier": "Deterministic Co-Pilot" },
    workloadFit: { "idealDeployment": "High-velocity mid-market teams seeking rapid onboarding and cohesive inbound marketing-to-sales pipelines.", "keyTradeOff": "Limited native complex multi-entity ERP transactional reasoning; costs accelerate sharply at Professional and Enterprise tiers." },
  },
  {
    slug: "zoho-crm",
    name: "Zoho CRM",
    tagline: "45+ Integrated Business Apps — Zia AI Assistant",
    category: "CRM",
    founded: 1996,
    hq: "Chennai, India (US HQ: Austin, TX)",
    website: "https://zoho.com/crm",
    rating: 4.3,
    reviewCount: 6200,
    pricing: "Standard $14/user/mo → Professional $23/user/mo → Enterprise $40/user/mo → Ultimate $52/user/mo",
    freeTrial: true,
    bestFor: ["Budget-conscious SMBs wanting enterprise features without enterprise pricing", "Teams already in the Zoho ecosystem (Books, Desk, Mail, Projects)", "Organizations with a dedicated admin willing to invest in configuration", "Privacy-first organizations wanting AI processing within vendor infrastructure"],
    pros: [
      "Unmatched price-to-feature ratio — Enterprise-level capabilities at $40/user/month when competitors charge 3-5x more",
      "45+ integrated Zoho apps share a common data layer — no synchronization overhead, no middleware",
      "Four-layer automation stack: Workflow Rules, Blueprint, Cadences, and Deluge scripting — industry-leading breadth at this price",
      "Canvas Design Studio — no-code CRM interface customization unique in the market",
      "Privacy-first architecture — bootstrapped company with own LLM, no third-party data routing, SOC 2, ISO 27001, HIPAA, GDPR",
      "Genuine free plan — 3 users with basic CRM functionality, not a crippled demo",
    ],
    cons: [
      "Steep learning curve — ramp-up measured in weeks, not days; interface density overwhelms new users",
      "Dated UI — interface feels cluttered compared to HubSpot, Pipedrive, or Monday CRM",
      "Inconsistent customer support — G2 Quality of Support score 7.6/10; premium support costs 20-25% extra",
      "AI features gated to Enterprise ($40/user/mo) — Standard and Professional buyers miss predictions, agents, and journeys",
      "Performance issues with large datasets — sluggishness reported; Android app rated 3.6 stars vs iOS 4.4 stars",
      "Advanced setup requires Deluge scripting — not truly no-code for complex workflows",
    ],
    features: ["Zia AI", "Canvas Builder", "Sales Signals", "Workflow Automation", "Blueprint", "Zoho Analytics", "CommandCenter", "Zoho One (45+ apps)", "Zia Agent Studio", "Cadences"],
    integrations: ["Zoho ecosystem (45+ apps)", "Google Workspace", "Microsoft 365", "Slack", "Mailchimp", "QuickBooks", "Zapier", "Twilio", "Stripe", "DocuSign"],
    certifications: ["SOC 2 Type II", "ISO 27001", "ISO 27017", "ISO 27018", "HIPAA", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    analystEvaluation: {
      editorialNarrative: "Zoho CRM is the flagship product within Zoho's 45+ application ecosystem, serving over 250,000 businesses worldwide. The platform's core value proposition is delivering enterprise-grade CRM capabilities — AI scoring, process governance, Canvas customization, and a 55-app ecosystem — at a fraction of the cost charged by Salesforce, HubSpot, or Microsoft Dynamics. Zoho has been bootstrapped since 1996, which gives it a genuine privacy advantage: no investor pressure on data monetization, and AI processing runs on Zoho's own in-house LLM rather than routing data through OpenAI or similar third-party providers. However, the depth that makes it powerful also makes it harder to start with. Reviews CXO analysis notes the interface density can overwhelm new users, and the most repeated complaint across every review platform is inconsistent customer support. The platform's value is proportional to the work put into it — organizations that invest in proper configuration call it the best value in the market, while those expecting plug-and-play simplicity abandon it within 90 days.",
      idealEnterpriseWorkloads: [
        "Budget-conscious SMBs (5-150 users) wanting enterprise features without enterprise pricing",
        "Teams already in the Zoho ecosystem (Books, Desk, Mail, Projects) wanting native integration",
        "Organizations with a dedicated admin or hired Zoho consultant willing to invest in configuration",
        "Cost-sensitive teams switching from Salesforce who need 80% of the functionality at 20% of the cost",
      ],
      knownLimitations: [
        "Steep learning curve — ramp-up measured in weeks, not days; G2 Ease of Setup score 7.8/10",
        "Dated UI — interface feels cluttered compared to HubSpot, Pipedrive, or Monday CRM",
        "Inconsistent customer support — G2 Quality of Support score 7.6/10; response times vary from 20 minutes to weeks",
        "AI features gated to Enterprise tier — Standard and Professional buyers miss Zia predictions, agents, and journeys",
        "Performance issues with large datasets — sluggishness reported; Android app rated 3.6 stars vs iOS 4.4",
        "Advanced customization requires Deluge scripting — not truly no-code for complex workflows",
      ],
      coreStrengths: [
        "Unmatched price-to-feature ratio — Enterprise capabilities at $40/user/month vs. Salesforce $165",
        "45+ native Zoho apps share a common data layer — no synchronization overhead, no middleware",
        "Four-layer automation: Workflow Rules, Blueprint, Cadences, Deluge — industry-leading breadth at this price",
        "Canvas Design Studio — no-code CRM interface customization unique in the market",
        "Privacy-first architecture — bootstrapped company, own LLM, no third-party data routing",
      ],
    },
    customerSentiment: {
      aggregateRatings: [
        { platform: "G2", rating: "4.1/5", reviewCount: "2,945" },
        { platform: "Capterra", rating: "4.3/5", reviewCount: "7,004" },
        { platform: "Gartner Peer Insights", rating: "4.4/5", reviewCount: "1,421" },
        { platform: "TrustRadius", rating: "8.3/10", reviewCount: "1,044" },
        { platform: "SoftwareReviews", rating: "8.8/10", reviewCount: "N/A", notes: "94% positive sentiment" },
      ],
      positiveThemes: [
        "Value for money — most dominant positive theme; reviewers consistently highlight enterprise features at SMB pricing",
        "Ecosystem integration — 45+ native apps with shared data layer eliminates middleware and sync overhead",
        "Customization depth — Canvas, Blueprint, and Deluge enable highly tailored workflows",
        "Privacy and data ownership — bootstrapped company with no ads, no data selling resonates with privacy-conscious buyers",
        "Automation breadth — four-layer stack provides the most complete automation at this price point",
      ],
      negativeThemes: [
        "Learning curve — most dominant negative theme; interface complexity measured in weeks of ramp-up, not days",
        "Dated UI — interface described as cluttered and less polished than modern alternatives",
        "Inconsistent support — G2 Quality of Support 7.6/10; premium support costs 20-25% extra for reliable responses",
        "Performance with scale — sluggishness reported with large datasets; mobile experience trails desktop",
        "Inter-module friction — despite ecosystem promise, some gaps between apps that should share data automatically",
      ],
      contradictions: "Product-focused review platforms (G2, Capterra) show strong positive sentiment on value and features, while support quality consistently drags down overall satisfaction. The ecosystem promise of seamless integration contrasts with user reports of friction between Zoho apps.",
    },
    pricingDetails: {
      model: "Per-user/month, tiered by edition. Annual billing required for discounts. Zoho One bundle at $37/user/mo includes 55+ apps.",
      breakdown: [
        { component: "Free (3 users)", price: "$0" },
        { component: "Standard", price: "$14/user/month (annual) / $20/user/month (monthly)" },
        { component: "Professional", price: "$23/user/month (annual) / $35/user/month (monthly)" },
        { component: "Enterprise", price: "$40/user/month (annual) / $48/user/month (monthly)" },
        { component: "Ultimate", price: "$52/user/month (annual) / $68/user/month (monthly)" },
        { component: "Zoho One (55+ apps)", price: "$37/user/month (annual)" },
      ],
      tcoConsiderations: [
        "Total cost comparison (10 users, annual): Zoho Enterprise $4,800/yr vs. Salesforce Enterprise $19,800/yr",
        "Implementation costs: $5K-$50K depending on complexity; significantly lower than Salesforce $50K-$500K+",
        "Dedicated admin recommended — $50K-$80K/year salary, but often shared with other duties",
        "Zoho One bundle at $37/user/mo often cheaper than buying individual Zoho products separately",
        "Premium support add-on costs 20-25% extra for guaranteed response times",
      ],
      uncertainty: "Zoho occasionally adjusts pricing across regions. Zoho One bundle terms may change. Ultimate plan pricing varies by source ($52-$68/user/mo).",
    },
    evidenceSources: [
      { title: "Zoho CRM Pricing Page", type: "Official", description: "Current pricing reviewed August 2026", url: "https://www.zoho.com/crm/zohocrm-pricing.html", date: "August 2026" },
      { title: "Zoho CRM Reviews on G2", type: "Independent", description: "Public customer reviews across independent platforms", url: "https://www.g2.com/products/zoho-crm/reviews", date: "Retrieved Aug 2026" },
      { title: "Zoho CRM Reviews on Capterra", type: "Independent", description: "4.3/5 across 7,004 verified reviews", url: "https://www.capterra.com/p/147846/Zoho-CRM/reviews/", date: "Retrieved Aug 2026" },
      { title: "Zoho CRM TrustRadius Reviews", type: "Analyst", description: "8.3/10 across 1,044 verified buyer reviews", url: "https://www.trustradius.com/products/zoho-crm/reviews", date: "Retrieved Aug 2026" },
      { title: "Zoho Trust & Compliance", type: "Official", description: "SOC 2, ISO 27001/27017/27018, HIPAA, GDPR compliance documentation", url: "https://www.zoho.com/trust/", date: "Retrieved Aug 2026" },
      { title: "Reddit Community Discussions", type: "Community", description: "Community experience reports across r/sales, r/smallbusiness, r/crm", url: "https://www.reddit.com/r/smallbusiness/", date: "2025-2026" },
    ],
    ascsScores: { "1": 6.5, "2": 8.2, "3": 6.8, "4": 7, "5": 7.8, "6": 6.8, "7": 7.8, "8": 8.5, "9": 7, "10": 7.5, "11": 8, "12": 8.2 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.4,
    architectureProfile: { "erpCoupling": "Connector-Based / Middleware", "reasoningEngine": "Zia AI Engine + Zoho Workplace Models", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Cost-conscious organizations and growing teams wanting an end-to-end cloud suite without per-seat enterprise surcharges.", "keyTradeOff": "AI models exhibit lower complex multi-step reasoning capabilities compared to dedicated agentic enterprise platforms." },
  },
  {
    slug: "oracle",
    name: "Oracle Fusion Cloud Sales",
    tagline: "Sales on Oracle's Single Fusion Data Model, with AI Agent Studio and Fusion Agentic Applications",
    category: "CRM + ERP / Enterprise Operations",
    founded: 1977,
    hq: "Austin, TX",
    website: "https://www.oracle.com/cx/sales/",
    rating: 4.2,
    reviewCount: 491,
    pricing: "Fusion Sales Enterprise $150/user/mo (list; 10-user minimum) · Prebuilt AI agents included, usage metered in AI Units",
    freeTrial: false,
    bestFor: ["Enterprises standardized on Oracle Fusion ERP/SCM", "Quote-to-cash and renewal-heavy B2B sales", "Regulated or sovereignty-sensitive deployments"],
    pros: [
      "Sales, quoting, order management, billing, and renewals share one Fusion data model with Oracle ERP and SCM",
      "Prebuilt sales agents (Quote Generation, Renewal, Contact Insights, My Territory) included with Fusion Applications",
      "AI Agent Studio supports models from OpenAI, Anthropic, Google, Meta, Cohere, and xAI",
      "Widest deployment range in this index: OCI public cloud, Dedicated Region, Alloy, and EU/UK Sovereign Cloud",
      "Oracle states Fusion customer data is not used to train the underlying LLMs",
    ],
    cons: [
      "Gartner moved Oracle from Leader to Challenger in the 2026 Magic Quadrant for CRM Sales Platforms",
      "Reviewers consistently cite a complex, dated UI and a steep learning curve",
      "Heavy implementations: G2 reviewers report roughly 7 months to go live and frequent consultant dependence",
      "AI usage moved from 'no additional cost' to metered AI Units from Release 26C",
      "Agents see non-Oracle CRMs and ERPs only through integrations (Oracle Integration adapters)",
    ],
    features: ["Oracle AI Agent Studio", "Fusion Agentic Applications", "Fusion Claw agentic runtime", "Sales Command Center", "Quote Generation Agent", "Renewal Agent", "Oracle CPQ", "Sales Motions & Plays", "Territory Management"],
    integrations: ["Oracle Fusion ERP", "Oracle Fusion SCM", "Oracle CPQ", "Oracle Integration (OIC)", "Salesforce (OIC adapter)", "SAP (OIC IDoc adapter)", "Workday", "ServiceNow", "Snowflake (data replication)"],
    certifications: ["GDPR (Oracle DPA)", "EU & UK Sovereign Cloud", "HIPAA (Advanced Security add-on)", "FedRAMP High (OCI Government Cloud)", "SOC 1 & ISO 27001 reports (Dedicated Region)"],
    deployment: ["Cloud (OCI SaaS)", "Dedicated Region", "Sovereign Cloud (EU/UK)", "Alloy"],
    analystEvaluation: {
      editorialNarrative: "Oracle Fusion Cloud Sales (formerly Oracle CX Sales and Oracle Sales Cloud) is the sales force automation component of Oracle Fusion Cloud CX. Its defining architectural trait is that sales, quoting, ordering, billing, and renewals run on the same Fusion data model as Oracle ERP and SCM, so AI agents can reason over operational and customer data without a sync layer. Through 2026 Oracle shipped prebuilt sales agents, 22 Fusion Agentic Applications, the Fusion Claw execution runtime, and Claw-powered CX applications announced at Oracle AI World 2026. The trade-offs are real: Gartner repositioned Oracle as a Challenger in its 2026 CRM Sales Platforms Magic Quadrant and flagged agentic AI as complicated to configure and maintain, reviewers report a complex UI and long implementations, and AI usage is now metered in AI Units.",
      idealEnterpriseWorkloads: [
        "Enterprises already running Oracle Fusion ERP or SCM that want sales AI grounded in order, billing, and supply data",
        "Complex quote-to-cash, CPQ, and subscription renewal motions",
        "Public sector and regulated buyers that need Dedicated Region or Sovereign Cloud deployment",
      ],
      knownLimitations: [
        "Value drops for mixed estates: with Salesforce or SAP as the system of record, agents only see those systems through interfaces",
        "Steep learning curve and consultant-heavy implementations reported across review platforms",
        "Metered AI Units and differing published allocations make AI cost forecasting harder",
        "AI reasoning for some regions runs where the model provider hosts it, with no region-pinning control yet",
      ],
      coreStrengths: [
        "Native single-data-model coupling between CX Sales and Fusion ERP/SCM",
        "Broad, rapidly expanding agent catalog plus a low-code and pro-code agent builder",
        "Multi-vendor LLM choice inside AI Agent Studio",
        "Most flexible deployment and sovereignty options among evaluated suites",
      ],
    },
    customerSentiment: {
      aggregateRatings: [
        { platform: "G2", rating: "3.9/5", reviewCount: "~160", notes: "Oracle Sales Cloud listing" },
        { platform: "Capterra", rating: "4.3/5", reviewCount: "18", notes: "Oracle Cloud CX combined listing; no Sales-only listing; small sample" },
        { platform: "Gartner Peer Insights", rating: "4.3/5", reviewCount: "150", notes: "Oracle CX Sales" },
        { platform: "TrustRadius", rating: "8.4/10", reviewCount: "163", notes: "Oracle Sales" },
        { platform: "Gartner Magic Quadrant", rating: "Challenger", reviewCount: "N/A", notes: "2026 CRM Sales Platforms (Leader in the 2025 SFA edition)" },
      ],
      positiveThemes: [
        "Integration with Oracle ERP — connecting sales to order, billing, and finance data",
        "Flexible customization — configurable dashboards, reporting, and pipeline visibility",
        "Developer-friendly APIs — REST and web services for extensions",
      ],
      negativeThemes: [
        "Complex, dated UI — difficult navigation and a steep new-user learning curve",
        "High total cost — long implementations and reliance on specialist consultants",
        "Performance on large datasets — slow complex reports",
        "Thinner third-party ecosystem — fewer out-of-the-box integrations than Salesforce",
      ],
      contradictions: "Reviewers rate Oracle highly where it is part of a Fusion ERP estate, yet the same reviews criticize usability and implementation effort. Gartner's 2026 shift from Leader to Challenger reflects that tension.",
    },
    aiCapabilities: {
      assessment: "Oracle embeds AI agents directly in Fusion Applications through AI Agent Studio, prebuilt sales agents, Fusion Agentic Applications, and the Fusion Claw runtime, in which a frontier model plans and deterministic enterprise logic executes.",
      strengths: [
        "Agents reason over shared CX, ERP, and SCM records without a separate integration layer",
        "Choice of models from OpenAI, Anthropic, Google, Meta, Cohere, and xAI, plus bring-your-own-model",
        "Observability, ROI measurement, and safety controls added to AI Agent Studio at AI World 2026",
      ],
      weaknesses: [
        "Gartner (2026) cautions that agentic AI can be complicated to configure and maintain",
        "Usage-metered AI Units since Release 26C, with premium models consuming more units per action",
        "Pricing for the newest Claw-powered CX applications has not been disclosed",
      ],
      governance: "Oracle states Fusion customer data is not used to train the underlying LLMs and that role-based access controls apply to agents. Customer-connected external models follow their provider's terms.",
    },
    pricingDetails: {
      model: "Per hosted named user per month on multi-year subscriptions, with AI agents included but metered in AI Units (1 AI Unit = $0.01).",
      breakdown: [
        { component: "Fusion Sales Enterprise", price: "$150/user/month (list; 10-user minimum)" },
        { component: "Fusion Sales and Service Limited", price: "$25/user/month (list; 10-user minimum)" },
        { component: "AI Agent Studio & prebuilt agents", price: "Included; usage metered in AI Units" },
        { component: "Additional AI Units", price: "$1,000 per 100,000 units" },
      ],
      tcoConsiderations: [
        "Implementation and partner services typically exceed first-year license cost for complex deployments",
        "Premium LLMs consume more AI Units per action than basic models; non-production usage is also metered",
        "Fusion Agentic Applications are a separate subscription with pooled AI Units",
        "Standard multi-year terms limit mid-contract seat flexibility",
      ],
      uncertainty: "Published sources differ on the included monthly AI Unit allocation (20,000 vs. 30,000 per production environment). Negotiated discounts are common, and list prices should be confirmed against Oracle's current price list.",
    },
    evidenceSources: [
      { title: "Oracle Fusion Cloud Sales", type: "Official", description: "Product overview: sales, quoting, ordering, billing, and renewals on one platform.", url: "https://www.oracle.com/cx/sales/", date: "2026" },
      { title: "Oracle AI agents for marketing, sales and service", type: "Official", description: "Prebuilt sales agents at no additional cost (Feb 10, 2026).", url: "https://www.prnewswire.com/news-releases/oracle-ai-agents-help-marketing-sales-and-service-leaders-enhance-customer-experiences-302681980.html", date: "Feb 2026" },
      { title: "Claw-powered Fusion Agentic Applications for CX", type: "Official", description: "Oracle AI World 2026 CX application announcements.", url: "https://www.prnewswire.com/news-releases/oracle-introduces-claw-powered-fusion-agentic-applications-for-customer-experience-302919007.html", date: "Oct 2026" },
      { title: "Oracle AI agents: understanding the pricing model", type: "Independent", description: "AI Unit metering from Release 26C and model consumption rates.", url: "https://www.version1.com/en-us/blog/oracle-ai-agents-understanding-the-pricing-model-before-you-commit/", date: "Jun 2026" },
      { title: "Oracle Fusion Claw: autonomy arrives with a receipt", type: "Analyst", description: "Service Description terms, AI Unit allocations, and inference-residency caveats.", url: "https://greyhoundresearch.com/oracle-fusion-claw-autonomy-arrives-with-a-receipt/", date: "Oct 2026" },
      { title: "Gartner Magic Quadrant for CRM Sales Platforms 2026", type: "Analyst", description: "Oracle positioned as a Challenger; coverage by CX Today.", url: "https://www.cxtoday.com/crm/gartner-magic-quadrant-crm-sales-platforms-2026/", date: "Aug 2026" },
      { title: "Oracle Sales Cloud Reviews on G2", type: "Independent", description: "3.9/5 across ~160 verified reviews.", url: "https://www.g2.com/products/oracle-sales-cloud/reviews", date: "Retrieved Dec 2026" },
      { title: "Oracle CX Sales on Gartner Peer Insights", type: "Independent", description: "4.3/5 across 150 ratings.", url: "https://www.gartner.com/reviews/product/oracle-cx-sales", date: "Retrieved Dec 2026" },
      { title: "Oracle Sales on TrustRadius", type: "Independent", description: "8.4/10 across 163 reviews and ratings.", url: "https://www.trustradius.com/products/oracle-sales/reviews/all", date: "Retrieved Dec 2026" },
    ],
    ascsScores: { "1": 9.4, "2": 8.5, "3": 8.7, "4": 8.4, "5": 8.6, "6": 8.5, "7": 7.2, "8": 9.2, "9": 8, "10": 8.8, "11": 7.5, "12": 8 },
    ascsEvidence: { "1": "documented", "2": "documented", "3": "documented", "4": "inferred", "5": "documented", "6": "documented", "7": "documented", "8": "partially-documented", "9": "partially-documented", "10": "documented", "11": "documented", "12": "third-party-confirmed" },
    ascsComposite: 8.5,
    architectureProfile: { "erpCoupling": "Native / Deep Transactional", "reasoningEngine": "Oracle AI Agent Studio & Fusion Claw (multi-vendor LLMs)", "agenticTier": "Autonomous Multi-Step" },
    workloadFit: { "idealDeployment": "Enterprises running Oracle Fusion ERP/SCM that want sales AI grounded in order, billing, and supply data on one data model.", "keyTradeOff": "Strongest inside an all-Oracle estate; usability, implementation effort, and metered AI Units weigh on mixed-vendor buyers." },
  },
  {
    slug: "gong",
    name: "Gong",
    hidden: true,
    tagline: "Revenue Intelligence — AI-Powered Conversation & Deal Analytics",
    category: "Revenue Intelligence",
    founded: 2015,
    hq: "San Francisco, CA",
    website: "https://gong.io",
    rating: 4.7,
    reviewCount: 5200,
    pricing: "Enterprise — Custom pricing (typically $100–$200/user/mo)",
    freeTrial: false,
    bestFor: ["Revenue intelligence teams", "Sales coaching", "Enterprise deal management"],
    pros: [
      "Highly-rated conversation intelligence — records, transcribes, analyzes every sales call",
      "AI-powered deal intelligence with risk scoring and pipeline insights",
      "Revenue intelligence with AI-driven forecasting and win/loss analysis",
      "Excellent Salesforce and HubSpot integrations with real-time sync",
      "Strong analytics dashboards for sales coaching and team performance",
    ],
    cons: [
      "Premium pricing — not accessible for smaller teams or startups",
      "Revenue intelligence overlay — requires existing CRM for maximum value",
      "No ERP or operational data connectivity",
      "Implementation requires significant change management for adoption",
      "Limited standalone value without CRM integration",
    ],
    features: ["Call Recording & Transcription", "Deal Intelligence", "Revenue Forecasting", "Team Coaching", "Market Intelligence", "AI Deal Scoring", "Pipeline Analytics", "Custom Dashboards"],
    integrations: ["Salesforce", "HubSpot", "Microsoft 365", "Google Workspace", "Slack", "Zoom", "Teams", "Chorus.ai"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 5, "2": 8.8, "3": 7.8, "4": 9.3, "5": 8.4, "6": 8, "7": 7.8, "8": 9.4, "9": 8.6, "10": 7, "11": 8.8, "12": 9.2 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "observed", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 8.1,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Proprietary Gong Revenue Intelligence Speech & NLU Models", "agenticTier": "Deterministic Co-Pilot" },
    workloadFit: { "idealDeployment": "B2B revenue organizations requiring conversation intelligence, sales coaching, and deal pipeline scrutiny.", "keyTradeOff": "Focused strictly on customer communication channels; no native operational ERP or inventory reasoning." },
  },
  {
    slug: "outreach",
    name: "Outreach",
    hidden: true,
    tagline: "Sales Execution Platform — Sequences, AI, and Pipeline Management",
    category: "Sales Engagement",
    founded: 2014,
    hq: "Seattle, WA",
    website: "https://outreach.io",
    rating: 4.3,
    reviewCount: 3400,
    pricing: "Enterprise — Custom pricing",
    freeTrial: false,
    bestFor: ["SDR/BDR teams", "Sales cadence management", "Sales velocity optimization"],
    pros: [
      "Highly-rated sales engagement — multi-channel sequences and cadences",
      "AI-powered engagement recommendations and next-best-action",
      "Strong Salesforce and HubSpot integrations with real-time data sync",
      "Sales content management and engagement tracking",
      "Used by 5,000+ sales teams globally including enterprise accounts",
    ],
    cons: [
      "Sales engagement overlay — not a standalone CRM",
      "Complex setup and configuration often requires professional services",
      "Pricing not transparent — enterprise-only sales model",
      "No ERP or operational data connectivity",
      "Learning curve for advanced sequence and workflow configuration",
    ],
    features: ["Sales Sequences", "AI Recommendations", "Email Tracking", "Call Recording", "Content Management", "CRM Sync", "Meeting Scheduler", "Pipeline Analytics"],
    integrations: ["Salesforce", "HubSpot", "Microsoft 365", "Google Workspace", "Slack", "Zoom", "LinkedIn Sales Navigator", "Gong"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4.5, "2": 8.6, "3": 6.9, "4": 8.2, "5": 8.9, "6": 7.7, "7": 7.2, "8": 9, "9": 7.5, "10": 6.5, "11": 8.4, "12": 8.7 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.6,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Outreach Smart Email Assist + Kaia Assistant", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Outbound SDR and BDR organizations executing multi-touch sequences across email, phone, and social.", "keyTradeOff": "Sequence automation fatigue risks domain reputation; lacks deep back-office inventory or supply chain grounding." },
  },
  {
    slug: "salesloft",
    name: "Salesloft",
    hidden: true,
    tagline: "Sales Engagement Platform — Rhythm AI for Smarter Outreach",
    category: "Sales Engagement",
    founded: 2011,
    hq: "Atlanta, GA",
    website: "https://salesloft.com",
    rating: 4.3,
    reviewCount: 3100,
    pricing: "Enterprise — Custom pricing",
    freeTrial: false,
    bestFor: ["SDR/BDR teams", "Mid-market sales teams", "Integrated engagement + intelligence"],
    pros: [
      "Rhythm AI provides AI-powered next-best-action recommendations",
      "Strong cadence and sequence management across email, phone, social",
      "Conversation intelligence built-in — no separate tool needed",
      "Good Salesforce and HubSpot integrations with bi-directional sync",
      "Used by 4,000+ sales teams globally",
    ],
    cons: [
      "Sales engagement overlay — requires existing CRM",
      "AI capabilities less advanced than dedicated intelligence platforms like Gong",
      "No ERP or operational data connectivity",
      "Acquisition by Vista Equity has shifted focus toward profitability",
      "Pricing not publicly available — enterprise sales process",
    ],
    features: ["Cadence Management", "Rhythm AI", "Conversation Intelligence", "Deal Management", "Forecasting", "CRM Integration", "Email Templates", "A/B Testing"],
    integrations: ["Salesforce", "HubSpot", "Microsoft 365", "Google Workspace", "Slack", "Zoom", "LinkedIn Sales Navigator"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4.5, "2": 8.6, "3": 7, "4": 8.3, "5": 8.8, "6": 7.6, "7": 7.3, "8": 9, "9": 7.6, "10": 6.5, "11": 8.3, "12": 8.6 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.6,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Salesloft Rhythm AI Workday Prioritization", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Account Executive and SDR alignment where prioritized seller actions and meeting intelligence are paramount.", "keyTradeOff": "Requires external CRM data hygiene; zero native ERP ledger visibility." },
  },
  {
    slug: "clari",
    name: "Clari",
    hidden: true,
    tagline: "Revenue Platform — AI Forecasting, Pipeline Inspection, Revenue Cadence",
    category: "Revenue Intelligence",
    founded: 2016,
    hq: "Sunnyvale, CA",
    website: "https://clari.com",
    rating: 4.5,
    reviewCount: 1800,
    pricing: "Enterprise — Custom pricing",
    freeTrial: false,
    bestFor: ["CROs and revenue leaders", "Forecast accuracy", "Pipeline management"],
    pros: [
      "AI-powered revenue forecasting with high accuracy and confidence scoring",
      "Pipeline inspection and deal scoring with activity analytics",
      "Revenue cadence — tracks engagement and activity across opportunities",
      "Strong Salesforce and HubSpot integrations",
      "Used by enterprise sales teams at major tech companies",
    ],
    cons: [
      "Revenue intelligence overlay — not a standalone CRM or engagement tool",
      "No ERP connectivity",
      "Smaller market presence and brand recognition than Gong",
      "Premium pricing not accessible for smaller teams",
      "Implementation requires significant data hygiene and CRM setup",
    ],
    features: ["AI Revenue Forecasting", "Pipeline Inspection", "Deal Scoring", "Revenue Cadence", "Forecast Rollups", "CRM Data Sync", "Custom Revenue Models", "Executive Dashboards"],
    integrations: ["Salesforce", "HubSpot", "Microsoft 365", "Google Workspace", "Slack", "Zoom"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 5.5, "2": 8.8, "3": 7.8, "4": 8.8, "5": 8, "6": 7.4, "7": 7.4, "8": 9.2, "9": 8.2, "10": 6.8, "11": 8.5, "12": 8.8 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "observed", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "observed", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.9,
    architectureProfile: { "erpCoupling": "Connector-Based / Middleware", "reasoningEngine": "Clari RevGPT + Revenue Cadence Engine", "agenticTier": "Analytics-Only" },
    workloadFit: { "idealDeployment": "Enterprise CFOs and CROs requiring revenue forecasting rigor and slipped deal detection.", "keyTradeOff": "Heavy focus on inspection rather than autonomous workflow execution or operational remediation." },
  },
  {
    slug: "zoominfo",
    name: "ZoomInfo",
    hidden: true,
    tagline: "B2B Data & Intelligence — Contact, Company, and Intent Data",
    category: "Sales Intelligence",
    founded: 2000,
    hq: "Vancouver, WA",
    website: "https://zoominfo.com",
    rating: 4.4,
    reviewCount: 8500,
    pricing: "Professional $15K/yr → Advanced $25K/yr → Elite $40K+/yr",
    freeTrial: false,
    bestFor: ["B2B prospecting", "Sales intelligence", "Account-based selling"],
    pros: [
      "Extensive B2B contact and company database — 100M+ contacts",
      "AI-powered intent data identifies accounts actively researching solutions",
      "Strong CRM integrations with real-time data enrichment",
      "Sales and marketing workflows for automated prospecting",
      "Chrome extension for real-time prospecting on LinkedIn and company websites",
    ],
    cons: [
      "Data accuracy can vary — some contacts outdated or incorrect",
      "Expensive — not accessible for smaller teams or startups",
      "Annual contracts with limited flexibility",
      "Data enrichment can create noise if not properly filtered",
      "Privacy concerns — some contacts may not have opted in",
    ],
    features: ["B2B Contact Database", "Company Intelligence", "Intent Data", "Data Enrichment", "Sales Workflows", "Chrome Extension", "Webforms", "Chat"],
    integrations: ["Salesforce", "HubSpot", "Microsoft Dynamics", "Marketo", "Pardot", "Slack", "Zapier", "LinkedIn Sales Navigator"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4.2, "2": 8.4, "3": 6.8, "4": 8, "5": 8.2, "6": 7, "7": 8, "8": 9.4, "9": 7.2, "10": 6.8, "11": 9.1, "12": 9.6 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "documented", "5": "observed", "6": "documented", "7": "observed", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.6,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "ZoomInfo Copilot + Proprietary B2B Intent Graph", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Large B2B sales development teams requiring validated executive contacts, org charts, and intent signals.", "keyTradeOff": "Premium multi-year pricing tiers; contacts degrade without continuous automated CRM enrichment." },
  },
  {
    slug: "6sense",
    name: "6sense",
    hidden: true,
    tagline: "Revenue AI — Account Identification, Intent Data, ABM Orchestration",
    category: "ABM + Revenue AI",
    founded: 2013,
    hq: "San Francisco, CA",
    website: "https://6sense.com",
    rating: 4.4,
    reviewCount: 1200,
    pricing: "Enterprise — Custom pricing",
    freeTrial: false,
    bestFor: ["ABM strategy teams", "Enterprise demand generation", "Intent-based selling"],
    pros: [
      "Highly-rated intent data and anonymous account identification",
      "AI-powered buying stage prediction across entire funnel",
      "Strong ABM campaign orchestration across advertising and sales",
      "Excellent data enrichment with firmographic and technographic insights",
      "Revenue AI platform connects marketing and sales with shared intelligence",
    ],
    cons: [
      "Primarily a marketing/ABM platform — limited direct sales execution",
      "Complex setup requiring significant data and integration work",
      "Premium pricing not accessible for mid-market or smaller teams",
      "No ERP connectivity",
      "Results take 3-6 months to materialize — long time-to-value",
    ],
    features: ["Intent Data", "Account Identification", "Buying Stage Prediction", "ABM Orchestration", "Data Enrichment", "Revenue Intelligence", "Advertising", "Website Personalization"],
    integrations: ["Salesforce", "HubSpot", "Marketo", "Pardot", "Microsoft 365", "LinkedIn", "Google Ads", "6sense Advertising"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4.2, "2": 8.2, "3": 7.2, "4": 8.5, "5": 7.8, "6": 7, "7": 7.2, "8": 9.1, "9": 7.8, "10": 6.5, "11": 8.4, "12": 8.7 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.5,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "6signal Dark Funnel Predictive Graph", "agenticTier": "Analytics-Only" },
    workloadFit: { "idealDeployment": "Account-Based Marketing (ABM) teams targeting in-market buying groups before form fills.", "keyTradeOff": "Complex implementation requiring dedicated marketing ops; no direct seller action execution in ERP systems." },
  },
  {
    slug: "demandbase",
    name: "Demandbase",
    hidden: true,
    tagline: "Account-Based GTM Platform — AI-Powered ABM & Advertising",
    category: "ABM + Revenue AI",
    founded: 2009,
    hq: "San Francisco, CA",
    website: "https://demandbase.com",
    rating: 4.3,
    reviewCount: 900,
    pricing: "Enterprise — Custom pricing",
    freeTrial: false,
    bestFor: ["Enterprise ABM", "B2B marketing teams", "Account-based advertising"],
    pros: [
      "Highly-rated ABM data and intent signals for target account identification",
      "AI-powered account scoring and prioritization",
      "Strong advertising and orchestration across channels",
      "Good Salesforce and Marketo integrations",
      "Comprehensive account-based analytics and reporting",
    ],
    cons: [
      "Primarily a marketing ABM platform — limited sales execution",
      "Complex setup and pricing structure",
      "No ERP connectivity",
      "Smaller market presence than 6sense in recent years",
      "Long implementation timelines for full platform deployment",
    ],
    features: ["Account Identification", "Intent Data", "ABM Advertising", "Website Personalization", "Revenue Orchestration", "CRM Integration", "Analytics", "Data Enrichment"],
    integrations: ["Salesforce", "HubSpot", "Marketo", "Pardot", "LinkedIn", "Google Ads", "Microsoft Advertising"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4.2, "2": 8.1, "3": 7, "4": 8.3, "5": 7.7, "6": 6.9, "7": 7.1, "8": 9, "9": 7.6, "10": 6.5, "11": 8.3, "12": 8.5 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.4,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Demandbase One Predictive AI Engine", "agenticTier": "Analytics-Only" },
    workloadFit: { "idealDeployment": "B2B enterprise marketing teams coordinating advertising, account intelligence, and sales alerts.", "keyTradeOff": "Data silos can occur if CRM hygiene is poor; lacks transactional order reasoning." },
  },
  {
    slug: "seismic",
    name: "Seismic",
    hidden: true,
    tagline: "Sales Enablement & Content Management — Seismic AI",
    category: "Sales Enablement",
    founded: 2010,
    hq: "San Diego, CA",
    website: "https://seismic.com",
    rating: 4.6,
    reviewCount: 1600,
    pricing: "Enterprise — Custom pricing",
    freeTrial: false,
    bestFor: ["Enterprise sales enablement", "Content-driven sales", "Large content operations"],
    pros: [
      "Seismic AI — generative AI for content creation and personalization",
      "Highly-rated sales content management and governance",
      "Strong analytics on content usage and buyer engagement",
      "Good CRM and marketing automation integrations",
      "Used by 700+ enterprise companies globally",
    ],
    cons: [
      "Primarily a content enablement platform — not a CRM or sales execution tool",
      "Premium pricing not accessible for smaller teams",
      "No ERP connectivity",
      "Limited direct sales execution capabilities",
      "Implementation requires significant content audit and migration",
    ],
    features: ["Seismic AI", "Content Management", "Content Personalization", "Sales Analytics", "Learning & Training", "CRM Integration", "Live Engagement Tracking", "Territory Management"],
    integrations: ["Salesforce", "HubSpot", "Microsoft 365", "Google Workspace", "Marketo", "Pardot", "Slack", "DocuSign"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4.5, "2": 8, "3": 6.8, "4": 8, "5": 7.9, "6": 7, "7": 7, "8": 9.4, "9": 7.5, "10": 6.5, "11": 8.5, "12": 8.9 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.4,
    architectureProfile: { "erpCoupling": "Connector-Based / Middleware", "reasoningEngine": "Seismic Aura Content Recommendation Engine", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Regulated enterprises (finance, healthcare, insurance) requiring strict collateral compliance and buyer engagement tracking.", "keyTradeOff": "Heavy content governance overhead; content-centric rather than operational transactional-centric." },
  },
  {
    slug: "highspot",
    name: "Highspot",
    hidden: true,
    tagline: "AI-Powered Sales Enablement — Content Recommendations & Buyer Engagement",
    category: "Sales Enablement",
    founded: 2012,
    hq: "Seattle, WA",
    website: "https://highspot.com",
    rating: 4.5,
    reviewCount: 1100,
    pricing: "Enterprise — Custom pricing",
    freeTrial: false,
    bestFor: ["Content-driven sales teams", "Enterprise enablement", "Sales content analytics"],
    pros: [
      "AI-powered content recommendations help reps find the right content fast",
      "Strong content management, governance, and analytics",
      "Buyer engagement tracking shows how prospects interact with content",
      "Used by enterprise companies including Microsoft and Uber",
      "Good CRM integrations with Salesforce and HubSpot",
    ],
    cons: [
      "Primarily content enablement — not a full sales platform",
      "Premium pricing not accessible for mid-market teams",
      "No ERP connectivity",
      "Smaller market presence than Seismic in enterprise segment",
      "Limited sales execution or engagement capabilities",
    ],
    features: ["AI Content Recommendations", "Content Management", "Sales Playbooks", "Buyer Engagement Tracking", "CRM Integration", "Training & Coaching", "Custom Sales Portal", "Content Scoring"],
    integrations: ["Salesforce", "HubSpot", "Microsoft 365", "Google Workspace", "Slack", "Marketo", "Pardot"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4.2, "2": 8, "3": 6.6, "4": 7.9, "5": 7.8, "6": 6.8, "7": 7.1, "8": 9.1, "9": 7.6, "10": 6.5, "11": 8.4, "12": 8.7 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.3,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Highspot Copilot Generative Enablement Assistant", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Modern tech sales enablement teams training reps on dynamic pitch decks and digital sales rooms.", "keyTradeOff": "Focuses on sales collateral delivery rather than end-to-end deal execution." },
  },
  {
    slug: "freshsales",
    name: "Freshsales (Freshworks)",
    hidden: true,
    tagline: "AI-Powered CRM — Freddy AI for Sales, Marketing & Support",
    category: "CRM",
    founded: 2010,
    hq: "San Mateo, CA",
    website: "https://freshworks.com/crm",
    rating: 4.5,
    reviewCount: 3200,
    pricing: "Free → Growth $15/user/mo → Pro $49/user/mo → Enterprise $79/user/mo",
    freeTrial: true,
    bestFor: ["SMB sales teams", "Support-first organizations", "Quick deployment needs"],
    pros: [
      "Freddy AI provides AI-powered lead scoring and insights",
      "Excellent ease of use — quick setup and fast team adoption",
      "Integrated suite: CRM, support (Freshdesk), IT (Freshservice)",
      "Strong value proposition with transparent, affordable pricing",
      "Free tier available for small teams getting started",
    ],
    cons: [
      "Limited ERP connectivity — no native SAP or Oracle integrations",
      "Less suitable for large enterprise deployments with complex workflows",
      "AI capabilities less advanced than Salesforce Einstein or Gong",
      "Limited customization for highly complex sales processes",
      "Reporting and analytics less sophisticated than enterprise platforms",
    ],
    features: ["Freddy AI", "Sales Hub", "Marketing Hub", "Freshdesk Integration", "Deal Management", "Email Tracking", "Workflow Automation", "Custom Reports"],
    integrations: ["500+ via Marketplace", "Slack", "Microsoft 365", "Google Workspace", "Shopify", "Zapier", "QuickBooks", "Mailchimp"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4.8, "2": 8, "3": 6, "4": 7.2, "5": 7.6, "6": 6.5, "7": 7.8, "8": 8.5, "9": 7.1, "10": 6.5, "11": 7.9, "12": 8 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.1,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Freddy AI Assistant", "agenticTier": "Deterministic Co-Pilot" },
    workloadFit: { "idealDeployment": "Fast-growing businesses wanting built-in phone, email, and simple AI deal scoring at an accessible price.", "keyTradeOff": "Lacks enterprise multi-subsidiary financial grounding or complex multi-agent execution." },
  },
  {
    slug: "apollo-io",
    name: "Apollo.io",
    hidden: true,
    tagline: "Sales Intelligence & Engagement — B2B Data, Sequences, AI Scoring",
    category: "Sales Intelligence + Engagement",
    founded: 2015,
    hq: "San Francisco, CA",
    website: "https://apollo.io",
    rating: 4.6,
    reviewCount: 4800,
    pricing: "Free (limited) → Basic $49/user/mo → Professional $79/user/mo → Organization $119/user/mo",
    freeTrial: true,
    bestFor: ["SMB and mid-market prospecting", "Outbound sales teams", "Budget-conscious sales orgs"],
    pros: [
      "Massive B2B database with 270M+ contacts and 73M+ companies",
      "Integrated sales engagement — sequences, email, phone in one platform",
      "AI-powered lead and account scoring",
      "Generous free tier for small teams",
      "Excellent value compared to ZoomInfo for similar data coverage",
    ],
    cons: [
      "Data accuracy can vary — some contacts outdated",
      "Free tier is limited — requires paid plan for full functionality",
      "Less enterprise-grade than ZoomInfo for large organizations",
      "No ERP or operational data connectivity",
      "Phone dialer and advanced features require higher tiers",
    ],
    features: ["B2B Database", "Sales Sequences", "Email & Phone Outreach", "AI Lead Scoring", "Chrome Extension", "Intent Data", "CRM Integration", "Reporting"],
    integrations: ["Salesforce", "HubSpot", "Microsoft Dynamics", "Pipedrive", "Zapier", "Slack", "LinkedIn"],
    certifications: ["SOC 2 Type II", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4, "2": 8.2, "3": 6.5, "4": 7.8, "5": 8.4, "6": 7.2, "7": 8, "8": 8.4, "9": 7, "10": 6.5, "11": 8.1, "12": 8.8 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "observed", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.3,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Apollo AI Email Assistant + B2B Lead Engine", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Cost-sensitive startups and SMB outbound teams requiring combined contact database, dialer, and sequence tooling.", "keyTradeOff": "Data accuracy varies in enterprise niches; email deliverability requires vigilant administrative curation." },
  },
  {
    slug: "pipedrive",
    name: "Pipedrive",
    hidden: true,
    tagline: "CRM Built by Salespeople — AI Sales Assistant & Pipeline Management",
    category: "CRM",
    founded: 2010,
    hq: "New York, NY (originally Tallinn, Estonia)",
    website: "https://pipedrive.com",
    rating: 4.5,
    reviewCount: 3600,
    pricing: "Essential $14/user/mo → Advanced $29/user/mo → Professional $49/user/mo → Enterprise $99/user/mo",
    freeTrial: true,
    bestFor: ["Small sales teams", "Visual pipeline management", "Simplicity-focused orgs"],
    pros: [
      "Intuitive visual pipeline — designed by salespeople for salespeople",
      "AI Sales Assistant provides deal predictions and activity recommendations",
      "Transparent pricing with no hidden fees",
      "Strong email integration and activity tracking",
      "Quick setup — teams can be productive in hours, not weeks",
    ],
    cons: [
      "Limited for complex enterprise sales processes",
      "No native ERP connectivity",
      "Reporting and analytics less sophisticated than Salesforce",
      "Limited customization for highly specific workflows",
      "Marketplace smaller than Salesforce or HubSpot",
    ],
    features: ["AI Sales Assistant", "Visual Pipeline", "Email Integration", "Activity Tracking", "Deal Forecasting", "Workflow Automation", "Custom Fields", "Reporting"],
    integrations: ["350+ via Marketplace", "Google Workspace", "Microsoft 365", "Slack", "Zapier", "Trello", "Asana", "Mailchimp"],
    certifications: ["SOC 2 Type II", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4.5, "2": 8.3, "3": 5.8, "4": 7, "5": 7.6, "6": 6.2, "7": 8, "8": 8.3, "9": 7.2, "10": 6.5, "11": 8.2, "12": 8.3 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "observed", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Pipedrive AI Sales Assistant", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Sales-rep focused pipeline tracking for teams that prioritize simplicity and visual kanban stages.", "keyTradeOff": "Not designed for complex enterprise sales cycles with nested buying committees or back-office integrations." },
  },
  {
    slug: "creatio",
    name: "Creatio",
    hidden: true,
    tagline: "No-Code Platform for Workflow Automation & CRM",
    category: "CRM + Workflow",
    founded: 2014,
    hq: "Boston, MA",
    website: "https://creatio.com",
    rating: 4.6,
    reviewCount: 800,
    pricing: "Growth $25/user/mo → Enterprise $45/user/mo → Unlimited $65/user/mo",
    freeTrial: true,
    bestFor: ["Process-heavy organizations", "No-code development", "Mid-market enterprises"],
    pros: [
      "Recognized no-code platform for CRM + workflow automation",
      "Freedom UI — highly customizable with no-code builder",
      "Strong BPM capabilities for complex business process automation",
      "Recognized leader in CRM and low-code platforms by independent analysts",
      "Pre-built industry templates accelerate implementation",
    ],
    cons: [
      "Limited ERP connectivity compared to SAP or Oracle",
      "Smaller marketplace than Salesforce or HubSpot",
      "Requires training for advanced no-code development",
      "Less brand recognition in the US market",
      "AI capabilities emerging but less mature than larger competitors",
    ],
    features: ["Freedom UI", "No-Code Builder", "CRM Suite", "BPMN 2.0 Process Engine", "AI Recommendations", "Pre-Built Templates", "Marketplace (700+)", "Analytics"],
    integrations: ["700+ via Marketplace", "Microsoft 365", "Google Workspace", "Slack", "Salesforce", "SAP", "DocuSign"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR"],
    deployment: ["Cloud (SaaS)", "Hybrid", "On-Prem"],
    ascsScores: { "1": 7.2, "2": 8.4, "3": 7.5, "4": 7.6, "5": 8.8, "6": 7.5, "7": 8.4, "8": 8.8, "9": 7.8, "10": 8, "11": 7.8, "12": 7.6 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "observed", "4": "observed", "5": "observed", "6": "documented", "7": "observed", "8": "observed", "9": "documented", "10": "observed", "11": "observed", "12": "documented" },
    ascsComposite: 7.9,
    architectureProfile: { "erpCoupling": "Connector-Based / Middleware", "reasoningEngine": "Creatio AI + No-Code Composability Engine", "agenticTier": "Autonomous Multi-Step" },
    workloadFit: { "idealDeployment": "Enterprises seeking a no-code composable CRM architecture that can adapt to bespoke operational workflows.", "keyTradeOff": "Smaller global certified developer ecosystem compared to Salesforce or Microsoft." },
  },
  {
    slug: "intercom",
    name: "Intercom",
    hidden: true,
    tagline: "AI-First Customer Platform — Fin AI Agent for Support & Sales",
    category: "Customer Messaging",
    founded: 2011,
    hq: "San Francisco, CA",
    website: "https://intercom.com",
    rating: 4.5,
    reviewCount: 3400,
    pricing: "Essential $39/seat/mo → Advanced $99/seat/mo → Expert $139/seat/mo",
    freeTrial: true,
    bestFor: ["SaaS companies", "Product-led growth", "Customer support + sales alignment"],
    pros: [
      "Fin AI Agent resolves up to 50% of support conversations automatically",
      "Unified platform for support, marketing, and sales conversations",
      "Modern messenger experience customers actually enjoy using",
      "Strong product tours and onboarding capabilities",
      "Excellent developer tools and API for custom integrations",
    ],
    cons: [
      "Not a traditional CRM — limited pipeline and deal management",
      "Can get expensive at scale with per-seat + per-resolution pricing",
      "No ERP connectivity",
      "Primarily designed for SaaS and digital businesses",
      "Advanced features require higher-tier plans",
    ],
    features: ["Fin AI Agent", "Messenger", "Product Tours", "Workflows", "Outbound Messaging", "Help Center", "Phone", "AI Copilot"],
    integrations: ["Slack", "Salesforce", "HubSpot", "Stripe", "Segment", "Zapier", "Jira", "GitHub", "Twilio"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4, "2": 7.8, "3": 6.2, "4": 8.8, "5": 8.4, "6": 8.2, "7": 7.8, "8": 8.9, "9": 8, "10": 6.5, "11": 8.5, "12": 8.9 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "observed", "7": "documented", "8": "observed", "9": "observed", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.6,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Fin AI Agent (GPT-4o Enterprise RAG)", "agenticTier": "Autonomous Multi-Step" },
    workloadFit: { "idealDeployment": "Product-led growth SaaS companies converting inbound web visitors and automating customer support resolution.", "keyTradeOff": "Per-resolution pricing can become costly; not tailored for multi-stakeholder enterprise outbound cycles." },
  },
  {
    slug: "drift",
    name: "Drift (now Salesloft)",
    hidden: true,
    tagline: "Conversational AI — AI Chat for Website Lead Qualification",
    category: "Conversational AI",
    founded: 2014,
    hq: "Boston, MA",
    website: "https://drift.com",
    rating: 4.4,
    reviewCount: 1200,
    pricing: "Premium → Enterprise — Custom pricing",
    freeTrial: false,
    bestFor: ["Website conversion optimization", "Real-time lead qualification", "Conversational marketing"],
    pros: [
      "AI chatbot engages website visitors in real-time for instant lead qualification",
      "Conversational marketing and sales — meets buyers where they are",
      "Meeting scheduling directly from chat conversations",
      "Good integration with Salesforce and HubSpot CRMs",
      "Account-based engagement for target accounts visiting your site",
    ],
    cons: [
      "Primarily a chatbot/conversational platform — not a full CRM",
      "Now part of Salesloft — strategic direction still evolving",
      "No ERP connectivity",
      "Can feel intrusive if not properly configured",
      "Premium pricing for full AI capabilities",
    ],
    features: ["AI Chatbot", "Conversational Marketing", "Meeting Scheduling", "Lead Qualification", "Playbooks", "Analytics", "CRM Integration", "Account-Based Engagement"],
    integrations: ["Salesforce", "HubSpot", "Marketo", "Pardot", "Microsoft 365", "Slack", "Segment"],
    certifications: ["SOC 2 Type II", "GDPR", "CCPA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4, "2": 7.5, "3": 6, "4": 8, "5": 7.8, "6": 7.4, "7": 7.4, "8": 8.8, "9": 7.5, "10": 6.5, "11": 8.2, "12": 8.4 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.2,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Drift Conversational AI Engine", "agenticTier": "Deterministic Co-Pilot" },
    workloadFit: { "idealDeployment": "B2B website traffic qualification and meeting booking for inbound marketing teams.", "keyTradeOff": "Functionality overlaps with Salesloft ecosystem post-acquisition; conversational bot fatigue among buyers." },
  },
  {
    slug: "showpad",
    name: "Showpad",
    hidden: true,
    tagline: "Revenue Enablement — Content, Training & Coaching in One Platform",
    category: "Sales Enablement",
    founded: 2011,
    hq: "Chicago, IL (HQ: Ghent, Belgium)",
    website: "https://showpad.com",
    rating: 4.6,
    reviewCount: 600,
    pricing: "Enterprise — Custom pricing",
    freeTrial: false,
    bestFor: ["Revenue enablement teams", "Sales content + training", "Mid-market to enterprise"],
    pros: [
      "Unified revenue enablement — content, training, coaching in one platform",
      "AI-powered content recommendations for sellers",
      "Strong content analytics showing buyer engagement",
      "Good CRM and marketing integrations",
      "Excellent onboarding and customer success resources",
    ],
    cons: [
      "Primarily enablement — not a CRM or sales execution tool",
      "Smaller market presence than Seismic or Highspot",
      "No ERP connectivity",
      "Premium pricing",
      "Limited standalone value without CRM integration",
    ],
    features: ["AI Content Recommendations", "Content Management", "Sales Coaching", "Learning Management", "CRM Integration", "Buyer Engagement Analytics", "Content Scoring", "Custom Portals"],
    integrations: ["Salesforce", "HubSpot", "Microsoft 365", "Google Workspace", "Marketo", "Pardot", "Slack"],
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4, "2": 7.5, "3": 6.2, "4": 7.6, "5": 7.6, "6": 6.8, "7": 7.2, "8": 8.9, "9": 7.4, "10": 6.5, "11": 8, "12": 8.1 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.1,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Showpad AI Content & Coaching Engine", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Hybrid sales reps presenting digital collateral on tablets and tracking prospect buyer engagement.", "keyTradeOff": "High maintenance cost for asset tagging; does not manage core CRM opportunity workflows." },
  },
  {
    slug: "terminus",
    name: "Terminus",
    hidden: true,
    tagline: "ABM Platform — Multi-Channel Account-Based Marketing",
    category: "ABM + Revenue AI",
    founded: 2014,
    hq: "Atlanta, GA",
    website: "https://terminus.com",
    rating: 4.3,
    reviewCount: 500,
    pricing: "Enterprise — Custom pricing",
    freeTrial: false,
    bestFor: ["ABM campaigns", "B2B marketing teams", "Multi-channel account-based advertising"],
    pros: [
      "Multi-channel ABM advertising across display, social, and Connected TV",
      "Strong account identification and targeting capabilities",
      "Good Salesforce and Marketo integrations",
      "Chat and website personalization for target accounts",
      "ABM analytics and reporting",
    ],
    cons: [
      "Primarily a marketing ABM platform",
      "Smaller market presence than 6sense or Demandbase",
      "No ERP connectivity",
      "Limited sales execution capabilities",
      "Implementation can take 2-3 months",
    ],
    features: ["ABM Advertising", "Account Identification", "Website Personalization", "Chat", "ABM Analytics", "CRM Integration", "Connected TV Ads", "Email Signature Marketing"],
    integrations: ["Salesforce", "HubSpot", "Marketo", "Pardot", "LinkedIn", "Google Ads"],
    certifications: ["SOC 2 Type II", "GDPR"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4, "2": 7.4, "3": 6.5, "4": 7.5, "5": 7.2, "6": 6.5, "7": 7, "8": 8.7, "9": 7.2, "10": 6.5, "11": 7.8, "12": 8 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "documented", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 6.9,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Terminus Account Hub Predictive Models", "agenticTier": "Analytics-Only" },
    workloadFit: { "idealDeployment": "Multi-channel ABM advertising and account attribution for mid-size enterprise marketing departments.", "keyTradeOff": "Requires substantial ad budget commitments; provides little direct workflow automation for sales account executives." },
  },
  {
    slug: "copper",
    name: "Copper CRM",
    hidden: true,
    tagline: "Google Workspace CRM — Built for Google Ecosystem Users",
    category: "CRM",
    founded: 2013,
    hq: "San Francisco, CA",
    website: "https://coppercrm.com",
    rating: 4.4,
    reviewCount: 1400,
    pricing: "Basic $25/user/mo → Professional $59/user/mo → Business $99/user/mo",
    freeTrial: true,
    bestFor: ["Google Workspace teams", "Small businesses", "Relationship-focused sales"],
    pros: [
      "Native Google Workspace integration — lives inside Gmail and Google apps",
      "Clean, intuitive interface designed for relationship-based selling",
      "Automatic data capture from emails and calendar",
      "No data entry — Copper captures interactions automatically",
      "Good value for small to mid-sized teams",
    ],
    cons: [
      "Limited for complex enterprise sales processes",
      "No native ERP connectivity",
      "Reporting and analytics less sophisticated",
      "Limited customization compared to Salesforce",
      "Smaller marketplace and integration ecosystem",
    ],
    features: ["Google Workspace Integration", "Pipeline Management", "Automatic Data Capture", "Email Tracking", "Workflow Automation", "Reporting", "Mobile App", "Website Intel"],
    integrations: ["Google Workspace", "Gmail", "Google Calendar", "Drive", "Slack", "Mailchimp", "Zapier", "QuickBooks"],
    certifications: ["SOC 2 Type II", "GDPR"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4, "2": 7.8, "3": 5.5, "4": 6.8, "5": 7.4, "6": 6, "7": 7.8, "8": 8.4, "9": 7, "10": 6.5, "11": 7.8, "12": 7.8 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "documented", "5": "observed", "6": "documented", "7": "observed", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 6.8,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Copper Smart Suggestions", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Agencies and professional services teams entirely dedicated to Google Workspace / Gmail ecosystem.", "keyTradeOff": "Strict dependency on Google Workspace; not viable for enterprise Outlook or ERP-first architectures." },
  },
  {
    slug: "close",
    name: "Close",
    hidden: true,
    tagline: "CRM Built for Startups & SMBs — Built-in Calling, Email & SMS",
    category: "CRM",
    founded: 2013,
    hq: "San Francisco, CA",
    website: "https://close.com",
    rating: 4.7,
    reviewCount: 1100,
    pricing: "Starter $49/user/mo → Professional $99/user/mo → Enterprise $149/user/mo",
    freeTrial: true,
    bestFor: ["Startups and SMBs", "Outbound-heavy teams", "Inside sales teams"],
    pros: [
      "Built-in calling, email, and SMS — no separate tools needed",
      "Designed specifically for startups and small sales teams",
      "Powerful sales automation and workflow engine",
      "Excellent email deliverability tools",
      "Transparent pricing with no per-contact fees",
    ],
    cons: [
      "Not designed for enterprise or complex sales processes",
      "No native ERP connectivity",
      "Limited marketing automation features",
      "Smaller integration ecosystem",
      "Reporting less advanced than enterprise platforms",
    ],
    features: ["Built-in Calling", "Email & SMS", "Sales Automation", "Pipeline Management", "Email Sequences", "Reporting", "Custom Fields", "API Access"],
    integrations: ["Zapier", "Gmail", "Outlook", "Slack", "HubSpot", "Google Calendar", "Calendly", "Segment"],
    certifications: ["SOC 2 Type II", "GDPR"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4, "2": 8, "3": 5.6, "4": 7.2, "5": 8, "6": 6.4, "7": 8.2, "8": 8.2, "9": 7.2, "10": 6.5, "11": 7.6, "12": 7.7 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "observed", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 6.9,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Close Call Assistant AI", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Early-stage software companies and inside sales teams needing built-in calling, SMS, and rapid pipeline execution.", "keyTradeOff": "Does not scale to multi-tiered enterprise organizations with complex territorial structures or ERP requirements." },
  },
  {
    slug: "nutshell",
    name: "Nutshell",
    hidden: true,
    tagline: "All-in-One CRM & Marketing — Built for Growing B2B Teams",
    category: "CRM",
    founded: 2010,
    hq: "Ann Arbor, MI",
    website: "https://nutshell.com",
    rating: 4.6,
    reviewCount: 800,
    pricing: "Foundation $16/user/mo → Growth $32/user/mo → Pro $49/user/mo → Business $79/user/mo",
    freeTrial: true,
    bestFor: ["Growing B2B teams", "Marketing + sales alignment", "Small businesses"],
    pros: [
      "Integrated CRM + marketing automation in one platform",
      "AI-powered sales predictions and lead scoring",
      "Built-in email marketing and landing pages",
      "Excellent value with transparent, affordable pricing",
      "Strong customer support and onboarding",
    ],
    cons: [
      "Limited for enterprise or complex sales processes",
      "No native ERP connectivity",
      "Smaller marketplace than Salesforce or HubSpot",
      "Reporting less sophisticated than enterprise platforms",
      "Limited customization for highly specific workflows",
    ],
    features: ["AI Sales Predictions", "Pipeline Management", "Email Marketing", "Landing Pages", "Lead Scoring", "Workflow Automation", "Reporting", "Mobile App"],
    integrations: ["Google Workspace", "Microsoft 365", "Slack", "Zapier", "QuickBooks", "Mailchimp", "Twilio", "DocuSign"],
    certifications: ["SOC 2 Type II", "GDPR"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4, "2": 7.5, "3": 5.4, "4": 6.8, "5": 7.2, "6": 6, "7": 7.5, "8": 8.2, "9": 7, "10": 6.5, "11": 7.4, "12": 7.5 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "documented", "5": "observed", "6": "documented", "7": "observed", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 6.6,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "Nutshell AI Timeline Summaries", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Small businesses seeking straightforward contact management and automated marketing drip campaigns.", "keyTradeOff": "Limited enterprise security controls and zero operational ERP integration." },
  },
  {
    slug: "panda-doc",
    name: "PandaDoc",
    hidden: true,
    tagline: "Document Automation — Proposals, Contracts, eSign with AI",
    category: "Document Automation",
    founded: 2013,
    hq: "San Francisco, CA",
    website: "https://pandadoc.com",
    rating: 4.7,
    reviewCount: 2800,
    pricing: "Starter $35/mo → Business $65/user/mo → Enterprise Custom",
    freeTrial: true,
    bestFor: ["Sales teams needing document automation", "Contract-heavy businesses", "Proposal-driven sales"],
    pros: [
      "AI-powered document creation and generation from templates",
      "Built-in eSignatures — no separate DocuSign needed",
      "CRM integration shows document status directly in pipeline",
      "Excellent template library for proposals, quotes, and contracts",
      "Analytics track when prospects open and view documents",
    ],
    cons: [
      "Primarily a document tool — not a CRM or sales platform",
      "No ERP connectivity",
      "Higher-tier pricing for full AI and automation features",
      "Limited standalone value without CRM integration",
      "Learning curve for complex document workflows",
    ],
    features: ["AI Document Generation", "eSignatures", "CRM Integration", "Template Library", "Document Analytics", "Payment Collection", "Workflow Automation", "Content Library"],
    integrations: ["Salesforce", "HubSpot", "Microsoft Dynamics", "Pipedrive", "Zapier", "Slack", "Stripe", "QuickBooks"],
    certifications: ["SOC 2 Type II", "GDPR", "CCPA", "HIPAA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 4.2, "2": 7.6, "3": 5.8, "4": 7.2, "5": 8.2, "6": 6.5, "7": 7.5, "8": 8.9, "9": 7.4, "10": 6.5, "11": 8.2, "12": 8.4 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 7.1,
    architectureProfile: { "erpCoupling": "Third-Party ETL / API", "reasoningEngine": "PandaDoc CPQ + Document AI", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Sales operations managing contract lifecycles, e-signatures, and standardized proposal workflows.", "keyTradeOff": "Document-centric rather than full operational CRM/ERP transactional execution." },
  },
  {
    slug: "calendly",
    name: "Calendly",
    hidden: true,
    tagline: "Scheduling Automation — AI-Powered Meeting Scheduling for Sales",
    category: "Scheduling",
    founded: 2013,
    hq: "Atlanta, GA",
    website: "https://calendly.com",
    rating: 4.7,
    reviewCount: 4200,
    pricing: "Free → Standard $12/seat/mo → Teams $20/seat/mo → Enterprise Custom",
    freeTrial: true,
    bestFor: ["Sales scheduling", "Meeting-heavy teams", "Pipeline acceleration"],
    pros: [
      "Eliminates back-and-forth scheduling — prospects book directly",
      "AI-powered scheduling insights and routing rules",
      "Strong CRM integrations auto-log meetings and update deals",
      "Group scheduling, round-robin, and routing for sales teams",
      "Excellent ease of use — minimal training required",
    ],
    cons: [
      "Scheduling tool — not a CRM or sales platform",
      "No ERP connectivity",
      "Advanced features like routing require higher tiers",
      "Limited customization for complex scheduling workflows",
      "Per-seat pricing adds up for larger teams",
    ],
    features: ["AI Scheduling", "Meeting Links", "Round Robin", "Routing Rules", "Group Scheduling", "CRM Integration", "Analytics", "Branded Pages"],
    integrations: ["Salesforce", "HubSpot", "Microsoft 365", "Google Workspace", "Zoom", "Teams", "Slack", "Stripe", "Zapier"],
    certifications: ["SOC 2 Type II", "GDPR", "CCPA", "HIPAA"],
    deployment: ["Cloud (SaaS)"],
    ascsScores: { "1": 3.5, "2": 7.2, "3": 5, "4": 6.8, "5": 8.5, "6": 6.2, "7": 7.8, "8": 8.8, "9": 7, "10": 6.5, "11": 8.8, "12": 9.4 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "documented", "5": "observed", "6": "documented", "7": "observed", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 6.9,
    architectureProfile: { "erpCoupling": "Uncoupled / Standalone", "reasoningEngine": "Calendly Routing AI", "agenticTier": "Task Automation" },
    workloadFit: { "idealDeployment": "Frictionless inbound prospect scheduling across sales teams and round-robin SDR qualification.", "keyTradeOff": "Single-function utility that must be supplemented by an external CRM and revenue platform." },
  },
  {
    slug: "salesforce-einstein",
    name: "Salesforce Einstein AI",
    tagline: "AI for CRM — Einstein GPT, Agentforce, Trust Layer",
    category: "AI Platform / CRM Embedded",
    founded: 2016,
    hq: "San Francisco, CA",
    website: "https://salesforce.com/products/einstein/overview",
    rating: 4.4,
    reviewCount: 3731,
    pricing: "$75/user/mo (Einstein1) + Data Cloud credits",
    freeTrial: true,
    bestFor: ["Salesforce-native AI", "Enterprise AI safety", "Organizations wanting embedded AI", "Companies already on Data Cloud"],
    pros: [
      "Native CRM AI — operates directly on Salesforce data model without data movement",
      "Broadest AI capability set among CRM platforms — lead, opportunity, engagement scoring",
      "Agentforce 3.0 — most advanced autonomous agent platform among CRM vendors",
      "Einstein Trust Layer — enterprise-grade data masking, toxicity detection, grounding, audit trail",
      "Strong independent analyst recognition — positioned as a Leader in major analyst assessments",
    ],
    cons: [
      "Data Cloud is mandatory prerequisite — adds 8-12 weeks and $50K-$150K to implementation",
      "Industry research indicates 77% of enterprise B2B CRM AI deployments face challenges (Valoir 2026)",
      "Independent research notes 3-27% hallucination rates across enterprise implementations (independent research 2025)",
      "Documentation gaps — 'as vague as the responses Einstein gives'",
      "Agentforce capabilities may require careful testing to ensure accurate case routing, misroute cases, or hallucinate details'",
      "Multi-layer pricing creates budgeting complexity",
    ],
    features: ["Einstein GPT", "Einstein Copilot", "Trust Layer", "Prediction Builder", "Discovery", "Bots", "Vision", "Language"],
    integrations: ["Salesforce ecosystem", "MuleSoft", "Slack", "Tableau"],
    certifications: ["SOC 2 Type II", "ISO 27001", "FedRAMP", "HIPAA"],
    deployment: ["Cloud (SaaS)", "Hyperforce"],
    analystEvaluation: {
      editorialNarrative: "Salesforce Einstein AI is the artificial intelligence layer embedded within the Salesforce CRM platform. It encompasses predictive analytics (Einstein Prediction Builder), natural language processing (Einstein GPT/Agentforce), computer vision (Einstein Vision), and autonomous agents (Agentforce 3.0, launched August 2025). Einstein operates directly on the CRM data model — unlike Microsoft Copilot (which surfaces data in Outlook/Teams) or SAP Joule (which sits atop S/4HANA). In 2026, Data Cloud is a mandatory prerequisite for AI capabilities, adding significant cost and implementation complexity. The evidence base is strong: independent analyst assessments position Salesforce as a Leader with thousands of reviews across enterprise platforms. However, independent research found Industry research indicates 77% of enterprise B2B CRM AI deployments face challenges, and documented hallucination rates range from 3-27% across implementations. The breadth of AI capabilities is unmatched among CRM platforms — but the implementation risk is significant.",
      idealEnterpriseWorkloads: ["Salesforce Enterprise/Unlimited/Premium orgs seeking AI-native intelligence", "Organizations already on Data Cloud (avoids prerequisite barrier)", "B2B sales teams with complex deal cycles requiring predictive scoring", "Regulated industries leveraging Einstein Trust Layer for compliance"],
      knownLimitations: ["Data Cloud mandatory prerequisite adds 8-12 weeks and $50K-$150K", "77% enterprise B2B CRM AI deployment failure rate (Valoir 2026)", "Independent research notes 3-27% hallucination rates across enterprise implementations", "Documentation gaps for Trust Layer configuration and guardrails", "Multi-layer pricing creates budgeting complexity"],
      coreStrengths: ["Broadest AI capability set among CRM platforms", "Native CRM integration — no data movement required", "Einstein Trust Layer enterprise security framework", "Agentforce autonomous agents with Atlas Reasoning Engine", "Strong evidence base across independent analyst platforms"]
    },
    customerSentiment: {
      aggregateRatings: [
        { platform: "G2", rating: "4.3/5", reviewCount: "1,738", notes: "Salesforce Agentforce listing; no standalone Einstein listing" },
        { platform: "Gartner Peer Insights", rating: "4.3/5", reviewCount: "78", notes: "Salesforce Agentforce" },
        { platform: "TrustRadius", rating: "8/10", reviewCount: "38", notes: "Agentforce; thin review volume" },
        { platform: "Gartner Peer Insights (Einstein)", rating: "4.2/5", reviewCount: "52", notes: "Legacy Einstein listing; context only", excludeFromAverage: true },
        { platform: "Gartner Magic Quadrant", rating: "Leader", reviewCount: "N/A", notes: "December 2025 positioning" },
        { platform: "Reddit r/salesforce", rating: "Active", reviewCount: "30,000+", notes: "Mixed — strong community with active AI discussions" },
      ],
      positiveThemes: [
        "Customer 360 with Agentforce — comprehensive customer view extending beyond traditional CRM data",
        "Natural Language BI — conversational data exploration without SQL or report building",
        "Lead Scoring — automated lead prioritization based on historical patterns",
        "Case Routing — intelligent case assignment based on content, urgency, and capacity",
        "Proactive Recommendations — engagement scoring predicts readiness to buy",
      ],
      negativeThemes: [
        "Data Cloud mandatory — '#1 concern across Reddit and analyst discussions'",
        "Hallucination risk — 3-27% rates, some exceeding 'risk of harm' thresholds",
        "Implementation failure — Industry research indicates 77% of enterprise B2B CRM AI deployments face challenges",
        "Documentation gaps — 'as vague as the responses Einstein gives'",
        "Agentforce reliability — agents 'can fail silently, misroute cases, or hallucinate details'",
        "Cost complexity — 'Einstein GPT and Data Cloud costs much higher than anticipated'",
      ],
      contradictions: "Strong independent analyst ratings contrast with 77% deployment failure rate. Product capability is high but implementation risk is equally high.",
    },
    pricingDetails: {
      model: "Multi-layer: per-user/month for Einstein1, credit-based for Data Cloud, per-conversation for Agentforce.",
      breakdown: [
        { component: "Einstein1 for Sales", price: "$75/user/month" },
        { component: "Data Cloud (standalone)", price: "$1.25/1,000 credits" },
        { component: "Agentforce conversations", price: "$2/conversation" },
        { component: "Production sandbox", price: "$120,000/year" },
        { component: "500 users (Einstein1 tier)", price: "$186,000/year" },
        { component: "500 users (Enterprise tier)", price: "$324,000/year" },
      ],
      tcoConsiderations: [
        "Data Cloud prerequisite adds $50K-$150K to implementation",
        "Credit consumption scales with data volume and AI usage",
        "Agentforce $2/conversation adds up at scale",
        "Implementation costs: $120K-$500K+ depending on scope",
        "4-6 month implementation timeline with specialized skills required",
      ],
      uncertainty: "Data Cloud credit pricing varies by data volume. Agentforce consumption depends on agent utilization. Implementation costs vary by partner.",
    },
    evidenceSources: [
      { title: "Salesforce Einstein Pricing", type: "Official", description: "Current pricing reviewed August 2026", url: "https://www.salesforce.com/pricing/", date: "August 2026" },
      { title: "Salesforce Einstein Enterprise Reviews", type: "Analyst", description: "Enterprise buyer reviews and AI platform assessments", url: "https://www.gartner.com/reviews/market/sales-force-automation/vendor/salesforce", date: "Retrieved Aug 2026" },
      { title: "Enterprise CRM AI Deployment Research", type: "Analyst", description: "Deployment failure rate analysis across enterprise implementations", url: "https://www.valoir.com", date: "2026" },
      { title: "Enterprise AI Hallucination Research", type: "Analyst", description: "Hallucination rate documentation across enterprise implementations", url: "https://www.gartner.com", date: "2025" },
      { title: "Salesforce Community Discussions", type: "Community", description: "Community experience reports on Einstein AI capabilities", url: "https://www.reddit.com/r/salesforce/", date: "May 2026" },
    ],
    ascsScores: { "1": 7, "2": 9.8, "3": 8, "4": 8.6, "5": 9, "6": 8.6, "7": 7.2, "8": 9.9, "9": 8, "10": 7.6, "11": 9.8, "12": 9.8 },
    ascsEvidence: { "1": "documented", "2": "observed", "3": "documented", "4": "observed", "5": "observed", "6": "observed", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 8.6,
    architectureProfile: { "erpCoupling": "Connector-Based / Middleware", "reasoningEngine": "Salesforce Einstein 1 Platform & Trust Layer", "agenticTier": "Autonomous Multi-Step" },
    workloadFit: { "idealDeployment": "Enterprises embedded within Salesforce looking to activate native generative and predictive models across Sales Cloud.", "keyTradeOff": "Restricted to the Salesforce data boundary unless costly Data Cloud zero-copy federation is configured." },
  },
  {
    slug: "microsoft-copilot",
    name: "Microsoft Copilot for Sales",
    tagline: "AI Companion for Sales — Embedded Across Microsoft 365 & Dynamics",
    category: "AI Platform / Productivity Embedded",
    founded: 2023,
    hq: "Redmond, WA",
    website: "https://www.microsoft.com/en-us/microsoft-365/copilot/sales",
    rating: 4.3,
    reviewCount: 291,
    pricing: "$30/user/mo (M365 Copilot) + Dynamics 365 Sales license",
    freeTrial: true,
    bestFor: ["Microsoft-ecosystem enterprises", "Productivity-focused AI", "Teams that live in Outlook and Teams", "Organizations seeking lower-cost AI entry point"],
    pros: [
      "Embedded across Microsoft 365 — reps stop alt-tabbing to Dynamics",
      "CRM-connected meeting summaries with pre-call account briefs",
      "CRM-aware email drafting using opportunity and contact data",
      "Dual CRM support — works with both Dynamics 365 and Salesforce",
      "Price advantage — $30/user/mo significantly cheaper than Einstein ($50-$150/user/mo)",
      "2-4 week deployment with no separate implementation project required",
    ],
    cons: [
      "Thin evidence base — limited independent reviews for Sales-specific capabilities",
      "Underwhelming in practice — Reddit r/sysadmin reports 'very underwhelming' for many use cases",
      "Guardrail restrictions limit what Copilot can do — 'amount of wordsmithing you need to do'",
      "Licensing complexity — M365 base + Copilot add-on + Dynamics license + Credits",
      "Performance variability — 'varying wildly between smart today and do it myself'",
      "Security concerns — Reviews CXO synthesis indicates Copilot was disabled in some instances due to lack of fine-grained security controls",
    ],
    features: ["M365 Copilot", "Dynamics 365 Copilot", "Azure OpenAI", "GitHub Copilot", "Bing Chat Enterprise", "Copilot Studio", "Semantic Search", "Power Platform Copilot"],
    integrations: ["Microsoft 365", "Dynamics 365", "Azure", "Power Platform", "LinkedIn", "Teams"],
    certifications: ["SOC 2 Type II", "ISO 27001", "FedRAMP", "HIPAA", "GDPR"],
    deployment: ["Cloud (SaaS)", "Hybrid"],
    analystEvaluation: {
      editorialNarrative: "Microsoft Copilot for Sales is an AI-powered sales assistant embedded in Outlook and Teams, bringing CRM intelligence from Dynamics 365 (and Salesforce) into the productivity tools where enterprise sellers already work. In 2026, Microsoft retired the standalone Copilot for Sales SKU and folded capabilities into the Microsoft 365 Copilot license. The core value proposition is meeting sellers where they already live — CRM data surfaces inside Outlook and Teams, eliminating application switching. At $30/user/month, it is 2-5x cheaper than Salesforce Einstein. However, the evidence base is thin: independent review platforms show limited Sales-specific reviews, and Reviews CXO synthesis suggests capabilities often underperform expectations for many use cases, with guardrail restrictions limiting practical utility. Reviews CXO synthesis indicates some organizations have disabled Copilot entirely due to security control gaps.",
      idealEnterpriseWorkloads: ["Microsoft-aligned organizations where sellers live in Outlook and Teams", "Teams using Dynamics 365 Sales (Enterprise or Premium) as CRM", "Organizations piloting AI sales tools before larger investments", "Mid-market companies with 25-500 sellers and dedicated RevOps capacity"],
      knownLimitations: ["Thin evidence base — limited independent reviews for Sales-specific capabilities", "Guardrail restrictions limit legitimate business use cases", "Performance variability between sessions", "Security concerns — some organizations disabled Copilot entirely", "Agent capabilities early-stage and credit-intensive ($0.25 per autonomous trigger)"],
      coreStrengths: ["Workflow integration — CRM data inside Outlook and Teams", "Price advantage — $30/user/mo vs. $50-$150/user/mo for alternatives", "Dual CRM support — Dynamics 365 and Salesforce", "Low implementation overhead — 2-4 weeks, no separate project", "Part of broader Microsoft Copilot ecosystem"]
    },
    customerSentiment: {
      aggregateRatings: [
        { platform: "G2", rating: "4.2/5", reviewCount: "21", notes: "Copilot for Sales listing; small sample" },
        { platform: "Gartner Peer Insights", rating: "4.2/5", reviewCount: "67", notes: "Microsoft Copilot for Sales" },
        { platform: "G2 (Microsoft 365 Copilot)", rating: "4.3/5", reviewCount: "1,242", notes: "Broader M365 Copilot listing; context only", excludeFromAverage: true },
        { platform: "Gartner Peer Insights (Microsoft 365 Copilot)", rating: "4.4/5", reviewCount: "1,006", notes: "Broader M365 Copilot listing; context only", excludeFromAverage: true },
        { platform: "TrustRadius (Microsoft 365 Copilot)", rating: "8.2/10", reviewCount: "283", notes: "No Copilot for Sales listing; context only", excludeFromAverage: true },
      ],
      positiveThemes: [
        "Workflow Integration — ability to access CRM data without leaving Outlook or Teams is consistently praised",
        "Meeting Intelligence — AI-generated meeting summaries with CRM context are considered genuinely useful",
        "Email Drafting — CRM-aware email drafting saves time",
        "Price Advantage — $30/user/mo significantly cheaper than alternatives",
        "Dual CRM Support — works with both Dynamics 365 and Salesforce",
      ],
      negativeThemes: [
        "Underwhelming in Practice — Reddit r/sysadmin reports 'very underwhelming' for many use cases",
        "Guardrail Restrictions — 'amount of wordsmithing you need to do to get around restrictions is such a pain'",
        "Thin Review Volume — limited independent reviews compared to thousands for established platforms",
        "Licensing Complexity — 'Microsoft still won't put a clear, consolidated price anywhere'",
        "Performance Variability — 'varying wildly between smart today and do it myself'",
        "Security Concerns — 'lack of fine-grained security controls' led some orgs to disable Copilot",
      ],
      contradictions: "Positive integration sentiment contrasts with underwhelming practical experience. Price advantage is real but may reflect thinner capability set.",
    },
    pricingDetails: {
      model: "Per-user/month add-on to Microsoft 365 base license. Copilot Credits for agent capabilities.",
      breakdown: [
        { component: "M365 Copilot (Enterprise)", price: "$30/user/month" },
        { component: "M365 Copilot Business (SMB)", price: "$21/user/month" },
        { component: "M365 E3 (base license)", price: "$39/user/month" },
        { component: "M365 E5 (base license)", price: "$60/user/month" },
        { component: "Copilot Credits (agent actions)", price: "5 credits per action" },
        { component: "Autonomous triggers", price: "$0.25 each (25 credits)" },
      ],
      tcoConsiderations: [
        "True all-in cost: $69/user/month (E3 + Copilot) or $90/user/month (E5 + Copilot)",
        "Dynamics 365 Sales license required additionally",
        "Copilot Credits consumed by agent actions can exceed initial projections",
        "Sales Premium includes 1,000 Copilot Credits/user/month",
        "Base M365 license cost often overlooked in initial budgeting",
      ],
      uncertainty: "Copilot Credits pricing and consumption rates are evolving. July 2026 M365 price increases will affect total cost.",
    },
    evidenceSources: [
      { title: "Microsoft Copilot Pricing", type: "Official", description: "Current pricing reviewed August 2026", url: "https://www.microsoft.com/en-us/microsoft-365/copilot", date: "August 2026" },
      { title: "Microsoft Copilot Licensing Analysis", type: "Independent", description: "Licensing simplification and credit system analysis", url: "https://www.iesgp.com/blog/dynamics-365-copilot-licensing-changes", date: "June 2026" },
      { title: "Microsoft Copilot Enterprise Reviews", type: "Analyst", description: "Enterprise buyer reviews and Sales-specific assessments", url: "https://www.gartner.com/reviews/market/sales-force-automation/vendor/microsoft", date: "Retrieved Aug 2026" },
      { title: "Microsoft Copilot Community Reports", type: "CXO", description: "Community experience reports on practical Copilot utility", url: "https://www.reddit.com/r/sysadmin/", date: "2024-2025" },
      { title: "Microsoft Copilot Security Discussions", type: "CXO", description: "Enterprise security control gap discussions", url: "https://www.reddit.com/r/CIO/", date: "2025" },
    ],
    ascsScores: { "1": 9.1, "2": 8.6, "3": 8.8, "4": 8.6, "5": 8.6, "6": 8.2, "7": 7.6, "8": 9.8, "9": 8.1, "10": 8, "11": 9, "12": 9.2 },
    ascsEvidence: { "1": "observed", "2": "observed", "3": "observed", "4": "observed", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "documented", "11": "observed", "12": "observed" },
    ascsComposite: 8.7,
    architectureProfile: { "erpCoupling": "Native / Deep Transactional", "reasoningEngine": "Microsoft 365 Copilot + Semantic Index for Sales", "agenticTier": "Deterministic Co-Pilot" },
    workloadFit: { "idealDeployment": "Enterprises whose reps spend most of their workday inside Outlook, Teams, and Excel rather than dedicated web CRMs.", "keyTradeOff": "Requires Microsoft 365 E3/E5 base licensing plus Copilot add-ons; indexing latency on external non-Microsoft databases." },
  },
  {
    slug: "sap-joule",
    name: "SAP Joule",
    tagline: "AI Copilot for the Intelligent Enterprise — Embedded Across SAP",
    category: "AI Platform / ERP Embedded",
    founded: 2023,
    hq: "Walldorf, Germany",
    website: "https://sap.com/products/artificial-intelligence.html",
    rating: 4.1,
    reviewCount: 2100,
    pricing: "Included in RISE/GROW subscriptions + BTP credits",
    freeTrial: false,
    bestFor: ["SAP-centric enterprises", "ERP-native AI", "Organizations already on S/4HANA Cloud with Fiori", "Companies with Joule Studio agent needs"],
    pros: [
      "Unified AI interface across entire SAP portfolio — S/4HANA, SuccessFactors, Ariba, Concur",
      "Joule Studio — no-code/low-code agent building for domain experts",
      "Direct SAP data access without external data movement",
      "Included with RISE/GROW subscriptions — no additional per-user cost",
      "Enterprise security — data remains within SAP infrastructure",
      "Toyota Connected Corporation case study — 70,000 employees using Joule",
    ],
    cons: [
      "Fiori/ABAP Cloud restriction — ignores ~80% of transactional GUI access",
      "Legacy architecture — 'fresh AI skin on a 15-year-old core'",
      "S/4HANA Cloud migration failure — only 58 customers migrated (3.3% of 22,500 target)",
      "Only 2 of 100+ customer-requested launches from 2024 went GA",
      "Fiori adoption resistance — 'users resented being forced to abandon SAP GUI'",
      "Infrastructure reliability — 'tenant not ready' issues affect nearly every migration",
    ],
    features: ["Joule AI Copilot", "SAP Business AI", "Process Automation", "Document Processing", "Predictive Analytics", "Financial Insights", "HR AI", "Procurement AI"],
    integrations: ["SAP ecosystem", "Microsoft 365", "Salesforce"],
    certifications: ["SOC 2 Type II", "ISO 27001", "C5", "FedRAMP"],
    deployment: ["Cloud (SAP Cloud)", "Hybrid", "On-Prem"],
    analystEvaluation: {
      editorialNarrative: "SAP Joule is the AI copilot embedded across the SAP ecosystem — S/4HANA Cloud, BTP, SuccessFactors, Ariba, Concur. The core value proposition is unified conversational AI across all SAP cloud products. Joule Studio (GA early 2026) enables domain experts to build AI agents without specialized AI skills. However, ERPresearch.com reveals critical architectural tensions: 'SAP Joule is a fresh AI skin on a 15-year-old core.' The S/4HANA Public Cloud migration has been a massive failure — only 58 customers migrated by 2026 (3.3% of 22,500 target). Only 2 of 100+ customer-requested launches from 2024 went GA. The 80% GUI gap is the most significant limitation — Joule is restricted to Fiori/ABAP Cloud, ignoring the majority of real-world SAP usage. For organizations already on S/4HANA Cloud with Fiori, Joule provides genuine value. For the broader SAP installed base, the prerequisites are substantial.",
      idealEnterpriseWorkloads: ["SAP-centric organizations on S/4HANA Cloud with Fiori as primary interface", "Companies with complex SAP portfolios seeking unified AI across products", "IT support automation using Joule Studio agents", "Organizations with strong SAP admin and change management capacity"],
      knownLimitations: ["80% GUI gap — restricted to Fiori/ABAP Cloud transactions", "Legacy architecture limits modern AI capabilities", "S/4HANA Cloud migration failing — 58 customers vs. 22,500 target", "Feature delivery pace — only 2 of 100+ requested launches went GA", "Fiori adoption resistance creates user friction"],
      coreStrengths: ["Unified SAP portfolio AI interface", "Joule Studio no-code agent building", "Direct SAP data access without external integration", "Included with RISE/GROW subscriptions", "Enterprise security within SAP infrastructure"]
    },
    customerSentiment: {
      aggregateRatings: [
        { platform: "G2", rating: "4.1/5", reviewCount: "173", notes: "Joule listing" },
        { platform: "Gartner Peer Insights", rating: "4.3/5", reviewCount: "56", notes: "Joule listing" },
        { platform: "TrustRadius", rating: "8/10", reviewCount: "371", notes: "Joule listing" },
        { platform: "SAP Community", rating: "Active", reviewCount: "257,461 posts", notes: "Active but mixed — many discussions of limitations" },
        { platform: "Reddit r/sap", rating: "Active", reviewCount: "N/A", notes: "Mixed — frustration with Joule limitations" },
      ],
      positiveThemes: [
        "Natural Language Interface — makes SAP's vast tools and data accessible to broader audience",
        "Joule Studio — purpose-built environment for domain experts to build AI agents quickly",
        "Cross-Product Consistency — unified conversational experience across all SAP products",
        "SAP Ecosystem Integration — reads SAP data directly without external data movement",
      ],
      negativeThemes: [
        "Fiori/ABAP Cloud Restriction — 'ignoring ~80% of transactional GUI access'",
        "Legacy Architecture — 'fresh AI skin on a 15-year-old core'",
        "Migration Failure — 'only 58 customers migrated, 3.3% of target'",
        "Limited GA Releases — 'only 2 of 100+ customer-requested launches went live'",
        "Performance Issues — 'tenant not ready' issue affects nearly every migration",
        "Fiori Adoption — 'users resented being forced to abandon SAP GUI'",
      ],
      contradictions: "Strong vision for unified SAP AI contrasts with 80% GUI gap and migration failure. Joule Studio is genuinely valuable but limited by the prerequisite S/4HANA Cloud adoption.",
    },
    pricingDetails: {
      model: "Included with RISE/GROW subscriptions. Joule Studio extensions via BTP credits. No public per-user pricing.",
      breakdown: [
        { component: "Joule Core", price: "Included with RISE/GROW" },
        { component: "Joule Studio Extensions", price: "BTP AI units (separate)" },
        { component: "BTP Data Storage", price: "Additional" },
        { component: "RISE with SAP", price: "Custom enterprise pricing" },
      ],
      tcoConsiderations: [
        "S/4HANA Cloud migration is the major cost prerequisite",
        "BTP subscription required for Joule Studio and extensions",
        "Migration timeline: 6-18 months depending on complexity",
        "Only 58 customers have successfully migrated — timeline risk is high",
        "Fiori adoption training adds change management cost",
      ],
      uncertainty: "No public per-user pricing — bundled with SAP cloud subscriptions. Migration costs vary dramatically. BTP credit pricing depends on consumption.",
    },
    evidenceSources: [
      { title: "SAP Joule Documentation", type: "Official", description: "Official guides for Joule within S/4HANA Cloud and BTP", url: "https://help.sap.com/docs/joule", date: "Retrieved Aug 2026" },
      { title: "SAP Joule Independent Analysis", type: "Independent", description: "Architecture analysis and migration failure data", url: "https://erpresearch.com", date: "March 2026" },
      { title: "SAP Community Discussions", type: "Community", description: "Community discussions on Joule limitations and workarounds", url: "https://community.sap.com", date: "2026" },
      { title: "SAP Trust Center", type: "Official", description: "SOC 2, ISO 27001, C5, FedRAMP compliance", url: "https://www.sap.com/about/trust-center.html", date: "Retrieved Aug 2026" },
      { title: "SAP Customer Case Studies", type: "Customer", description: "Enterprise customer deployment reports", url: "https://www.sap.com", date: "2026" },
    ],
    ascsScores: { "1": 9.8, "2": 7, "3": 8.8, "4": 8.4, "5": 8.8, "6": 7.9, "7": 6.5, "8": 9.9, "9": 8, "10": 8.6, "11": 7.8, "12": 9.4 },
    ascsEvidence: { "1": "observed", "2": "observed", "3": "observed", "4": "documented", "5": "observed", "6": "documented", "7": "documented", "8": "observed", "9": "documented", "10": "observed", "11": "documented", "12": "observed" },
    ascsComposite: 8.5,
    architectureProfile: { "erpCoupling": "Native / Deep Transactional", "reasoningEngine": "SAP Business Technology Platform (BTP) Foundation Models", "agenticTier": "Deterministic Co-Pilot" },
    workloadFit: { "idealDeployment": "Global corporations running core manufacturing, supply chain, and financials on SAP S/4HANA.", "keyTradeOff": "Rigid configuration requirements and complex modernization path for legacy ECC on-prem customers." },
  },
];

export function getVendorBySlug(slug: string): Vendor | undefined {
  return VENDORS.find((v) => v.slug === slug);
}

/**
 * Look up a vendor for public-facing pages. Returns undefined for hidden
 * vendors so their routes 404 instead of rendering.
 */
export function getPublicVendorBySlug(slug: string): Vendor | undefined {
  const vendor = getVendorBySlug(slug);
  return vendor && !vendor.hidden ? vendor : undefined;
}

/**
 * Canonical list of pre-rendered head-to-head comparison pages
 * (/compare/{a}-vs-{b}). Shared by the compare route and the sitemap.
 */
export const COMPARISON_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ["salesforce", "microsoft-dynamics-365"],
  ["salesforce", "salesforce-einstein"],
  ["salesforce", "microsoft-copilot"],
  ["salesforce", "sap-joule"],
  ["microsoft-dynamics-365", "salesforce-einstein"],
  ["microsoft-dynamics-365", "microsoft-copilot"],
  ["microsoft-dynamics-365", "sap-joule"],
  ["salesforce-einstein", "microsoft-copilot"],
  ["salesforce-einstein", "sap-joule"],
  ["microsoft-copilot", "sap-joule"],
  ["sap-joule", "microsoft-dynamics-365"],
  ["oracle", "sap-joule"],
  ["oracle", "microsoft-dynamics-365"],
  ["oracle", "salesforce"],
];

export function getVendorsByCategory(category: string): Vendor[] {
  return VENDORS.filter((v) => v.category === category);
}

export const VENDOR_CATEGORIES = [
  "CRM + ERP / Enterprise Operations",
  "Enterprise CRM & Ecosystem",
  "AI Platform / Productivity Embedded",
  "AI Platform / CRM Embedded",
  "AI Platform / ERP Embedded"
] as const;

export function computeAscsComposite(scores: Record<number, number>): number {
  const weights: Record<number, number> = {
    1: 0.10, 2: 0.08, 3: 0.12, 4: 0.12, 5: 0.10, 6: 0.10,
    7: 0.08, 8: 0.10, 9: 0.05, 10: 0.05, 11: 0.05, 12: 0.05
  };
  let total = 0;
  for (let i = 1; i <= 12; i++) {
    total += (scores[i] ?? 0) * weights[i];
  }
  return Number(total.toFixed(1));
}

/**
 * Customer rating aggregation (see /about/methodology, "Customer Rating Aggregation").
 *
 * The published star rating is the simple (unweighted) mean of the overall
 * ratings on these independent B2B review platforms, normalized to a 5-point
 * scale and rounded to one decimal. The published review count is the sum of
 * the review counts on the same platforms.
 *
 * Excluded by rule: consumer-review sites (e.g. Trustpilot), communities and
 * forums, analyst positionings (e.g. Magic Quadrant), and Software Advice /
 * GetApp, which syndicate Capterra's review pool and would double-count it.
 */
export const RATING_SOURCES = ["G2", "Capterra", "Gartner Peer Insights", "TrustRadius"] as const;

function ratingSourceFor(platform: string): (typeof RATING_SOURCES)[number] | undefined {
  const p = platform.trim().toLowerCase();
  return RATING_SOURCES.find((s) => p === s.toLowerCase() || p.startsWith(`${s.toLowerCase()} `));
}

/** "4.4/5" → 4.4, "8.1/10" → 4.05; anything non-numeric → null. */
function ratingOutOfFive(rating: string): number | null {
  const m = rating.match(/^\s*(\d+(?:\.\d+)?)\s*\/\s*(5|10)\b/);
  if (!m) return null;
  const value = parseFloat(m[1]);
  return m[2] === "10" ? value / 2 : value;
}

/** First number in strings like "25,877", "5,800+", "~2,100"; null if none. */
function reviewCountOf(count: string): number | null {
  const m = count.replace(/,/g, "").match(/\d+/);
  return m ? parseInt(m[0], 10) : null;
}

/** True when a customerSentiment.aggregateRatings row counts toward the published average. */
export function isAveragedRatingRow(row: { platform: string; rating: string; excludeFromAverage?: boolean }): boolean {
  return !row.excludeFromAverage && !!ratingSourceFor(row.platform) && ratingOutOfFive(row.rating) !== null;
}

export interface AggregateRating {
  rating: number;
  reviewCount: number;
  sources: string[];
}

export function computeAggregateRating(vendor: Pick<Vendor, "customerSentiment">): AggregateRating | null {
  const rows = (vendor.customerSentiment?.aggregateRatings ?? [])
    .filter(isAveragedRatingRow)
    .map((r) => ({ source: ratingSourceFor(r.platform), score: ratingOutOfFive(r.rating), count: reviewCountOf(r.reviewCount) }))
    .filter((r): r is { source: (typeof RATING_SOURCES)[number]; score: number; count: number | null } => !!r.source && r.score !== null);
  if (rows.length === 0) return null;
  const mean = rows.reduce((sum, r) => sum + r.score, 0) / rows.length;
  return {
    rating: Math.round(mean * 10) / 10,
    reviewCount: rows.reduce((sum, r) => sum + (r.count ?? 0), 0),
    sources: rows.map((r) => r.source),
  };
}

export function getTopAscsVendors(limit = 10): Vendor[] {
  return [...getVisibleVendors()].sort((a, b) => b.ascsComposite - a.ascsComposite).slice(0, limit);
}

export interface DocumentationSource {
  title: string;
  url: string;
  type: "Official Docs" | "API Reference" | "Trust Center" | "Architecture Spec" | "Lab Benchmark";
  description: string;
}

export function getVendorDocumentationSources(vendor: Vendor): DocumentationSource[] {
  const customSources: Record<string, DocumentationSource[]> = {
    salesforce: [
      {
        title: "Salesforce Help & Product Documentation",
        url: "https://help.salesforce.com",
        type: "Official Docs",
        description: "Official user manuals, release notes, and configuration guides for Sales Cloud and Agentforce.",
      },
      {
        title: "Salesforce Developer & Agentforce API Center",
        url: "https://developer.salesforce.com/docs",
        type: "API Reference",
        description: "REST, GraphQL, Bulk, and Agentforce runtime API specifications and integration guides.",
      },
      {
        title: "Salesforce Compliance & Trust Portal",
        url: "https://trust.salesforce.com",
        type: "Trust Center",
        description: "Documented SOC 2 Type II, ISO 27001, FedRAMP, HIPAA, and real-time service uptime status.",
      },
      {
        title: "Salesforce Well-Architected Framework",
        url: "https://architect.salesforce.com",
        type: "Architecture Spec",
        description: "Prescriptive enterprise architecture guidelines, Data Cloud zero-copy federation, and governance.",
      },
    ],
    "microsoft-dynamics-365": [
      {
        title: "Microsoft Learn: Dynamics 365 Architecture",
        url: "https://learn.microsoft.com/en-us/dynamics365/",
        type: "Official Docs",
        description: "Comprehensive technical documentation for Dynamics 365 Sales, Finance, and Supply Chain.",
      },
      {
        title: "Microsoft Copilot Studio & Graph API Specs",
        url: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/",
        type: "API Reference",
        description: "Dataverse connectors, Copilot Studio extensibility, and Azure OpenAI telemetry endpoints.",
      },
      {
        title: "Microsoft Service Trust Portal",
        url: "https://servicetrust.microsoft.com",
        type: "Trust Center",
        description: "Independent audit reports, FedRAMP High, ISO 27001, and SOC compliance certifications.",
      },
    ],
    oracle: [
      {
        title: "Oracle Fusion Cloud Sales Documentation",
        url: "https://docs.oracle.com/en/cloud/saas/sales/index.html",
        type: "Official Docs",
        description: "Implementation, configuration, and release documentation for Oracle Sales and AI agents.",
      },
      {
        title: "Oracle Integration: SAP and Salesforce Adapters",
        url: "https://docs.oracle.com/en/cloud/paas/integration-cloud/sap-adapter/using-sap-adapter-oracle-integration-generation-2.pdf",
        type: "API Reference",
        description: "Adapter documentation for connecting Fusion Applications to non-Oracle CRM and ERP systems.",
      },
      {
        title: "Oracle Cloud Compliance",
        url: "https://www.oracle.com/corporate/cloud-compliance/",
        type: "Trust Center",
        description: "Compliance attestations matrix for Oracle cloud services and applications.",
      },
    ],
    "sap-joule": [
      {
        title: "SAP Help Portal: Joule AI Assistant",
        url: "https://help.sap.com/docs/joule",
        type: "Official Docs",
        description: "Official guides for activating and orchestrating Joule within SAP S/4HANA Cloud and BTP.",
      },
      {
        title: "SAP Business Technology Platform (BTP) API Hub",
        url: "https://api.sap.com",
        type: "API Reference",
        description: "OData and REST APIs for SAP enterprise business objects, inventory master data, and financials.",
      },
      {
        title: "SAP Trust & Compliance Center",
        url: "https://www.sap.com/about/trust-center.html",
        type: "Trust Center",
        description: "Global enterprise compliance certificates, C5 criteria catalogue, and ISO/IEC 27001 audits.",
      },
    ],
    gong: [
      {
        title: "Gong Knowledge Center & Workflow Guides",
        url: "https://help.gong.io",
        type: "Official Docs",
        description: "Official documentation for deal intelligence, pipeline risk tracking, and team coaching setup.",
      },
      {
        title: "Gong Developer API & Webhooks Portal",
        url: "https://developer.gong.io",
        type: "API Reference",
        description: "APIs for call audio ingestion, transcription retrieval, CRM bi-directional sync, and webhooks.",
      },
      {
        title: "Gong Security & Compliance Portal",
        url: "https://trust.gong.io",
        type: "Trust Center",
        description: "SOC 2 Type II, ISO 27001, and enterprise data encryption and retention policies.",
      },
    ],
    hubspot: [
      {
        title: "HubSpot Knowledge Base & Product Docs",
        url: "https://knowledge.hubspot.com",
        type: "Official Docs",
        description: "Sales Hub guides, Breeze AI configuration, and pipeline automation setup manuals.",
      },
      {
        title: "HubSpot Developer Documentation & API Catalog",
        url: "https://developers.hubspot.com/docs",
        type: "API Reference",
        description: "RESTful CRM APIs, webhooks, custom object definitions, and Breeze Intelligence endpoints.",
      },
      {
        title: "HubSpot Trust Center & Data Protection",
        url: "https://trust.hubspot.com",
        type: "Trust Center",
        description: "SOC 2 Type II, GDPR, ISO 27001, and sub-processor transparency reports.",
      },
    ],
    "zoho-crm": [
      {
        title: "Zoho CRM Product Documentation",
        url: "https://www.zoho.com/crm/help/",
        type: "Official Docs",
        description: "Official user guides for Zoho CRM, Zia AI, Canvas Builder, Blueprint, and Zoho One suite.",
      },
      {
        title: "Zoho Developer & API Documentation",
        url: "https://www.zoho.com/crm/developer/docs/",
        type: "API Reference",
        description: "REST API v8 specifications, OAuth 2.0 authentication, Deluge scripting, and Zoho Flow connectors.",
      },
      {
        title: "Zoho Trust & Compliance Center",
        url: "https://www.zoho.com/trust/",
        type: "Trust Center",
        description: "SOC 2 Type II, ISO 27001/27017/27018, HIPAA, GDPR, and AES-256 encryption compliance documentation.",
      },
      {
        title: "Zoho One Ecosystem Documentation",
        url: "https://www.zoho.com/one/",
        type: "Official Docs",
        description: "Comprehensive guides for 55+ Zoho applications and their native integrations within the Zoho ecosystem.",
      },
    ],
  };

  if (customSources[vendor.slug]) {
    return customSources[vendor.slug];
  }

  return [
    {
      title: `${vendor.name} Official Product Documentation`,
      url: vendor.website,
      type: "Official Docs",
      description: `Official documentation, user guides, and feature releases from ${vendor.name}.`,
    },
    {
      title: `${vendor.name} Developer & Integration Catalog`,
      url: vendor.website,
      type: "API Reference",
      description: `Supported integration endpoints and connector guides for ${vendor.integrations.slice(0, 3).join(", ")}.`,
    },
    {
      title: `${vendor.name} Security & Compliance Specifications`,
      url: vendor.website,
      type: "Trust Center",
      description: `Documented enterprise security certifications: ${vendor.certifications.join(", ")}.`,
    },
  ];
}

/**
 * Get only visible vendors (not marked as hidden).
 * Use this instead of VENDORS directly for public-facing pages.
 */
export function getVisibleVendors(): Vendor[] {
  return VENDORS.filter((v) => !v.hidden);
}

/**
 * Get all vendors including hidden ones (for admin/internal use).
 */
export function getAllVendors(): Vendor[] {
  return VENDORS;
}

// Published ratings are derived from each vendor's sourced review-platform
// ratings (see computeAggregateRating). Vendors without sourced ratings keep
// their stored values; they are hidden until they have been researched.
for (const vendor of VENDORS) {
  const aggregate = computeAggregateRating(vendor);
  if (aggregate) {
    vendor.rating = aggregate.rating;
    vendor.reviewCount = aggregate.reviewCount;
  }
}
