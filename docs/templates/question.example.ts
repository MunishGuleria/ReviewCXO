/**
 * TEMPLATE: a new Q&A post for src/lib/questions.ts.
 *
 * Copy the object below (from the opening { to the closing },) into the
 * QUESTIONS array in src/lib/questions.ts and replace every value.
 * Rules for each field: docs/CONTENT-GUIDE.md, section 3.
 *
 * This file is type-checked (npx tsc) but not used by the site.
 */
import type { Question } from "@/lib/questions";

export const EXAMPLE_QUESTION: Question = {
  id: "q20", // next free number
  slug: "vendor-product-change-what-it-means-for-enterprise-buyers", // permanent URL
  title: "Full Headline As Written by the Author: Does It End With a Question?",
  seoTitle: "Main Keyword First: Short Title Under 60 Characters", // <= 60 chars
  question:
    "Two to four sentences framing the buyer's question: what changed, who it affects, and what an enterprise CIO or CTO needs to decide.",
  author: "Reviews CXO Research",
  source: "Reviews CXO",
  sourceUrl: "/about/methodology",
  publishedAt: "2026-12-31", // the actual day you publish (YYYY-MM-DD)
  excerpt:
    "Answer-first summary in 140 to 160 characters. Used as the meta description and on the Q&A card, so state the key fact plainly.",
  category: "AI Governance", // one of QUESTION_CATEGORIES
  tags: ["Vendor Name", "Product Name", "Concept One", "Concept Two", "ASCS Framework"],
  status: "published", // or "draft"
  trending: true,
  image: {
    src: "/images/vendor-product-change-what-it-means-for-enterprise-buyers.webp",
    alt: "What the chart shows and its conclusion, in one sentence, for screen readers and search.",
    caption: "Based on <primary source>. Any scope note, such as regions or editions excluded.",
  },
  answer: `Direct answer in two or three sentences. Someone who reads only this paragraph should know what happened and what to do about it.

## What changed

Facts, dates and numbers, each traceable to an entry in sources. Use **bold** for the one number that matters.

- Fact one, with the date
- Fact two, with the figure exactly as the source states it

## What it means for enterprise buyers

Analysis paragraph: cost, risk, compliance, architecture. Be specific about who is affected and who is not.

### Sub-point worth its own heading

Short paragraph.

## How it maps to ASCS

Which ASCS dimensions this affects and why (for example Security & Governance, Pricing Transparency).

## What to do now

1. First action, with the owner (for example the AI Administrator)
2. Second action
3. Third action

## FAQ

### A question buyers actually search for?

A two or three sentence answer that can be quoted on its own.

*(Disclosure or scope note, if needed.)*`,
  findings: [
    "One-sentence takeaway with the key number or date.",
    "One-sentence takeaway about who is affected.",
    "One-sentence takeaway about cost or compliance impact.",
    "One-sentence takeaway about the recommended action.",
  ],
  sources: [
    { title: "Vendor documentation page title", url: "https://example.com/official-doc" },
    { title: "Official announcement or filing", url: "https://example.com/announcement" },
  ],
  relatedVendors: ["microsoft-copilot"], // slugs from src/lib/vendors.ts
};
