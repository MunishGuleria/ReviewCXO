"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnalysisIcon, IconTile } from "@/components/ui/SectionIcons";
import type { Question } from "@/lib/questions";

type SortOption = "newest" | "trending" | "oldest" | "title";

interface VendorRelatedQuestionsProps {
  questions: Question[];
}

/** Fixed-height scrollable FAQ box showing ~4 cards at a time with sort and category filters. */
export function VendorRelatedQuestions({ questions }: VendorRelatedQuestionsProps) {
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(questions.map((q) => q.category)));
    return unique.length > 1 ? ["All", ...unique] : [];
  }, [questions]);

  const filteredAndSorted = useMemo(() => {
    const filtered =
      selectedCategory === "All"
        ? questions
        : questions.filter((q) => q.category === selectedCategory);

    return [...filtered].sort((a, b) => {
      if (sortBy === "trending") {
        const trendDiff = (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
        if (trendDiff !== 0) return trendDiff;
        const depthDiff =
          (b.sources?.length || 0) +
          (b.findings?.length || 0) -
          ((a.sources?.length || 0) + (a.findings?.length || 0));
        if (depthDiff !== 0) return depthDiff;
      }
      if (sortBy === "oldest") {
        return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      }
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });
  }, [questions, selectedCategory, sortBy]);

  if (questions.length === 0) return null;

  return (
    <section className="w-full pb-12 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col gap-4 border-b border-border pb-4 mb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                Research Archive ({filteredAndSorted.length})
              </span>
              <h2 className="text-xl font-black text-foreground mt-1 flex items-center gap-2">
                <IconTile>
                  <AnalysisIcon />
                </IconTile>
                Related Analysis &amp; FAQs
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="faq-sort" className="text-[11px] font-semibold text-muted">
                Sort:
              </label>
              <select
                id="faq-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-lg border border-border bg-surface-alt px-2.5 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                <option value="newest">Newest First</option>
                <option value="trending">Trending &amp; Featured</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title (A–Z)</option>
              </select>
            </div>
          </div>

          {categories.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-1.5">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      active
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-surface-alt/50 text-muted hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}

          <div className="max-h-[380px] overflow-y-auto pr-1.5">
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredAndSorted.map((q) => (
                <Link
                  key={q.id}
                  href={`/questions/${q.slug}`}
                  className="group rounded-xl border border-border bg-surface-alt/40 p-4 transition-all hover:border-primary/40 hover:bg-surface"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                      {q.category}
                    </span>
                    <time dateTime={q.publishedAt} className="text-[11px] text-muted">
                      {q.publishedAt}
                    </time>
                  </div>
                  <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {q.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-muted line-clamp-2">{q.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>

          {filteredAndSorted.length > 4 && (
            <p className="mt-3 text-right text-[11px] text-muted">
              Scroll inside box to view all {filteredAndSorted.length} related analyses
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
