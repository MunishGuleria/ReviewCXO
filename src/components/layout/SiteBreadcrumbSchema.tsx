"use client";

import { usePathname } from "next/navigation";
import { breadcrumbSchema, type Crumb } from "@/lib/structured-data";

// BreadcrumbList JSON-LD for static pages. Dynamic detail pages
// (questions, vendors, compare/[slug]) emit their own trail with the real title.
const LABELS: Record<string, string> = {
  "/about": "About",
  "/about/methodology": "Methodology",
  "/about/editorial-policy": "Editorial Policy",
  "/about/disclosure": "Disclosure",
  "/about/corrections": "Corrections",
  "/benchmarks": "Benchmarks",
  "/benchmarks/crm-erp-at-risk-accounts-v1": "CRM+ERP At-Risk Accounts Benchmark",
  "/compare": "Comparisons",
  "/compare/custom": "Compare Any Two Platforms",
  "/compare/ai-sales-on-prem-vs-cloud-vs-hybrid": "On-Prem vs Cloud vs Hybrid AI",
  "/compare/enterprise-ai-architecture-patterns": "Enterprise AI Architecture Patterns",
  "/compare/erp-ai-vs-crm-copilots": "ERP-AI vs CRM Copilots",
  "/cxo-intelligence": "CXO Intelligence",
  "/cxo-intelligence/state-of-ai-enterprise-sales-2026": "State of AI in Enterprise Sales 2026",
  "/glossary": "Glossary",
  "/indexes": "Indexes",
  "/indexes/ascs-scorecard-2026": "ASCS Scorecard 2026",
  "/indexes/architecture-security-index-2026": "Architecture & Security Index 2026",
  "/newsletter": "Newsletter",
  "/questions": "Questions",
  "/rankings": "Rankings",
  "/vendors": "Platforms",
};

export function SiteBreadcrumbSchema() {
  const pathname = (usePathname() || "/").replace(/\/+$/, "") || "/";
  if (!LABELS[pathname]) return null;

  const trail: Crumb[] = [];
  const parts = pathname.split("/").filter(Boolean);
  for (let i = 1; i <= parts.length; i++) {
    const path = `/${parts.slice(0, i).join("/")}`;
    if (LABELS[path]) trail.push({ name: LABELS[path], path });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(trail)) }}
    />
  );
}
