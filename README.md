# Contrast for Hugo

A minimal blog theme ported from [Contrast for Jekyll](https://github.com/niklasbuschmann/contrast). Requires Hugo 0.166.0 or later, Git, and Go.

## Installation

Install Contrast with [Hugo Modules](https://gohugo.io/hugo-modules/use-modules/). For a new site, run `hugo new site blog --format yaml` and `cd blog`.

If your site has no `go.mod` file, initialize it from the site root. Replace `example.org/blog` with your site's module path.

```sh
hugo mod init example.org/blog
```

Set the top-level `theme` in `hugo.yaml`.

```yaml
theme: github.com/niklasbuschmann/contrast-hugo
```

For `hugo.toml`, use `theme = "github.com/niklasbuschmann/contrast-hugo"` before the first table header.

Run `hugo server` to download Contrast and preview your site.

### Updating Contrast

```sh
hugo mod get -u github.com/niklasbuschmann/contrast-hugo
```

After installing or updating, commit `go.mod` and `go.sum` so all builds use the same version.

## Configuration

By default, the home page lists posts in an archive and the theme uses `frame.css`. Set `params.show_frame` to `false` for `index.css`. Enabling `params.show_minimal` takes precedence over either setting. The following example uses `hugo.yaml`.

```yaml
theme: github.com/niklasbuschmann/contrast-hugo
params:
  excerpts: false       # true for post summaries on list pages
  show_frame: true      # add a frame on wide screens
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

## Menu icons

Set `identifier` to an [Akar icon name](https://icon-sets.iconify.design/akar-icons/) such as `github-fill`, `envelope` or `rss`. Hugo inlines the selected SVGs. A file in your site's `assets/contrast-icons/<identifier>.svg` takes precedence. Missing icons display the menu name.

When switching from Font Awesome, check custom menus. Common names like `github`, `twitter` and `linkedin` have [aliases](data/contrast_aliases.json). Check the artwork for names such as `cross`, which now shows a close symbol. To keep an identifier like `paper` text-only, use `params: {icon: false}` on the menu entry.

The bundled icons come from `@iconify-json/akar-icons` 1.2.7. [Akar Icons license](static/Akar-LICENSE.txt)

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
