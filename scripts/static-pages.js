// After `vite build`: writes one HTML file per page with its own title, description
// and share tags, so search engines and link previews work without JavaScript.
// Also writes sitemap.xml and 404.html.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pages } from "../src/data/seo.js";
import { SITE_URL, links, profile } from "../src/data/site.js";

const OUT = "build";
const template = readFileSync(`${OUT}/index.html`, "utf8");
const BLOCK = /<!-- seo:start[\s\S]*?seo:end -->/;
if (!BLOCK.test(template)) throw new Error("SEO block not found in index.html");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const person = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: SITE_URL,
  image: `${SITE_URL}/images/mahbub.webp`,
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
  writeFileSync(`${dir}/index.html`, template.replace(BLOCK, () => head(path, meta)));
}

writeFileSync(
  `${OUT}/404.html`,
  template.replace(
    BLOCK,
    () => `<title>Page not found | ${esc(profile.name)}</title>\n    <meta name="robots" content="noindex" />`
  )
);

const urls = Object.keys(pages).map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`);
writeFileSync(
  `${OUT}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
);
console.log(`Wrote ${urls.length} pages, 404.html and sitemap.xml`);
