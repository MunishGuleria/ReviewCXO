import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResearchLayout } from "@/components/layout/ResearchLayout";
import { getQuestionBySlug, getPublishedQuestions } from "@/lib/questions";
import { getVisibleVendors } from "@/lib/vendors";
import { DisclosureBanner } from "@/components/ui/DisclosureBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { EmbedChartCode } from "@/components/ui/EmbedChartCode";
import { AnalysisIcon, FindingsIcon, IconTile } from "@/components/ui/SectionIcons";
import { SITE } from "@/lib/site";
import { PUBLISHER, ORGANIZATION_ID, breadcrumbSchema, ownImageSchema, latestCorrectionDate } from "@/lib/structured-data";
import Link from "next/link";
import type { ReactNode } from "react";

function renderInlineFormatting(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*")) {
      return (
        <em key={idx} className="italic text-muted">
          {token.slice(1, -1)}
        </em>
      );
    }
    return token;
  });
}

function splitAnswerBlocks(answer: string): string[] {
  const rawBlocks = answer.split("\n\n");
  const blocks: string[] = [];

  for (const raw of rawBlocks) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const lines = trimmed.split("\n");
    if ((lines[0].startsWith("## ") || lines[0].startsWith("### ")) && lines.length > 1) {
      blocks.push(lines[0]);
      const rest = lines.slice(1).join("\n").trim();
      if (rest) blocks.push(rest);
      continue;
    }
    const firstListIdx = lines.findIndex((l) => l.startsWith("- ") || /^\d+\.\s/.test(l));
    if (firstListIdx > 0) {
      const intro = lines.slice(0, firstListIdx).join("\n").trim();
      const listPart = lines.slice(firstListIdx).join("\n").trim();
      if (intro) blocks.push(intro);
      if (listPart) blocks.push(listPart);
      continue;
    }
    blocks.push(trimmed);
  }

  return blocks;
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedQuestions().map((q) => ({ slug: q.slug }));
}

function toShortTitle(text: string, maxLen = 46): string {
  if (text.length <= maxLen) return text;
  const cut = text.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 20 ? cut.slice(0, lastSpace) : cut).replace(/[?,.:;—-]+$/, "")}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);
  if (!question) return {};

  return {
    title: question.seoTitle ? { absolute: question.seoTitle } : toShortTitle(question.title),
    description: question.excerpt,
    alternates: { canonical: `${SITE.url}/questions/${question.slug}` },
    openGraph: {
      title: question.title,
      description: question.excerpt,
      url: `${SITE.url}/questions/${question.slug}`,
      type: "article",
      publishedTime: question.publishedAt,
      authors: [question.author],
      ...(question.image
        ? { images: [{ url: `${SITE.url}${question.image.src}`, alt: question.image.alt }] }
        : {}),
    },
  };
}

