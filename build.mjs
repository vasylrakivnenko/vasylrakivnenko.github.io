/* ==========================================================================
   Static site generator. No dependencies — `node build.mjs` and you're done.

     data/site.mjs + data/projects.mjs
        ->  index.html · cv/index.html · 404.html · sitemap.xml

   Every page is fully rendered HTML. assets/home.css is hand-authored and
   simply copied through by git — this script never touches it.
   ========================================================================== */

import { writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { site, intro, experience, education, speaking, research } from "./data/site.mjs";
import { projects } from "./data/projects.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));

/* ----------------------------------------------------------- helpers -- */

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const list = (items, fn) => items.map(fn).join("");

/* ------------------------------------------------------------ home -- */
/* The home page is deliberately plain — system fonts, blue links, thin
   rules. Think arXiv listing, not landing page. */

const MONTH = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const ts = (d) => {
  if (!d) return Number.MAX_SAFE_INTEGER;
  const [m, y] = String(d).split(" ");
  return Number(y) * 12 + MONTH.indexOf(m);
};

const ext = (href) =>
  href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";

const timeline = (id, title, items) => `<section id="${id}">
    <h2>${title}</h2>
    <ol class="timeline">
      ${list(
        items,
        (e) => `<li><span class="when">${esc(e.when)}</span><span>${esc(e.role)}, ${esc(e.org)}</span></li>`,
      )}
    </ol>
  </section>`;

function homePage() {
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.origin + "/",
    email: "mailto:" + site.email,
    image: site.origin + intro.photo.src,
    sameAs: [site.linkedin, site.x, site.github, site.scholar],
    description: site.description,
  };

  const links = [
    ["email", "mailto:" + site.email],
    ["CV", site.cv],
    ["LinkedIn", site.linkedin],
    ["GitHub", site.github],
    ["Scholar", site.scholar],
    ["X", site.x],
  ];

  const writing = [
    ...research.items,
    ...research.blog.map((b) => ({ ...b, kind: "Blog" })),
  ].sort((a, b) => ts(b.date) - ts(a.date));

  const live = projects.filter((p) => !p.draft);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(site.name)}</title>
<meta name="description" content="${esc(site.description)}">
<link rel="canonical" href="${site.origin}/">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(site.name)}">
<meta property="og:description" content="${esc(site.description)}">
<meta property="og:url" content="${site.origin}/">
<meta property="og:image" content="${site.origin}/opengraph.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@rakivnenkow">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="stylesheet" href="/assets/home.css">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>
<body>
<main class="page">

<div class="top">
  <header class="intro">
    <img class="avatar" src="${intro.photo.src}" alt="${esc(intro.photo.alt)}" width="140" height="140">
    <h1>${esc(site.name)}</h1>
    <p>${esc(intro.body)}</p>
    <p class="links">${links.map(([l, h]) => `<a href="${h}"${ext(h)}>${esc(l)}</a>`).join(" · ")}</p>
  </header>

  <div class="history">
    ${timeline("experience", "Experience", experience)}
    ${timeline("education", "Education", education)}
  </div>

  <aside class="writing" id="writing">
    <h2>Writing</h2>
    <ol>
      ${list(
        writing,
        (w) => `<li><a href="${w.href}"${ext(w.href)}>${esc(w.title)}</a><span class="sub">${[w.date, w.kind === "Blog" ? "" : w.kind, w.where].filter(Boolean).map(esc).join(" · ")}</span></li>`,
      )}
    </ol>
  </aside>
</div>

<section id="talks">
  <div class="head">
    <h2>Speaking &amp; events</h2>
    <span class="arrows">
      <button type="button" data-strip="-1" aria-label="Scroll left">&larr;</button>
      <button type="button" data-strip="1" aria-label="Scroll right">&rarr;</button>
    </span>
  </div>
  <div class="strip" tabindex="0" aria-label="Photos from talks and events">
    ${list(
      speaking.photos,
      (p) => `<figure><a href="${p.src}" target="_blank" rel="noopener"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"></a><figcaption>${esc(p.alt)}</figcaption></figure>`,
    )}
  </div>
</section>

<section id="work">
  <h2>Portfolio</h2>
  <ol class="papers">
    ${list(
      live,
      (p) => `<li>
      <span class="title">${esc(p.title)}</span>
      <span class="sub">${esc(p.meta)}</span>
      ${/^TODO/.test(p.outcome || "TODO") ? "" : `<span class="outcome">${esc(p.outcome)}</span>`}
      <details><summary>details</summary><p>${esc(p.one)}</p></details>
    </li>`,
    )}
  </ol>
</section>

<footer>© ${new Date().getFullYear()} ${esc(site.name)} · <a href="${site.linkedin}" target="_blank" rel="noopener noreferrer">Click to connect on <svg class="in-logo" viewBox="0 0 24 24" role="img" aria-label="LinkedIn"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a></footer>

</main>
<script>
document.querySelectorAll("[data-strip]").forEach(function (b) {
  b.addEventListener("click", function () {
    var s = document.querySelector(".strip");
    s.scrollBy({ left: Number(b.dataset.strip) * s.clientWidth, behavior: "smooth" });
  });
});
</script>
</body>
</html>
`;
}

/* --------------------------------------------------------------- pages -- */

/* /cv/ is just the resume PDF. GitHub Pages can't send a redirect header,
   so this stub forwards old /cv/ links to the file. */
function cvPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${site.cv}">
<title>CV — ${esc(site.name)}</title>
</head>
<body><p><a href="${site.cv}">Open the CV (PDF)</a></p></body>
</html>
`;
}

function notFoundPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page not found — ${esc(site.name)}</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="stylesheet" href="/assets/home.css">
</head>
<body>
<main class="page">
<h1>Page not found</h1>
<p>The link is broken or the page has moved. <a href="/">Go to the home page</a>.</p>
</main>
</body>
</html>
`;
}

function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["/", site.cv]
  .map((u) => `  <url><loc>${site.origin}${u}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
}

/* ---------------------------------------------------------------- run -- */

async function emit(relPath, contents) {
  const full = join(ROOT, relPath);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, contents, "utf8");
  console.log("  ✓", relPath);
}

const held = projects.filter((p) => p.draft);

console.log("Building site…");
await emit("index.html", homePage());
await emit("cv/index.html", cvPage());
await emit("404.html", notFoundPage());
await emit("sitemap.xml", sitemap());
await emit(
  "robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`,
);
console.log("Done.");

// Nothing ships with a placeholder in it.
const pages = { "index.html": homePage(), "cv/index.html": cvPage() };
const dirty = Object.entries(pages).filter(([, html]) => /TODO/.test(html));
if (dirty.length) {
  console.error("\n✗ TODO placeholder found in generated output:");
  dirty.forEach(([f]) => console.error(`   ${f}`));
  console.error("  Fix it in data/ — nothing ships with a placeholder.\n");
  process.exit(1);
}

if (held.length) {
  console.log(
    `\n${projects.length - held.length} of ${projects.length} projects live. ${held.length} held back:`,
  );
  held.forEach((p) => {
    console.log(`   · ${p.title}`);
  });
  console.log(
    "\n   Each needs one line from you. Replace `outcome`, delete `draft: true`.\n",
  );
}
