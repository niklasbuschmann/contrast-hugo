# Contrast for Hugo

A minimal blog theme ported from [Contrast for Jekyll](https://github.com/niklasbuschmann/contrast). Requires Hugo 0.166.0 or later, Git, and Go.

## Installation

From your Hugo site's Git repository, install the theme as a submodule:

```sh
git submodule add https://github.com/niklasbuschmann/contrast-hugo.git themes/contrast-hugo
```

Set `theme: contrast-hugo` in `hugo.yaml`. The default home page lists posts in an archive and uses the unframed stylesheet. To update the theme later, run `git submodule update --remote themes/contrast-hugo` and commit the updated submodule pointer.

## Configuration

```yaml
theme: contrast-hugo
params:
  excerpts: false       # true for post summaries on list pages
  show_frame: false     # add a frame on wide screens
  show_minimal: false   # use the minimal header and footer
  date_format: "January 02, 2006"

menus:
  main:
    - {name: Home, pageRef: /, weight: 1}
    - {name: About, pageRef: /about, weight: 2}
  social:
    - {name: Mail, url: 'mailto:me@example.org', identifier: envelope, weight: 1}
    - {name: GitHub, url: 'https://github.com/', identifier: github, weight: 2}
    - {name: Subscribe, url: /index.xml, identifier: rss, weight: 3}
```

Menu identifiers select Font Awesome Free icons. Hugo downloads the version pinned in the theme’s `hugo.toml` on the first build and caches it for later builds. The theme embeds selected SVGs directly in the HTML. Entries without a matching icon display their name. [Font Awesome license](LICENSE-fontawesome.txt)

RSS feeds include each post’s full HTML, even with `params.excerpts` enabled. The home feed is `/index.xml` by default. Hugo’s `outputFormats.RSS.baseName` and `services.rss.limit` settings still apply.

The home page, archive, and full-text search use Hugo's main sections. Set `params.mainSections` to choose them explicitly. Search includes titles, body text, tags, and categories. Set `params.searchIndex` for a custom index filename in each language's publish directory. The upstream search script caches the index in `localStorage.posts`.

Set `hero` in front matter to display an illustration next to a page's title and description. The theme includes `about.svg` and `library.svg`. If you mount the theme's stylesheets, fonts, JavaScript, and KaTeX together under a custom URL prefix, set `params.assetDir` to that directory.

For an excerpt-based home page with a separate archive, enable `params.excerpts` and create `content/archive.md`:

```yaml
---
title: Archive
layout: archive
description: A complete list of all blog articles.
---
```

## Math and syntax highlighting

Hugo renders equations at build time with its embedded KaTeX. Enable Goldmark passthrough in your site's `hugo.yaml`. For code blocks, enable Chroma classes to use Contrast's syntax colors:

```yaml
markup:
  highlight:
    noClasses: false
  goldmark:
    extensions:
      passthrough:
        enable: true
        delimiters:
          inline: [['\(', '\)']]
          block: [['$$', '$$'], ['\[', '\]']]
```

Write `\(x^2\)` inline, and use `\\` for explicit line breaks in display math:

```latex
$$
a = b + c \\
d = e + f
$$
```

For inline `$x^2$`, add `['$', '$']` to the inline delimiters and escape currency as `\$5`.

If you used `math: true` for browser rendering, move those equations into Markdown with the configured delimiters. The theme ships the KaTeX 0.18.4 stylesheet and fonts for pre-rendered output. Use `hugo env` to check the embedded version when upgrading Hugo. [KaTeX license](static/katex/LICENSE.txt)
