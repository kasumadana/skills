---
name: seo-audit
description: >-
  Audit a site or page for search visibility: crawling, indexing, titles and
  metadata, structure, internal links, structured data, speed and search
  intent, with fixes ranked by impact and effort. Use when the user asks for
  an SEO audit, why a page does not rank or get indexed, technical SEO, meta
  tags, sitemaps, or Core Web Vitals.
license: MIT
---

# SEO audit

Fix what stops pages being found before polishing what helps them rank.

## Inputs

Site URL or the repo, target pages, target audience and country. Read
`.agents/product.md` if present. Note which tools you can actually use
(fetch, browser, Lighthouse or PageSpeed, Search Console data from the user).

## Check, in order

1. **Crawl:** `robots.txt` allows important paths; an XML sitemap exists,
   lists canonical URLs only and is referenced from robots; pages return 200;
   no redirect chains.
2. **Index:** no stray `noindex`; one canonical per page; duplicates
   (http/https, www, trailing slash, parameters) resolve to one URL.
3. **Page basics:** unique `<title>` (~50-60 chars) and meta description
   (~120-155 chars) per page; one `<h1>`; logical heading order; descriptive
   URLs; `lang` attribute; image `alt` text.
4. **Links:** every important page is reachable within 3 clicks; descriptive
   anchor text; no broken internal links.
5. **Structured data:** JSON-LD that matches visible content (Organization,
   Product, Article, FAQ, Breadcrumb as relevant). Validate it.
6. **Speed:** Core Web Vitals (LCP, INP, CLS) from field data if available,
   lab data otherwise. Big images, render-blocking scripts, layout shift.
7. **Intent:** does each target page answer what the searcher wants, better
   than what ranks today? Thin or duplicate pages get merged or improved.
8. **Social:** Open Graph and Twitter card tags for shared links.

In Next.js, prefer the Metadata API, `app/sitemap.ts` and `app/robots.ts`
over hand-written tags.

## Output

A table sorted by impact then effort:
`priority | issue | page(s) | evidence | fix`.
Then: checks you could not run (marked NOT VERIFIED) and what data would
let you run them. Do not promise rankings or traffic numbers.
