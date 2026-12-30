# Reviews CXO: Content Publishing Guide

How to publish on [reviewscxo.com](https://www.reviewscxo.com). Read this once end to end, then use the checklist at the bottom for every post.

**Key fact:** there is no CMS. Every Q&A post and platform profile is a TypeScript object in this repo. Publishing means editing a file, building, committing and pushing to `main`. Vercel deploys about a minute after the push.

---

## 1. Setup

```bash
git clone https://github.com/MunishGuleria/ReviewCXO.git
cd ReviewCXO
npm install
npm run dev          # http://localhost:3000
```

You need:

- Write access to the GitHub repo.
- Node 20+.
- Python 3 with Pillow (`pip install pillow`), only if you make charts.
- If `npm run build` complains about missing environment variables, get `.env.local` from the site owner. Never commit it.

---

## 2. Where content lives

| What | File | Notes |
|---|---|---|
| Q&A posts | `src/lib/questions.ts` → `QUESTIONS` | Most of the day-to-day work |
| RSS feed | `src/app/rss.xml/route.ts` → `RSS_ITEMS` | Hand-maintained; add each new post at the top |
| Platform profiles | `src/lib/vendors.ts` → `VENDORS` | Includes ASCS scores, ratings and sources |
| Comparison pages | `src/lib/vendors.ts` → `COMPARISON_PAIRS` | One `[a, b]` pair per `/compare/a-vs-b` page |
| Chart images | `public/images/` | Served at `/images/<file>` |
| Chart tools | `scripts/charts/` | Branding and licence metadata |
| Editorial rules | `src/app/about/editorial-policy/page.tsx` | Public policy page |

These update **automatically** from the data, so don't edit them by hand: the sitemap, `llms.txt`, the `/questions` list, the Related Analysis box on vendor pages, and all JSON-LD structured data.

---

## 3. Publishing a Q&A post

### Step 1: Add the entry

Copy the object from [`docs/templates/question.example.ts`](templates/question.example.ts) into `QUESTIONS` in `src/lib/questions.ts`, after the last entry. The list sorts itself by date, so position doesn't matter. Then fill it in using these rules:

| Field | Rule |
|---|---|
| `id` | Next number: `q20`, `q21`, … Never reuse an id. |
| `slug` | Lowercase words joined by hyphens, keyword-first, 5–10 words. **Never change a slug once live:** it's the URL. |
| `title` | The full headline as written by the author. Don't rewrite the author's title for SEO; use `seoTitle` instead. |
| `seoTitle` | Browser-tab and Google title, **at most 60 characters**, main keyword first. Shown as-is, with no site suffix. |
| `question` | 2–4 sentences framing the buyer's question. Shown at the top of the page. |
| `excerpt` | Meta description and card text, **140–160 characters**, with a plain answer-first statement. |
| `author` / `source` / `sourceUrl` | Normally `"Reviews CXO Research"` / `"Reviews CXO"` / `"/about/methodology"`. |
| `publishedAt` | `YYYY-MM-DD`. **The actual day you publish**, not the date of the news. Don't backdate. |
| `category` | One of `QUESTION_CATEGORIES` at the bottom of `questions.ts`. |
| `tags` | 5–8 entity tags (vendor, product, concept). End with `"ASCS Framework"` if the post uses it. |
| `status` | `"published"`, or `"draft"` to keep it off the site. |
| `trending` | `true` for the newest 2–3 posts; set the oldest back to `false` (or remove the field). |
| `answer` | The article body. Syntax is in Step 2. |
| `findings` | 4–6 one-sentence takeaways. They render as the "Key Findings" box. |
| `sources` | `{ title, url }` list of primary sources. Every number in the article should trace back to one. |
| `relatedVendors` | Vendor slugs from `vendors.ts` (for example `"microsoft-copilot"`). The post then appears on those profile pages. |
| `image` | Optional chart (Step 3). |

### Step 2: Format the answer body

`answer` is a template literal (backticks). Separate blocks with **one blank line**. The renderer supports only this:

```text
## Section heading

### Sub-heading

A normal paragraph with **bold** and *italic* text.

- Bullet one
- Bullet two

1. Numbered step
2. Next step

*(A boxed note, for example a scope or disclosure note.)*

*Correction (January 5, 2027): what changed and why.*
```

Hard rules:

- **No backticks (`) and no `${`** inside the answer: they break the file.
- No markdown links, tables or images inside `answer`. Put links in `sources`.
- Don't add a "Key Findings" or "Sources" section to the body. Use the `findings` and `sources` fields.
- To correct a live post, edit the text and add a `*Correction (Month D, YYYY): …*` line. The Article schema reads that date as `dateModified`. **Don't change `publishedAt`.**

Recommended structure (it works for Google and for AI answer engines):

1. **First paragraph:** answer the question directly in 2–3 sentences. Someone who reads only this should get the answer.
2. `## What happened` / `## What changed`: facts, dates and numbers, each traceable to `sources`.
3. `## What it means for enterprise buyers`: the analysis.
4. `## How it maps to ASCS`: which dimensions are affected, if relevant.
5. `## What to do now`: a numbered action list.
6. Optionally `## FAQ` with `### Question?` sub-headings and short answers. These get picked up as quotable answers.

### Step 3: Add a chart (optional, recommended)

- Use **original charts only**: our own data visualisations. No screenshots of other sites, no vendor logos, no stock or AI-generated illustrations of real products or people.
- Size: **1600×900 WebP**. Name the file after the slug: `public/images/<slug>.webp`.
- Make it with `scripts/charts/chart_template.py` (see [`scripts/charts/README.md`](../scripts/charts/README.md)). That writes the "REVIEWS CXO" wordmark and the CC BY 4.0 licence metadata into the file.
- Don't print future dates in the chart (they go stale), and don't print the source URL in the chart either.
- Fill in the `image` field:
  - `alt`: one sentence saying what the chart shows *and* its conclusion, so it works for screen readers and search.
  - `caption`: what the data is based on.

The page automatically adds the credit line ("Chart: Reviews CXO, free to reuse under CC BY 4.0 …").

### Step 4: Add the RSS item

At the **top** of `RSS_ITEMS` in `src/app/rss.xml/route.ts`:

```xml
<item>
  <title>SEO TITLE HERE</title>
  <link>${SITE.url}/questions/YOUR-SLUG</link>
  <description>EXCERPT HERE</description>
  <pubDate>Wed, 30 Dec 2026 00:00:00 GMT</pubDate>
  <guid>${SITE.url}/questions/YOUR-SLUG</guid>
</item>
```

Escape `&` as `&amp;` in the title and description. The weekday must match the date.

### Step 5: Check, then publish (Section 6)

---

## 4. Editorial and legal rules (non-negotiable)

- **Original writing only.** Don't copy sentences from news articles or vendor pages. Paraphrase, add analysis, and cite. Run a plagiarism check on anything supplied by a third party.
- **Facts need primary sources.** Prefer the vendor's own docs, filings or official announcements over news coverage. Quote numbers exactly as the source states them.
- **No invented quotes, customers, statistics or "studies".** If something isn't confirmed, say it isn't confirmed.
- **Neutral, plain tone.** Avoid hype and AI-sounding filler ("in today's rapidly evolving landscape", "game-changer", "delve", "seamless", "unlock"). Write short, specific sentences.
- **Fair to vendors.** Criticism must be evidence-based. Name the limitation and the source.
- **Disclosures.** If Reviews CXO or Zoxima has any relationship with a company in the post, say so in a `*( … )*` note.
- **Customer ratings** on vendor pages use only G2, Capterra, Gartner Peer Insights and TrustRadius, as a simple average (see `RATING_SOURCES` in `vendors.ts` and the methodology page). Never add review or star markup from other sites.
- **Images:** our own charts only (Section 3, Step 3).

---

## 5. Adding or updating a platform profile

Edit `VENDORS` in `src/lib/vendors.ts`. Copy an existing complete entry (for example `oracle`) and replace every value.

- `slug` becomes `/vendors/<slug>`. Never change it once live.
- `ascsScores`: 12 dimension scores, 0–10. `ascsComposite` **must equal** `computeAscsComposite(ascsScores)`; the weights are in that function.
- `ascsEvidence`: an evidence class for each dimension (`documented`, `observed`, `inferred`, …). Be honest; `inferred` is fine.
- `customerSentiment.aggregateRatings`: one row per rating platform, with the real rating and review count as of today. Use `excludeFromAverage: true` for context-only rows.
- `evidenceSources`: a real URL for every claim.
- `hidden: true` keeps a draft profile off public pages while you research it.
- New comparison page: add `["slug-a", "slug-b"]` to `COMPARISON_PAIRS`.

---

## 6. Check and publish

```bash
npx tsc --noEmit -p .      # type check: must print nothing
npm run build              # must finish without errors
npm run start              # open http://localhost:3000/questions/<slug>
```

On the local page, check:

- The title, date, Key Findings box, sources and chart all display.
- The tab title is your `seoTitle`.
- The post is first on `/questions` and appears on the related vendor pages.

Then:

```bash
git add src/lib/questions.ts src/app/rss.xml/route.ts public/images/<slug>.webp
git commit -m "Add Q&A: <short title>"
git push origin main
```

**Pushing to `main` deploys to production** through Vercel's GitHub connection. When the deployment is live, Vercel reports it to GitHub. That starts `.github/workflows/deploy-and-indexnow.yml`, which sends only the URLs that changed to IndexNow (Bing and partners). Pushes that change only docs or scripts submit nothing. Sitemap `lastmod` dates come from `publishedAt` and the `*Correction (…)*` lines, so get those right.

After about 2 minutes, check:

- `https://www.reviewscxo.com/questions/<slug>` loads.
- The post appears in `/rss.xml` and `/sitemap.xml`.
- Optionally, run the page through Google's [Rich Results Test](https://search.google.com/test/rich-results); it should show Q&A, Article and Breadcrumb.
- Optionally, request indexing for the URL in Google Search Console.

---

## 7. Per-post checklist

- [ ] The topic fits the site: enterprise AI, CRM, ERP, governance or pricing, for CIO/CTO buyers
- [ ] Plagiarism check is clean; tone is plain, with no hype
- [ ] Every figure and date checks out against a primary source listed in `sources`
- [ ] `id` is the next free number; `slug` is final
- [ ] `seoTitle` is 60 characters or fewer; `excerpt` is 140–160 characters
- [ ] `publishedAt` is today's date
- [ ] The first paragraph answers the question directly
- [ ] There are 4–6 `findings`, and `relatedVendors` is set
- [ ] There are no backticks and no `${` in `answer`
- [ ] The chart is ours: 1600×900 WebP named after the slug, with alt text and a caption
- [ ] The RSS item is added at the top with the correct weekday
- [ ] `trending` is updated
- [ ] `tsc` and `build` pass, and the page has been checked locally
- [ ] Pushed, then checked live
