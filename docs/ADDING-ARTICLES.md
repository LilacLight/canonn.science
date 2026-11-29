# Adding or editing an article

Each article is one folder in `content/articles/`. The folder name is the article's slug and its URL:
`/<section>/<slug>`.

```
content/articles/my-discovery/
  article.json       metadata (required)
  body.md            the article body, Markdown ... OR
  body.html          ... HTML. Use exactly one of the two.
  media/             images, pdf, mp4/webm, mp3/ogg used only by this article
```

## article.json

```json
{
  "title": "My Discovery",
  "slug": "my-discovery",
  "section": "codex",
  "date": "2026-11-04",
  "author": "Jane Doe",
  "excerpt": "One or two plain-text sentences for the article card.",
  "banner": "media/banner.png",
  "categories": [
    { "category": "Biology & Geology", "subs": ["Surface Biology"] }
  ]
}
```

| Field | Notes |
|---|---|
| `title`, `slug`, `section`, `date` | Required. `slug` must equal the folder name (lowercase, digits, hyphens). `date` is ISO 8601. |
| `excerpt` | Plain text, max 600 characters, no `<` or `>`. If omitted, the start of the body is used. |
| `banner` | Optional. `media/<file>` or `shared-media/<path>`. |
| `categories` | At least one. Names must exist in `content/taxonomy.json`; `subs` may be empty. An article may be in several categories. |
| `categories[].pinned` | Optional `true`. Pins the article to the top of that category and its sub-categories instead of time order. Pinned articles are still newest first among themselves. |
| `linked` | Optional array of article slugs (max 24), e.g. `["other-article"]`. Shown as cards under the article, in the order given. Slugs that don't match an article are silently ignored. |
| `author` | Optional. A plain-text name (max 200 characters each, no `<` or `>`), or an array of up to 8 names for an article with several authors, e.g. `["Delmonte", "Outspan"]`. Shown under the title; each name links to that person's Contributors page. |
| `contributors` | Optional array of up to 60 plain-text names, e.g. `["ByteSturm", "Shoja Kamalu"]`. For people who helped with research but aren't credited as an author. Shown under the byline, each linked to their Contributors page. |
| `modified`, `original_link`, `source` | Optional. |

## Editing an article's metadata from the site

Add `?edit=1` to any article address (for example `https://science.canonn.tech/codex/some-article?edit=1`) to reveal
an **Edit article.json** button. It opens a form to change the title, section, date, author(s), contributors and
excerpt, add or remove categories and sub-categories, pin the article, and link related articles using a search.
Enter several authors or contributors as a comma-separated list; a single author is still saved as a plain string.

- The parameter stays on every link you follow until you remove it from the address.
- Changes that could break links from other pages or sites (a new section, or removing the last article from a
  category or sub-category) are flagged, and you must tick a box to acknowledge them.
- Nothing is saved from the browser. **Submit as GitHub issue** opens a new issue containing the complete
  `article.json`; a maintainer saves it to `content/articles/<slug>/article.json`. The slug cannot be changed here.

## Writing the body

- Reference your own files as `media/<file>`, e.g. `![Scan](media/scan.png)`.
- Files used by more than one article live in `content/shared-media/<year>/<month>/` and are
  referenced as `shared-media/<year>/<month>/<file>`.
- Allowed: normal text formatting, headings, lists, tables, images, links (http, https, mailto),
  and iframes from the hosts in `content-policy.json` (YouTube, Vimeo, Google Docs, Plotly,
  Sketchfab, Yumpu).
- Not allowed (removed or blocked): scripts (unless you opt in, below), styles, forms, inline event handlers, `javascript:`
  and `data:` URLs, other iframes, SVG, unknown file types. See `content-policy.json`.

## Articles that need JavaScript

If an article must run code (for example to call a Canonn API), add `"scripts": true` to `article.json`. Then:

- `<script>`, inline event handlers, `<form>`, `<input>`, `<button>` and `<style>` are kept.
- External scripts must come from a host listed in `scripts.scriptHosts` in `content-policy.json`; `https://` only.
- API calls go to hosts listed in `scripts.apiHosts`. Adding a host is a change to the policy file, which is outside your article
  folder and so needs a maintainer.
- The script runs on the real site, so it is reviewed line by line. Keep it small and readable, with no minified or obfuscated code.
- The PR gets an automatic "scripts enabled" warning and will not merge without a maintainer.

## Check it locally

```
npm run content:check                       # validate every article
npm run content:guard -- --slug my-discovery
npm start                                   # build the content + dev server
```

A pull request runs the same checks, an automated AI review (see `docs/CONTENT-REVIEW.md`), and
needs maintainer approval before merge.
