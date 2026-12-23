import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { COMPARISON_PAIRS, getVisibleVendors } from "@/lib/vendors";
import { getPublishedQuestions } from "@/lib/questions";

const BASE_URL = SITE.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1.0 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/about/methodology`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE_URL}/about/editorial-policy`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE_URL}/about/disclosure`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE_URL}/about/corrections`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${BASE_URL}/rankings`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/benchmarks`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/benchmarks/crm-erp-at-risk-accounts-v1`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE_URL}/indexes`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/indexes/architecture-security-index-2026`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE_URL}/indexes/ascs-scorecard-2026`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    // Paused until primary CXO research is resumed:
    // { url: `${BASE_URL}/cxo-intelligence`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    // { url: `${BASE_URL}/cxo-intelligence/state-of-ai-enterprise-sales-2026`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/compare`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/compare/erp-ai-vs-crm-copilots`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/compare/enterprise-ai-architecture-patterns`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE_URL}/compare/ai-sales-on-prem-vs-cloud-vs-hybrid`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE_URL}/vendors`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/glossary`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE_URL}/newsletter`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${BASE_URL}/questions`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
  ];

  const visibleSlugs = new Set(getVisibleVendors().map((v) => v.slug));
  const comparisonPages = COMPARISON_PAIRS.filter(
    ([a, b]) => visibleSlugs.has(a) && visibleSlugs.has(b)
  ).map(([a, b]) => ({
    url: `${BASE_URL}/compare/${a}-vs-${b}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const vendorPages = getVisibleVendors().map((v) => ({
    url: `${BASE_URL}/vendors/${v.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const questionPages = getPublishedQuestions().map((q) => ({
    url: `${BASE_URL}/questions/${q.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));



  return [...staticPages, ...comparisonPages, ...vendorPages, ...questionPages];
}
