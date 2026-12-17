"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Question } from "@/lib/questions";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TagList } from "@/components/ui/TagList";

type SortOption = "newest" | "trending" | "oldest" | "title";

const PAGE_SIZE = 6;

interface QuestionsExplorerProps {
  questions: Question[];
}

/** Interactive Q&A list with category filters, sorting (newest/trending/oldest/title), and pagination. */
export function QuestionsExplorer({ questions }: QuestionsExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(questions.map((q) => q.category)));
    return ["All", ...unique];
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

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedQuestions = filteredAndSorted.slice(startIndex, startIndex + PAGE_SIZE);

  function handleCategoryChange(cat: string) {
    setSelectedCategory(cat);
    setCurrentPage(1);
  }

  function handleSortChange(value: SortOption) {
    setSortBy(value);
    setCurrentPage(1);
  }

  return (
    <div className="space-y-6">
      {/* Filter & Sort Controls */}
      <div className="rounded-xl border border-border bg-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-muted">
            Showing{" "}
            <span className="font-bold text-foreground">
              {filteredAndSorted.length === 0 ? 0 : startIndex + 1}–
              {Math.min(startIndex + PAGE_SIZE, filteredAndSorted.length)}
            </span>{" "}
            of <span className="font-bold text-foreground">{filteredAndSorted.length}</span> analyses
          </p>

          <div className="flex items-center gap-2">
            <label htmlFor="questions-sort" className="text-xs font-semibold text-muted">
              Sort by:
            </label>
            <select
              id="questions-sort"
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
              className="rounded-lg border border-border bg-surface-alt px-3 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              <option value="newest">Newest First</option>
              <option value="trending">Trending &amp; Featured</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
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
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {paginatedQuestions.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface p-12 text-center">
            <p className="text-muted text-sm">No published questions in this category yet.</p>
          </div>
        ) : (
          paginatedQuestions.map((q) => (
            <article
              key={q.id}
              className="group rounded-xl border border-border bg-surface p-5 transition-all hover:border-primary/40 hover:shadow-sm"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge variant="category">{q.category}</StatusBadge>
                  {q.trending && (
                    <span className="rounded-full border border-warning/30 bg-warning/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-warning">
                      Trending
                    </span>
                  )}
                  <TagList tags={q.tags} maxVisible={3} />
                </div>

                <h2 className="text-lg font-black text-foreground group-hover:text-primary transition-colors leading-snug">
                  {q.title}
                </h2>

                <p className="text-sm text-muted leading-relaxed line-clamp-2">{q.excerpt}</p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                  <span>
                    Asked by <span className="font-semibold text-foreground">{q.author}</span>
                  </span>
                  <span>
                    Source: <span className="font-semibold text-foreground">{q.source}</span>
                  </span>
                  <time dateTime={q.publishedAt}>
                    {new Date(q.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/questions/${q.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-alt px-4 py-2 text-xs font-bold text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    Read Analysis
                    <span className="text-muted">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Questions pagination"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-border bg-surface-alt px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-primary/40 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => {
              const active = page === safePage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  aria-current={active ? "page" : undefined}
                  className={`h-8 min-w-8 rounded-lg border px-2.5 text-xs font-bold transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface-alt text-foreground hover:border-primary/40"
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-border bg-surface-alt px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-primary/40 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </nav>
      )}
    </div>
  );
}
