Hugo port of the [contrast](https://github.com/niklasbuschmann/contrast) Jekyll theme.

## Installation

To install Contrast as your default theme, first install this repository in the `themes/` directory:

    $ cd themes/
    $ git clone https://github.com/niklasbuschmann/contrast-hugo.git

Second, specify `contrast-hugo` as your default theme in the `hugo.yaml` file. Just add the line

    theme: "contrast-hugo"

at the top of the file.

An example `hugo.yaml` could look like this:

```yaml
theme: "contrast-hugo"

params:
  excerpts: false       # show the archive, or true for post summaries
  show_frame: false     # enable a frame on wide screens
  show_minimal: false   # use the minimal header and footer
  date_format: "January 02, 2006"

menus:
  main:
  - {name: "Home", url: "/", weight: 1}
  - {name: "About", url: "/about/", weight: 2}
  social:
  - {name: "Mail", url: "mailto:", identifier: "envelope", weight: 3}
  - {name: "Github", url: "https://github.com/", identifier: "github", weight: 4}
  - {name: "Subscribe", url: "/index.xml", identifier: "rss", weight: 5}

```

The header includes a color-scheme toggle and a search dialog. Search covers titles,
content, tags, and categories from the same main sections as the home page.
Set `params.mainSections` to select the post sections explicitly.
Set `params.searchIndex` to choose a search filename within each language's publish directory.
If you mount the theme's stylesheets, fonts, JavaScript, and KaTeX under a common
URL directory, set `params.assetDir` to that directory.

Menu identifiers select SVGs from Font Awesome Free 5. The theme keeps the SVG
used by each identifier in `data/contrast_icons.json`. [Font Awesome license](LICENSE-fontawesome.txt)

Set `hero` in a page's front matter to display an illustration alongside its
title and description. The theme includes `about.svg` and `library.svg`.

For a separate archive with an excerpt-based home page, create `content/archive.md`:

```yaml
---
title: Archive
layout: archive
description: A complete list of all blog articles.
---
```

## Math

To render LaTeX in Markdown at build time, enable Goldmark passthrough in your
site's `hugo.yaml`. This preserves backslashes and subscripts in the input.

```yaml
markup:
  goldmark:
    extensions:
      passthrough:
        enable: true
        delimiters:
          block: [['$$', '$$'], ['\[', '\]']]
          inline: [['\(', '\)']]
```

Use `\\` between rows in a display equation:

```latex
$$
a = b + c \\
d = e + f
$$
```
