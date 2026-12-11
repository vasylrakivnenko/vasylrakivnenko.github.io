# vasylrakivnenko.github.io

Personal site — Vasyl Rakivnenko, AI Engineer.

One plain page. Static HTML and a single stylesheet (`assets/home.css`). No
framework, no dependencies, no build toolchain beyond Node. Deploys from `main`
to GitHub Pages.

```
/        intro · experience · education · writing · speaking · portfolio
/cv/     forwards to the resume PDF in cv/
```

## Editing

All content is in `data/`. Don't edit the HTML — it's generated.

| File | What's in it |
| --- | --- |
| `data/site.mjs` | Links, intro, experience, education, photos, writing |
| `data/projects.mjs` | The portfolio list |

Then:

```sh
node build.mjs                 # regenerate index.html, cv/, 404, sitemap
python3 -m http.server 8899    # preview at localhost:8899
```

Commit the generated files; Pages serves them as-is.

## Notes

- **Photos** show in the order they are listed in `speaking.photos`. Each `alt`
  is also the caption.
- **Writing** is sorted newest-first from `research.items` (papers, patents)
  and `research.blog`. An entry without a `date` goes to the top.
- **CV:** to update it, replace the PDF in `cv/` and keep the file name, or
  change `site.cv` in `data/site.mjs`.
- **Nothing goes live without a defensible outcome.** A project with
  `draft: true` stays in `data/projects.mjs` but is not rendered.
  `node build.mjs` lists what's held back.
- **The build fails if the word `TODO` reaches a generated page.**
- **Never estimate a figure.**
- **Everything committed here is public.** Keep source documents out.
