// Last step of the build. Writes every page as ready HTML, so people see the content
// before any JavaScript has loaded, and search engines and link previews work.
// Also writes shell.html (projects from the dashboard), 404.html and sitemap.xml.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { render } from "../.ssr/entry-server.js";
import { pages } from "../src/data/seo.js";
import { SITE_URL, links, profile } from "../src/data/site.js";

const OUT = "build";
const BLOCK = /<!-- seo:start[\s\S]*?seo:end -->/;

// Put the CSS inside the page and ask for the two main fonts early: nothing blocks the first paint.
const source = readFileSync(`${OUT}/index.html`, "utf8");
const cssLink = source.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)">/);
if (!BLOCK.test(source) || !source.includes("<!--app-->") || !cssLink) throw new Error("index.html has changed shape");
const css = readFileSync(OUT + cssLink[1], "utf8");
const fonts = readdirSync(`${OUT}/assets`)
  .filter((f) => /^(inter-latin-wght-normal|poppins-latin-700-normal)-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);
if (fonts.length !== 2) throw new Error("Expected two main fonts");
const template = source.replace(cssLink[0], () => `${fonts.join("\n    ")}\n    <style>${css}</style>`);

const page = (head, html) => template.replace(BLOCK, () => head).replace("<!--app-->", () => html);
const noindex = (title) => `<title>${title}</title>\n    <meta name="robots" content="noindex" />`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const person = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: SITE_URL,
  image: `${SITE_URL}/images/mahbub-now.webp`,
  worksFor: { "@type": "Organization", name: "Axivy", url: "https://axivy.vercel.app" },
  sameAs: [links.github, links.linkedin, links.medium, links.devto, links.youtube],
});

function head(path, { title, description }) {
  const url = SITE_URL + path;
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(profile.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/og.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    path === "/" && `<script type="application/ld+json">${person}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

for (const [path, meta] of Object.entries(pages)) {
  const dir = OUT + path;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, page(head(path, meta), render(path)));
}

writeFileSync(`${OUT}/404.html`, page(noindex(`Page not found | ${esc(profile.name)}`), render("/404")));
writeFileSync(`${OUT}/shell.html`, page(noindex(esc(profile.name)), ""));
rmSync(".ssr", { recursive: true });

const urls = Object.keys(pages).map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`);
writeFileSync(
  `${OUT}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
);
console.log(`Wrote ${urls.length} pages, 404.html and sitemap.xml`);
