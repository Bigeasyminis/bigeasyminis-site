# Big Easy Minis V97 — Structured Data Pass 1

This package adds the first real structured data layer to the V97 modular build.

## Created Data Files

- `assets/data/guides/guides.json` — extracted technical guide articles (46 items)
- `assets/data/search/search-index.json` — first search metadata index
- `assets/data/search/tag-index.json` — tag-to-guide mapping
- `assets/data/models/models.json` — seeded model/diagram identification data
- `assets/data/troubleshooting/troubleshooting-seed.json` — seeded troubleshooting structure
- `assets/data/compatibility/compatibility-seed.json` — seeded compatibility structure
- `assets/data/manifest.json` — extraction summary

## Important

This pass does not delete or rewrite the visible V97 site content. The existing `index.html` remains the user-facing site. The new JSON files are the start of the underlying knowledge/search/AI data layer.

## Next Pass

The next engineering pass should start converting visible guide rendering/search to consume these JSON files, then expand the troubleshooting and compatibility seed files into full diagnostic data.


## Structured Data Pass 2
Added CT70 raw-note extraction into active structured data: workshop notes, restoration references, expanded troubleshooting trees, compatibility tables, relationship graph, and enhanced search/tag indexes. No visible V97 content was intentionally deleted.
