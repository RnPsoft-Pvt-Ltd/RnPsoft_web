const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const outputDirectory = path.join(root, "dist");
const siteUrl = process.env.SITE_URL?.replace(/\/+$/, "");

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });

const htmlFiles = fs.readdirSync(root).filter((file) => file.endsWith(".html"));

for (const file of htmlFiles) {
  let html = fs.readFileSync(path.join(root, file), "utf8");

  html = html.replace(
    /href=(["'])\.\/(contact|event|job|our-team)\1/g,
    'href=$1./$2.html$1',
  );
  for (const [sourceUrl, localUrl] of [
    ["https://rnpsoft.framer.website/our-team", "./our-team.html"],
    ["https://rnpsoft.framer.website/contact", "./contact.html"],
    ["https://rnpsoft.framer.website/event", "./event.html"],
    ["https://rnpsoft.framer.website/job", "./job.html"],
    ["https://rnpsoft.framer.website/", "./"],
  ]) {
    html = html.split(sourceUrl).join(localUrl);
  }
  html = html
    .replace('href="https://it--rnpsoft.repl.co/"', 'href="./"')
    .replace('href="https://it--rnpsoft.repl.co/job"', 'href="./job.html"')
    .replace('href="https://it--rnpsoft.repl.co/contact"', 'href="./contact.html"');

  const canonicalUrl = siteUrl
    ? `${siteUrl}${file === "index.html" ? "/" : `/${file}`}`
    : null;
  const canonicalTag = canonicalUrl
    ? `<link rel="canonical" href="${canonicalUrl}">`
    : "";
  const socialUrlTag = canonicalUrl
    ? `<meta property="og:url" content="${canonicalUrl}">`
    : "";

  html = html
    .replace(
      /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi,
      canonicalTag,
    )
    .replace(
      /<meta\b(?=[^>]*\bproperty=["']og:url["'])[^>]*>/gi,
      socialUrlTag,
    );

  fs.writeFileSync(path.join(outputDirectory, file), html);
}

fs.copyFileSync(
  path.join(outputDirectory, "error.html"),
  path.join(outputDirectory, "404.html"),
);
fs.writeFileSync(path.join(outputDirectory, ".nojekyll"), "");
