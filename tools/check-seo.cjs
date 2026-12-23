// Run after building the static site for birmal.in.
const { parse } = require("next/dist/compiled/node-html-parser");
const { readFileSync, existsSync, readdirSync } = require("node:fs");
const { strict: assert } = require("node:assert");
const { join } = require("node:path");

const origin = "https://birmal.in";
const read = (name) => readFileSync(join("out", name), "utf8");
const sitemap = parse(read("sitemap.xml"))
  .querySelectorAll("loc")
  .map((el) => el.text);
const canonical = new Set(sitemap);
const titles = new Set(),
  descriptions = new Set();
const hrefs = new Set();
const phone = "+914047000102";
assert(sitemap.length && canonical.size === sitemap.length);
assert(read("robots.txt").includes("Sitemap: " + origin + "/sitemap.xml"));
const files = readdirSync("out", { recursive: true });
for (const file of files) {
  if (/(^|[\\/])index\.html$/.test(file) && !file.startsWith("404")) {
    assert(
      canonical.has(origin + "/" + file.replaceAll("\\", "/").replace(/index\.html$/, "")),
      file,
    );
  }
  if (/\.(html|txt|xml|js|svg|json)$/.test(file)) {
    for (const match of read(file).matchAll(/[a-z0-9._%+-]+@(?:birmal\.in|gmail\.com)\b/gi)) {
      assert.equal(match[0], "info@birmal.in", "Unexpected contact email in " + file);
    }
    assert(!/wa\.me\/\d/.test(read(file)), "Unexpected direct WhatsApp link in " + file);
  }
}
for (const url of sitemap) {
  const path = new URL(url).pathname;
  assert(url === origin + path && path.endsWith("/"), url);
  const doc = parse(read(path + "index.html"));
  const attr = (selector, name = "content") => doc.querySelector(selector)?.getAttribute(name);
  assert.equal(attr("link[rel=canonical]", "href"), url);
  assert.equal(attr('meta[property="og:url"]'), url);
  assert.equal(attr('meta[name="twitter:card"]'), "summary_large_image");
  const image = new URL(attr('meta[property="og:image"]'));
  assert.equal(image.origin, origin);
  assert(existsSync(join("out", image.pathname)));
  assert.equal(doc.querySelectorAll("h1").length, 1, path);
  const title = doc.querySelector("title").text;
  const description = attr("meta[name=description]");
  assert(title && !titles.has(title) && description && !descriptions.has(description), path);
  titles.add(title);
  descriptions.add(description);
  assert(!doc.querySelectorAll("meta").some((m) => /noindex/i.test(m.getAttribute("content"))));
  const graph = JSON.parse(doc.querySelector('script[type="application/ld+json"]').innerHTML)[
    "@graph"
  ];
  const org = graph.find((node) => node["@type"] === "Organization");
  assert.equal(org.telephone, phone);
  assert.equal(org.email, "info@birmal.in");
  const emails = doc.querySelectorAll('a[href^="mailto:"]');
  assert(emails.length && emails.every((a) => a.getAttribute("href") === "mailto:info@birmal.in"), path);
  assert(org.address.streetAddress.includes("Shed No. 8"));
  assert.equal(org.brand.name, "BIRMAL");
  assert(graph.some((node) => node["@type"] === "WebSite" && node.url === origin + "/"));
  const page = graph.find((node) => node.url === url && node["@id"].endsWith("#page"));
  assert(page && (path === "/" || page.breadcrumb.itemListElement.at(-1).item === url));
  if (path === "/") {
    assert.match(title, /^Birmal Floor Cleaner/i);
    assert.match(doc.querySelector("h1").text, /Birmal\s+Floor Cleaner/i);
    assert.equal(page.mainEntity["@id"], org.brand["@id"]);
    assert(doc.querySelector('main a[href="/bulk-floor-cleaner/"]'));
  }
  if (path === "/bulk-floor-cleaner/") {
    assert.match(doc.querySelector("h1").text, /floor cleaner in Hyderabad/i);
    assert.match(doc.querySelector("main").text, /₹\d+\.\d{2} per bucket/);
    assert(doc.querySelector('a[href*="type=wholesale"]'));
  }
  if (path === "/products/") {
    const packs = page.mainEntity.hasVariant;
    assert.equal(packs.length, 4);
    assert.equal(new Set(packs.map((pack) => pack.url)).size, packs.length);
    for (const pack of packs) {
      assert.equal(pack.brand["@id"], org.brand["@id"]);
      assert(existsSync(join("out", new URL(pack.image).pathname)));
    }
  }
  assert(
    doc.querySelectorAll('a[href^="tel:"]').every((a) => a.getAttribute("href") === "tel:" + phone),
  );
  assert(doc.querySelector('a[href="tel:' + phone + '"]'));
  for (const link of doc.querySelectorAll("a[href],img[src]")) {
    const target = new URL(link.getAttribute("href") || link.getAttribute("src"), url);
    if (target.origin !== origin) continue;
    const file = target.pathname.endsWith("/") ? target.pathname + "index.html" : target.pathname;
    assert(existsSync(join("out", file)), path + " references missing " + file);
    hrefs.add(origin + target.pathname);
  }
  console.log(path, title);
}
for (const url of canonical) assert(hrefs.has(url), "Missing internal link to " + url);
console.log(sitemap.length + " indexable pages checked");
