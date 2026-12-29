"use client";

import { useState } from "react";

interface EmbedChartCodeProps {
  pageUrl: string;
  imageUrl: string;
  alt: string;
}

const escapeAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Ready-to-paste embed code: the chart links back to the original article. */
export function EmbedChartCode({ pageUrl, imageUrl, alt }: EmbedChartCodeProps) {
  const [copied, setCopied] = useState(false);
  const code =
    `<a href="${pageUrl}"><img src="${imageUrl}" alt="${escapeAttr(alt)}" style="max-width:100%;height:auto" /></a>\n` +
    `<p>Source: <a href="${pageUrl}">Reviews CXO</a> (CC BY 4.0)</p>`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <details className="group border-t border-border/60 px-4 py-2.5 text-[11px] text-muted">
      <summary className="cursor-pointer select-none font-semibold text-primary hover:underline">
        Embed this chart
      </summary>
      <div className="mt-2 space-y-2">
        <textarea
          readOnly
          value={code}
          rows={3}
          onFocus={(e) => e.currentTarget.select()}
          aria-label="Embed code for this chart"
          className="w-full resize-none rounded-lg border border-border bg-surface-alt p-2 font-mono text-[11px] text-foreground"
        />
        <button
          type="button"
          onClick={copy}
          className="rounded-md border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary hover:bg-primary/15"
        >
          {copied ? "Copied" : "Copy code"}
        </button>
      </div>
    </details>
  );
}
