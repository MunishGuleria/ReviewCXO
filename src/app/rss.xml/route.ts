import type { NextRequest } from "next/server";
import { SITE } from "@/lib/site";

const RSS_ITEMS = `
<item>
  <title>Grok On by Default in Microsoft 365 Copilot: Jan 21 Checklist</title>
  <link>${SITE.url}/questions/microsoft-365-copilot-grok-default-january-21-2027</link>
  <description>Microsoft sets Grok (SpaceXSI) to All users in unconfigured Copilot tenants on Jan 21, 2027. What it means for data residency, compliance and Copilot Credits.</description>
  <pubDate>Wed, 30 Dec 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/questions/microsoft-365-copilot-grok-default-january-21-2027</guid>
</item>
<item>
  <title>GPT-6.3 Astra: 24-Hour Agents and the 29.3% Warning Problem</title>
  <link>${SITE.url}/questions/gpt-6-3-astra-persistent-mode-autonomy-governance</link>
  <description>OpenAI's GPT-6.3 Astra can work up to 24 hours on its own but kept going past warnings in 29.3% of safety tests. What CIOs should limit first.</description>
  <pubDate>Tue, 29 Dec 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/questions/gpt-6-3-astra-persistent-mode-autonomy-governance</guid>
</item>
<item>
  <title>Exa's $7B Valuation: Will Agent Search Replace Enterprise Search?</title>
  <link>${SITE.url}/questions/exa-7-billion-agent-search-enterprise-search</link>
  <description>Exa raised $500M at a $7B valuation to build search for AI agents. What that means for enterprise search, and how CIOs should evaluate the shift.</description>
  <pubDate>Wed, 23 Dec 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/questions/exa-7-billion-agent-search-enterprise-search</guid>
</item>
<item>
  <title>Nscale Halted an Anthropic Data Center: Should Enterprise Buyers Worry About AI Vendor Supply Risk?</title>
  <link>${SITE.url}/questions/nscale-anthropic-data-center-pause-ai-vendor-supply-risk</link>
  <description>Nscale's pause on a $45B Anthropic data center highlights upstream AI financing risk and how it affects Salesforce Agentforce and enterprise AI buyers.</description>
  <pubDate>Tue, 22 Dec 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/questions/nscale-anthropic-data-center-pause-ai-vendor-supply-risk</guid>
</item>
<item>
  <title>Salesforce Agentforce ARR &amp; New MCP Agent Pricing: Should Enterprises Lock In?</title>
  <link>${SITE.url}/questions/salesforce-agentforce-arr-disclosure-new-agent-pricing</link>
  <description>Salesforce replaced standalone Agentforce ARR with Agentic Work Units and introduced provisional $0.01–$0.10/action external agent pricing.</description>
  <pubDate>Thu, 17 Dec 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/questions/salesforce-agentforce-arr-disclosure-new-agent-pricing</guid>
</item>
<item>
  <title>Microsoft 365 Copilot Seat Utilization: Are Enterprises Over-Buying Seat-Based AI?</title>
  <link>${SITE.url}/questions/microsoft-365-copilot-seat-utilization-over-buying-ai</link>
  <description>Microsoft 365 Copilot is approaching 40M paid seats, yet 1 in 3 goes unused weekly—raising effective cost per active user by 50%.</description>
  <pubDate>Wed, 16 Dec 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/questions/microsoft-365-copilot-seat-utilization-over-buying-ai</guid>
</item>
<item>
  <title>Oracle's AI Backlog Hit $664B While Its Stock Fell 50%. Should Enterprise Buyers Bet Their Core Stack on OCI?</title>
  <link>${SITE.url}/questions/oracle-ai-backlog-664b-vs-stock-drop-oci-enterprise-strategy</link>
  <description>Oracle's $664B cloud backlog and 50% stock drop reflect AI data-center capex stress—not ERP app instability. How enterprise buyers can structure contracts and multicloud protections.</description>
  <pubDate>Fri, 11 Dec 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/questions/oracle-ai-backlog-664b-vs-stock-drop-oci-enterprise-strategy</guid>
</item>
<item>
  <title>What Is the 'Software Tax,' and How Can Enterprises Push Back on Forced Vendor Upgrades?</title>
  <link>${SITE.url}/questions/software-tax-vendor-driven-upgrades-it-budget</link>
  <description>Origina's October 2026 survey of 2,018 IT leaders shows 28% of software budgets ($12.9M/year) go to unchosen vendor-driven upgrades and licensing changes—and outlines 5 practical ways CXOs can push back.</description>
  <pubDate>Fri, 04 Dec 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/questions/software-tax-vendor-driven-upgrades-it-budget</guid>
</item>
<item>
  <title>Can AI Combine CRM Churn Signals with ERP Supply Delays?</title>
  <link>${SITE.url}/benchmarks/crm-erp-at-risk-accounts-v1</link>
  <description>A structured evaluation of cross-system reasoning capabilities across representative AI sales platform architectures.</description>
  <pubDate>Sat, 05 Sep 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/benchmarks/crm-erp-at-risk-accounts-v1</guid>
</item>
<item>
  <title>Architecture &amp; Security Index 2026</title>
  <link>${SITE.url}/indexes/architecture-security-index-2026</link>
  <description>12-dimension evaluation of enterprise AI platforms on architecture, security, and governance maturity.</description>
  <pubDate>Sat, 05 Sep 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/indexes/architecture-security-index-2026</guid>
</item>
<item>
  <title>ASCS Scorecard 2026</title>
  <link>${SITE.url}/indexes/ascs-scorecard-2026</link>
  <description>Composite ASCS scores for all evaluated enterprise AI sales platforms.</description>
  <pubDate>Sat, 05 Sep 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/indexes/ascs-scorecard-2026</guid>
</item>
`;

export function GET(_request: NextRequest) {
  const buildDate = new Date().toUTCString();
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE.name}</title>
    <link>${SITE.url}</link>
    <description>Benchmarks, architecture analysis, and CXO insights on AI sales platforms.</description>
    <language>en-us</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
    ${RSS_ITEMS}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
