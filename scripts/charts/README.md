# Chart tools

These scripts make Q&A chart images in the Reviews CXO house style.

| File | Purpose |
|---|---|
| `chart_template.py` | Bar-chart template. Edit the CONFIG block, then run it. |
| `xmp_meta.py` | Embeds the credit, the CC BY 4.0 licence and the article link in the image file. |

## Use

```bash
pip install pillow
python scripts/charts/chart_template.py
```

This writes two files:

- `public/images/<SLUG>.webp`: 1600×900 WebP, quality 88, with the licence metadata. Commit this file.
- `scripts/charts/<SLUG>-preview.png`: a preview for checking the chart. Delete it; don't commit it.

## House rules

- **Our own data visualisations only.** No logos, screenshots, stock images, or AI illustrations of real products or people.
- **Title states the finding**, not just the topic. For example: "29.3% of runs continued past a warning".
- **Text on the image:** no future dates (they go stale) and no source URL. The page adds the credit line under the chart.
- Keep the "REVIEWS CXO" wordmark at the bottom right.
- **Colours:** ink `#1F2D45` on paper `#F7F6F2`, with one accent for the bar that matters: `#C2410C` (risk) or `#2E7D4F` (good).
- **Numbers:** every number must match the article and its sources exactly.
- **New layouts:** for a grid, timeline or comparison, keep `header()`, `footer()` and `save()` and replace `draw_bars()`.

Charts are licensed CC BY 4.0, so others can reuse them with credit and a link back, which earns backlinks. See `/about/editorial-policy#image-use`.
