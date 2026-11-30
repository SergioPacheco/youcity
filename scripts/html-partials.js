const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");

const PARTIALS_DIR = resolve(__dirname, "../partials");
const INCLUDE_PATTERN = /^[ \t]*<!-- @include ([a-z0-9-]+) -->\n?/gm;
const cache = new Map();

function readPartial(name) {
  if (!cache.has(name)) cache.set(name, readFileSync(resolve(PARTIALS_DIR, `${name}.html`), "utf8"));
  return cache.get(name);
}

function injectPartials(html) {
  return String(html).replace(INCLUDE_PATTERN, (_, name) => readPartial(name));
}

module.exports = { injectPartials, readPartial };
