// Runs before `next build` (see "prebuild" in package.json).
// Fails the build when route files were copied over each other by mistake, e.g. the homepage
// showing the FAQ page, or /services returning 404 because it holds the [slug] page code.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, relative, sep } from "node:path";

const root = join(process.cwd(), "src", "app");
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/^(page|route)\.(tsx|ts|jsx|js)$/.test(name)) files.push(p);
  }
})(root);

const problems = [];
const seen = new Map();

for (const f of files) {
  const rel = relative(root, f).split(sep).join("/");
  const src = readFileSync(f, "utf8");

  // 1) two routes with identical code
  const h = createHash("sha1").update(src.replace(/\s+/g, "")).digest("hex");
  if (seen.has(h)) problems.push(`Identical route files (one is a wrong copy): src/app/${seen.get(h)}  <->  src/app/${rel}`);
  else seen.set(h, rel);

  // 2) a page with no dynamic segment in its path that reads route params
  const isDynamic = /\[[^\]]+\]/.test(rel);
  if (!isDynamic && /page\.(tsx|jsx)$/.test(rel) && /await\s+params\b|params\s*:\s*(Params|Promise<\{)/.test(src)) {
    problems.push(`src/app/${rel} reads route params but its folder has no [param] - it will always 404 (is it a copy of a [slug] page?)`);
  }
}

if (problems.length) {
  console.error("\nRoute check failed:\n - " + problems.join("\n - ") + "\n");
  process.exit(1);
}
console.log(`Route check passed (${files.length} route files).`);
