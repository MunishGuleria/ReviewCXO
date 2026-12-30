import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { COMPARISON_PAIRS, getVisibleVendors } from "@/lib/vendors";
import { getPublishedQuestions, type Question } from "@/lib/questions";
import { latestCorrectionDate } from "@/lib/structured-data";

const BASE_URL = SITE.url;

/**
 * lastModified rules: only send a date we actually know, so search engines keep
 * trusting it. A question changes when published or corrected; pages that list
 * questions change when their newest question does. Pages without a tracked
 * content date (static pages, comparisons) omit lastModified instead of
 * claiming "modified at build time" on every deploy.
 */
function questionModified(q: Question): string {
  const corrected = latestCorrectionDate(q.answer);
  return corrected && corrected > q.publishedAt ? corrected : q.publishedAt;
}

function newest(dates: string[]): string | undefined {
  return dates.length ? dates.reduce((a, b) => (b > a ? b : a)) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const questions = getPublishedQuestions();
  const latestQuestion = newest(questions.map(questionModified));

  const staticPages = [
    { url: BASE_URL, lastModified: latestQuestion, changeFrequency: "weekly" as const, priority: 1.0 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/about/methodology`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE_URL}/about/editorial-policy`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE_URL}/about/disclosure`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE_URL}/about/corrections`, changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${BASE_URL}/rankings`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/benchmarks`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/benchmarks/crm-erp-at-risk-accounts-v1`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE_URL}/indexes`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/indexes/architecture-security-index-2026`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE_URL}/indexes/ascs-scorecard-2026`, changeFrequency: "monthly" as const, priority: 0.9 },
    // Paused until primary CXO research is resumed:
    // { url: `${BASE_URL}/cxo-intelligence`, changeFrequency: "weekly" as const, priority: 0.8 },
    // { url: `${BASE_URL}/cxo-intelligence/state-of-ai-enterprise-sales-2026`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/compare`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/compare/erp-ai-vs-crm-copilots`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/compare/enterprise-ai-architecture-patterns`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE_URL}/compare/ai-sales-on-prem-vs-cloud-vs-hybrid`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE_URL}/vendors`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/glossary`, changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE_URL}/newsletter`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${BASE_URL}/questions`, lastModified: latestQuestion, changeFrequency: "weekly" as const, priority: 0.8 },
  ];

  const visibleSlugs = new Set(getVisibleVendors().map((v) => v.slug));
  const comparisonPages = COMPARISON_PAIRS.filter(
    ([a, b]) => visibleSlugs.has(a) && visibleSlugs.has(b)
  ).map(([a, b]) => ({
    url: `${BASE_URL}/compare/${a}-vs-${b}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const vendorPages = getVisibleVendors().map((v) => ({
    url: `${BASE_URL}/vendors/${v.slug}`,
    // The profile's "Related Analysis" box changes when a related question does.
    lastModified: newest(
      questions.filter((q) => q.relatedVendors?.includes(v.slug)).map(questionModified)
    ),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const questionPages = questions.map((q) => ({
    url: `${BASE_URL}/questions/${q.slug}`,
    lastModified: questionModified(q),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...comparisonPages, ...vendorPages, ...questionPages];
}
