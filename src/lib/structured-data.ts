import { SITE } from "@/lib/site";

// Shared schema.org builders. Keep values factual: Google's structured-data
// policies require markup to describe what is visible on the page.

export const ORGANIZATION_ID = `${SITE.url}/#organization`;

export const PUBLISHER = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE.name,
  url: SITE.url,
  logo: {
    "@type": "ImageObject",
    url: `${SITE.url}${SITE.ogImage}`,
  },
} as const;

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return path === "/" ? SITE.url : `${SITE.url}${path}`;
}

export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList starting at Home. Pass the trail below Home, ending with the current page. */
export function breadcrumbSchema(trail: Crumb[]) {
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** Charts are CC BY 4.0: free reuse with credit and a link back (earns attribution links). */
export const IMAGE_LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/";
/** Our page explaining how to credit (Google Images "Licensable" badge -> "Get this image"). */
export const IMAGE_USE_PAGE_URL = `${SITE.url}/about/editorial-policy#image-use`;

/** ImageObject for a chart or graphic created by Reviews CXO. */
export function ownImageSchema(image: { src: string; alt: string; caption?: string }, year: number) {
  return {
    "@type": "ImageObject",
    contentUrl: absoluteUrl(image.src),
    url: absoluteUrl(image.src),
    name: image.alt,
    ...(image.caption ? { caption: image.caption } : {}),
    creator: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE.name },
    creditText: SITE.name,
    copyrightNotice: `© ${year} ${SITE.name}. Licensed under CC BY 4.0.`,
    license: IMAGE_LICENSE_URL,
    acquireLicensePage: IMAGE_USE_PAGE_URL,
  };
}

/** Latest "*Correction (Month D, YYYY)" date in an answer body, as YYYY-MM-DD. */
export function latestCorrectionDate(body: string): string | null {
  let latest: string | null = null;
  for (const m of body.matchAll(/\*Correction \(([A-Z][a-z]+ \d{1,2}, \d{4})\)/g)) {
    const d = new Date(`${m[1]} 00:00:00 UTC`);
    if (Number.isNaN(d.getTime())) continue;
    const iso = d.toISOString().slice(0, 10);
    if (!latest || iso > latest) latest = iso;
  }
  return latest;
}
