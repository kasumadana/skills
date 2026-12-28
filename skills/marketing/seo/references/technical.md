# Technical cases

**Many pages from data** (city, integration, comparison): build ten by hand first. Each page needs data or help the others lack; if swapping one word gives you the next page, don't publish. Release in batches, watch how many get indexed, remove the empty ones.

**Structured data:** JSON-LD that matches what is visible. Use types with a live result in [Google's gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery), since types get retired. Validate, then watch Search Console.

**Moving or redesigning:** list all URLs with traffic or links. One permanent redirect each, straight to the closest page, no chains. Keep titles, content and internal links through the move. Launch, crawl the old list, watch errors daily for two weeks. Keep redirects for at least a year.

**Several languages:** one URL per language, `hreflang` both ways including itself, translated by someone who speaks it.

**Script-heavy sites:** compare the served HTML with the rendered page. Links are real `<a href>`. Missing pages return 404.

**Filters and parameters:** decide which combinations deserve a page. Keep the rest out of the index and the crawl.

**Local:** a complete business profile, the same name and address everywhere, real reviews with replies.
