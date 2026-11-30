#!/usr/bin/env node

/**
 * Regression test: validate critical build output files
 * 
 * This test prevents the production incident where consent.mjs was missing from dist/.
 * 
 * Run: node scripts/test-build-output.mjs
 */

const { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } = require("node:fs");
const { join, resolve } = require("node:path");
const { tmpdir } = require("node:os");
const { validateModuleImports, STATIC_FILES } = require("./build-static.js");
const { loadBlogArticles } = require("./blog-content");
const { slugify } = require("../src/core/url.mjs");

const ROOT_DIR = resolve(__dirname, "..");
const OUTPUT_DIR = resolve(ROOT_DIR, "dist");
const catalog = require("../data/catalog.json");

// Derive the published blog set from source content (same loader as the build),
// so the sitemap expectation stays in sync when articles are added or removed.
const blogPublished = loadBlogArticles({
  contentDir: join(ROOT_DIR, "content/blog"),
  assetRoot: ROOT_DIR,
  catalog,
  now: new Date()
}).published;
const blogSlugs = blogPublished.map((article) => article.slug);
const blogPaths = ["/blog/", ...blogSlugs.map((slug) => `/blog/${slug}`)];

// Food guides are emitted only for cities with published dishes (same rule).
let streetFood = null;
try {
  streetFood = JSON.parse(readFileSync(join(ROOT_DIR, "data/street-food.json"), "utf8"));
} catch {
  streetFood = null;
}
const foodPaths = (catalog || [])
  .filter((city) => {
    const entry = (streetFood?.cities || []).find((item) => item?.slug === slugify(city.name));
    return (entry?.dishes || []).some((dish) => dish?.status === "published" && dish?.name && String(dish.description || "").trim());
  })
  .map((city) => `/city/${slugify(city.name)}/food`);

const REQUIRED_FILES = [
  ...STATIC_FILES,
  "data/street-food.json",
  "blog.css",
  "privacy.html",
  "terms.html",
  "index.html",
  ...blogSlugs.map((slug) => `blog/${slug}.html`),
  "blog/index.html"
];

console.log("Build Output Validation\n");

let passed = 0;
let failed = 0;

for (const file of REQUIRED_FILES) {
  const filePath = resolve(OUTPUT_DIR, file);
  if (existsSync(filePath)) {
    console.log(`  ✓ ${file}`);
    passed++;
  } else {
    console.log(`  ✗ ${file} — MISSING FROM dist/`);
    failed++;
  }
}

console.log(`\n${passed} files present, ${failed} missing\n`);

if (failed > 0) {
  console.log("Build validation FAILED.\n");
  process.exit(1);
}

const blogDocuments = [
  "blog/index.html",
  ...blogSlugs.map((slug) => `blog/${slug}.html`)
];
for (const file of blogDocuments) {
  const source = readFileSync(resolve(OUTPUT_DIR, file), "utf8");
  if (/src\/main\.mjs|type=["']module["']|youtube\.com\/embed|leaflet/i.test(source)) {
    console.log(`  ✗ ${file} — interactive bootstrap/media reference found`);
    process.exitCode = 1;
  } else if (!/googletagmanager\.com\/gtm\.js/.test(source) || !/GTM-M64MQRNM/.test(source)) {
    console.log(`  ✗ ${file} — missing Google Tag Manager snippet`);
    process.exitCode = 1;
  } else {
    console.log(`  ✓ ${file} — static blog document has no interactive bootstrap`);
  }
}

for (const file of ["index.html", "privacy.html", "terms.html", "city/sao-paulo.html", ...blogDocuments]) {
  const source = readFileSync(resolve(OUTPUT_DIR, file), "utf8");
  if (/<!-- @include /.test(source) || !/gtag\("consent", "default"/.test(source) || !/ns\.html\?id=GTM-M64MQRNM/.test(source)) {
    console.log(`  ✗ ${file} — analytics partials were not injected`);
    process.exitCode = 1;
  }
}
if (!process.exitCode) console.log("  ✓ analytics partials injected in every published page type");

const sitemap = readFileSync(resolve(OUTPUT_DIR, "sitemap.xml"), "utf8");
for (const path of blogPaths) {
  if (!sitemap.includes(`https://youcity.app${path}`)) {
    console.log(`  ✗ sitemap.xml — missing ${path}`);
    process.exitCode = 1;
  } else {
    console.log(`  ✓ sitemap.xml — includes ${path}`);
  }
}
if (process.exitCode) process.exit(1);

const expectedSitemap = new Set([
  "https://youcity.app/",
  ...catalog.filter((city) => Object.values(city.videos || {}).some((videos) => Array.isArray(videos) && videos.length)).map((city) => `https://youcity.app/city/${slugify(city.name)}`),
  ...foodPaths.map((path) => `https://youcity.app${path}`),
  ...blogPaths.map((path) => `https://youcity.app${path}`)
]);
const actualSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
if (actualSitemap.size !== expectedSitemap.size || [...expectedSitemap].some((url) => !actualSitemap.has(url))) {
  console.log(`  ✗ sitemap.xml — expected ${expectedSitemap.size} URLs, found ${actualSitemap.size}`);
  process.exit(1);
}
console.log(`  ✓ sitemap.xml — exact public URL set (${actualSitemap.size} URLs)`);

const fixture = mkdtempSync(join(tmpdir(), "youcity-build-validation-"));
try {
  mkdirSync(join(fixture, "src"), { recursive: true });
  writeFileSync(join(fixture, "src/entry.mjs"), 'import "./missing.mjs?v=fixture";\n');
  try {
    validateModuleImports(fixture, { checkRequired: false });
    console.log("  ✗ recursive missing-module fixture was accepted");
    process.exitCode = 1;
  } catch (error) {
    if (!/Importer: dist\/src\/entry\.mjs/.test(error.message)
      || !/Import: \.\/missing\.mjs\?v=fixture/.test(error.message)
      || !/Expected: dist\/src\/missing\.mjs/.test(error.message)) {
      throw error;
    }
    console.log("  ✓ recursive missing-module validation reports importer, import, and expected target");
  }
} finally {
  rmSync(fixture, { recursive: true, force: true });
}

console.log("Build validation PASSED.\n");
process.exit(process.exitCode || 0);