export default async function QuestionPage({ params }: Props) {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);
  if (!question) notFound();

  const relatedVendors = (question.relatedVendors || [])
    .map((vSlug) => getVisibleVendors().find((v) => v.slug === vSlug))
    .filter(Boolean);

  const isoPublishedAt = question.publishedAt.includes("T")
    ? question.publishedAt
    : `${question.publishedAt}T00:00:00Z`;

  const plainAnswerText = question.answer
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*(?:[-*]|\d+\.)\s+/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

  const qaSchema = {
    "@context": "https://schema.org",
    "@type": "QAPage",
    mainEntity: {
      "@type": "Question",
      name: question.title,
      text: question.question,
      answerCount: 1,
      dateCreated: isoPublishedAt,
      author: {
        "@type": "Organization",
        name: question.author,
        url: SITE.url,
      },
      acceptedAnswer: {
        "@type": "Answer",
        text: plainAnswerText,
        dateCreated: isoPublishedAt,
        url: `${SITE.url}/questions/${question.slug}`,
        upvoteCount: 0,
        author: {
          "@type": "Organization",
          name: SITE.name,
          url: SITE.url,
        },
      },
    },
  };

  const pageUrl = `${SITE.url}/questions/${question.slug}`;
  const isoModifiedAt = latestCorrectionDate(question.answer) ?? question.publishedAt;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    headline: question.seoTitle ?? toShortTitle(question.title, 110),
    description: question.excerpt,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    datePublished: isoPublishedAt,
    dateModified: isoModifiedAt.includes("T") ? isoModifiedAt : `${isoModifiedAt}T00:00:00Z`,
    articleSection: question.category,
    keywords: question.tags.join(", "),
    inLanguage: "en-US",
    image: question.image
      ? ownImageSchema(question.image, Number(question.publishedAt.slice(0, 4)))
      : `${SITE.url}${SITE.ogImage}`,
    author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: question.author, url: SITE.url },
    publisher: PUBLISHER,
  };
  const breadcrumbs = breadcrumbSchema([
    { name: "Questions", path: "/questions" },
    { name: question.seoTitle ?? toShortTitle(question.title, 70), path: `/questions/${question.slug}` },
  ]);

  return (
    <>
      <JsonLd data={[qaSchema, articleSchema, breadcrumbs]} />
      <ResearchLayout
        badge="Community Question"
        title={question.title}
        description={question.excerpt}
        backHref="/questions"
      backLabel="All Questions"
    >
      <div className="space-y-8">
        <DisclosureBanner />

        {question.image && (
          <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            <img
              src={question.image.src}
              alt={question.image.alt}
              className="w-full h-auto object-cover"
              loading="eager"
            />
            <figcaption className="border-t border-border/60 px-4 py-2.5 text-[11px] text-muted">
              {question.image.caption && <span className="block">{question.image.caption}</span>}
              <span className="mt-1 block">
                Chart: Reviews CXO, free to reuse under CC BY 4.0 with credit and a link to this page.{" "}
                <Link href="/about/editorial-policy#image-use" className="font-semibold text-primary hover:underline">
                  How to credit
                </Link>
              </span>
            </figcaption>
            <EmbedChartCode
              pageUrl={`${SITE.url}/questions/${question.slug}`}
              imageUrl={`${SITE.url}${question.image.src}`}
              alt={question.image.alt}
            />
          </figure>
        )}

        <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-[10px] font-bold text-primary">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
              </svg>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">The Question</span>
            <div className="h-px flex-1 bg-border/60" />
          </div>

          <blockquote className="relative border-l-2 border-primary/30 pl-4 py-1">
            <p className="text-sm text-foreground/80 leading-relaxed italic">
              &ldquo;{question.question}&rdquo;
            </p>
          </blockquote>

          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {question.author}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {question.source}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <time dateTime={question.publishedAt}>
                {new Date(question.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </span>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <IconTile>
              <AnalysisIcon />
            </IconTile>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Reviews CXO Analysis</span>
            <div className="h-px flex-1 bg-primary/10" />
          </div>

          <div className="space-y-5">
            {splitAnswerBlocks(question.answer).map((paragraph, i) => {
              if (paragraph.startsWith("## ")) {
                return (
                  <div key={i} className="pt-4 first:pt-0 border-b border-border/60 pb-2.5">
                    <h2 className="text-lg font-black text-foreground tracking-tight flex items-center gap-2">
                      {/^key findings$/i.test(paragraph.slice(3).trim()) && (
                        <FindingsIcon className="h-5 w-5 shrink-0 text-success" />
                      )}
                      {paragraph.replace("## ", "")}
                    </h2>
                  </div>
                );
              }
              if (paragraph.startsWith("### ")) {
                return (
                  <h3 key={i} className="text-sm sm:text-base font-bold text-foreground pt-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{paragraph.replace("### ", "")}</span>
                  </h3>
                );
              }
              if (paragraph.startsWith("- ")) {
                return (
                  <ul key={i} className="space-y-2.5 my-2 rounded-xl border border-border/60 bg-surface-alt/30 p-4">
                    {paragraph.split("\n").map((item, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-foreground/80 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                        <span>{renderInlineFormatting(item.replace(/^- /, ""))}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              if (paragraph.match(/^\d+\.\s/)) {
                return (
                  <ol key={i} className="space-y-3 my-2 rounded-xl border border-border/60 bg-surface-alt/30 p-4">
                    {paragraph.split("\n").map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-foreground/80 leading-relaxed">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[11px] font-bold text-primary">
                          {j + 1}
                        </span>
                        <span>{renderInlineFormatting(item.replace(/^\d+\.\s/, ""))}</span>
                      </li>
                    ))}
                  </ol>
                );
              }
              if (paragraph.startsWith("*(") && paragraph.endsWith(")*")) {
                return (
                  <p key={i} className="rounded-lg border border-border/70 bg-surface-alt/40 px-3.5 py-2.5 text-xs italic text-muted leading-relaxed">
                    {paragraph.slice(1, -1)}
                  </p>
                );
              }
              if (paragraph.startsWith("**") && paragraph.endsWith("**") && !paragraph.slice(2, -2).includes("**")) {
                return (
                  <p key={i} className="text-sm font-bold text-foreground my-2">
                    {paragraph.slice(2, -2)}
                  </p>
                );
              }
              return (
                <p key={i} className="text-sm sm:text-[15px] text-foreground/80 leading-relaxed">
                  {renderInlineFormatting(paragraph)}
                </p>
              );
            })}
          </div>
        </section>

        {question.findings && question.findings.length > 0 && (
          <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <IconTile tone="success">
                <FindingsIcon />
              </IconTile>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Key Findings</span>
              <div className="h-px flex-1 bg-border/60" />
            </div>
            <ul className="space-y-3">
              {question.findings.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[13px] text-foreground/70 leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {question.sources && question.sources.length > 0 && (
          <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-[10px] font-bold text-primary">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Sources & Evidence</span>
              <div className="h-px flex-1 bg-border/60" />
            </div>
            <ul className="space-y-2.5">
              {question.sources.map((s, i) => (
                <li key={i}>
                  {s.url.startsWith("/") ? (
                    <Link href={s.url} className="group flex items-center gap-2 text-[13px] text-foreground/70 hover:text-primary transition-colors">
                      <svg className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                      <span className="font-medium">{s.title}</span>
                    </Link>
                  ) : (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-[13px] text-foreground/70 hover:text-primary transition-colors">
                      <svg className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                      <span className="font-medium">{s.title}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {relatedVendors.length > 0 && (
          <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-[10px] font-bold text-primary">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
                </svg>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Related Platforms</span>
              <div className="h-px flex-1 bg-border/60" />
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedVendors.map((v) => (
                <Link
                  key={v!.slug}
                  href={`/vendors/${v!.slug}`}
                  className="group flex items-center gap-1.5 rounded-lg border border-border bg-surface-alt px-3 py-2 text-xs font-bold text-foreground hover:border-primary/40 hover:text-primary transition-all"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                  {v!.name}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </ResearchLayout>
    </>
  );
}
