import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "src", "content", "posts");
const WRONG_BLOG_DIR = path.join(ROOT, "src", "content", "blog");
const PUBLIC_DIR = path.join(ROOT, "public");
const PUBLIC_HTML_DIR = path.join(PUBLIC_DIR, "html");
const TAXONOMY_FILE = path.join(ROOT, "src", "data", "taxonomy.ts");

const errors = [];
const warnings = [];

// Load valid category -> subcategory map directly from src/data/taxonomy.ts
function loadTaxonomyMap() {
  const map = new Map();
  if (!fs.existsSync(TAXONOMY_FILE)) return map;
  const src = fs.readFileSync(TAXONOMY_FILE, "utf8");
  const catBlocks = src.split(/\{\s*id:\s*"([a-z0-9-]+)",\s*index:/g);
  for (let i = 1; i < catBlocks.length; i += 2) {
    const catId = catBlocks[i];
    const block = catBlocks[i + 1] || "";
    const subSection = block.split(/subcategories:\s*\[/)[1] || "";
    const subIds = new Set();
    const subRegex = /id:\s*"([a-z0-9-]+)"/g;
    let m;
    while ((m = subRegex.exec(subSection)) !== null) {
      subIds.add(m[1]);
    }
    map.set(catId, subIds);
  }
  return map;
}

const taxonomyMap = loadTaxonomyMap();

function walkFiles(dir, predicate, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith("_")) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, predicate, results);
    } else if (predicate(entry.name, fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;

  const data = {};
  const lines = match[1].split(/\r?\n/);
  for (const line of lines) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    let val = kv[2].trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }
  return data;
}

function checkCssContrast(relPath, content) {
  const styleBlocks = [];
  const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  let match;
  while ((match = styleRegex.exec(content)) !== null) {
    styleBlocks.push(match[1]);
  }

  for (const css of styleBlocks) {
    const ruleRegex = /([^{}]+)\{([^{}]+)\}/g;
    let rule;
    while ((rule = ruleRegex.exec(css)) !== null) {
      const selector = rule[1].trim();
      const body = rule[2];

      // If a rule sets an accent background, it must explicitly set a contrasting text color
      if (/background(?:-color)?\s*:\s*var\(--accent\)/i.test(body)) {
        const colorMatch = body.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i);
        if (!colorMatch) {
          errors.push(
            `${relPath}: CSS rule \`${selector}\` uses \`background: var(--accent)\` without an explicit \`color: var(--accent-foreground)\` (causes low-contrast dark text on dark accent fill).`
          );
        } else if (/var\(--(?:foreground|text)\)/i.test(colorMatch[1])) {
          errors.push(
            `${relPath}: CSS rule \`${selector}\` pairs \`background: var(--accent)\` with dark text token \`${colorMatch[1].trim()}\`. Use \`color: var(--accent-foreground)\` instead.`
          );
        }
      }
    }
  }
}

// 1. Guard against wrong legacy directory `src/content/blog`
if (fs.existsSync(WRONG_BLOG_DIR)) {
  errors.push(
    "Found deprecated directory `src/content/blog/`. Move all posts to `src/content/posts/`."
  );
}

// 2. Validate posts in `src/content/posts/`
const referencedHtmlPages = new Set();
const postFiles = walkFiles(POSTS_DIR, name => /\.(md|mdx)$/i.test(name));

for (const filePath of postFiles) {
  const relPath = path.relative(ROOT, filePath).replace(/\\/g, "/");
  const raw = fs.readFileSync(filePath, "utf8");
  const fm = parseFrontmatter(raw);

  if (!fm) {
    errors.push(`${relPath}: Missing YAML frontmatter block.`);
    continue;
  }

  for (const requiredKey of ["title", "pubDatetime", "description"]) {
    if (!fm[requiredKey]) {
      errors.push(`${relPath}: Missing required frontmatter field \`${requiredKey}\`.`);
    }
  }

  if (taxonomyMap.size > 0) {
    if (!fm.category) {
      warnings.push(
        `${relPath}: Missing \`category\` field (defaults to "etc"). Choose one of: ${[...taxonomyMap.keys()].join(", ")}.`
      );
    } else if (!taxonomyMap.has(fm.category)) {
      errors.push(
        `${relPath}: Invalid \`category: "${fm.category}"\`. Must be one of: ${[...taxonomyMap.keys()].join(", ")}.`
      );
    } else if (fm.subcategory) {
      const validSubs = taxonomyMap.get(fm.category);
      if (!validSubs.has(fm.subcategory)) {
        errors.push(
          `${relPath}: Invalid \`subcategory: "${fm.subcategory}"\` for category "${fm.category}". Valid options: ${[...validSubs].join(", ")} (or add it to src/data/taxonomy.ts).`
        );
      }
    }
  }

  if (fm.contentType === "html-standalone" && !fm.htmlPage) {
    errors.push(
      `${relPath}: \`contentType: html-standalone\` requires \`htmlPage\` (e.g. "html/<slug>/index.html").`
    );
  }

  if (fm.htmlPage) {
    const normalized = fm.htmlPage.replace(/^\/+/, "");
    const targetPath = path.join(PUBLIC_DIR, normalized);
    referencedHtmlPages.add(path.resolve(targetPath));

    if (!fs.existsSync(targetPath)) {
      errors.push(
        `${relPath}: \`htmlPage\` points to missing file \`public/${normalized}\`.`
      );
    }
  }

  if (/\.mdx$/i.test(filePath)) {
    checkCssContrast(relPath, raw);
  }
}

// 3. Validate standalone HTML pages in `public/html/`
const htmlFiles = walkFiles(PUBLIC_HTML_DIR, name => /\.html?$/i.test(name));

for (const htmlFile of htmlFiles) {
  const relPath = path.relative(ROOT, htmlFile).replace(/\\/g, "/");
  const content = fs.readFileSync(htmlFile, "utf8");

  checkCssContrast(relPath, content);

  if (!/html\[data-theme=["']dark["']\]/i.test(content)) {
    warnings.push(
      `${relPath}: Missing \`html[data-theme="dark"]\` theme styling for consistent dark-mode sync.`
    );
  }

  if (!/<!doctype\s+html>/i.test(content)) {
    warnings.push(`${relPath}: Missing \`<!doctype html>\` declaration.`);
  }

  if (!/<meta[^>]+name=["']viewport["']/i.test(content)) {
    warnings.push(
      `${relPath}: Missing responsive \`<meta name="viewport" ...>\` tag.`
    );
  }

  if (/file:\/\/|C:\\Users\\/i.test(content)) {
    errors.push(
      `${relPath}: Contains local machine path (\`file://\` or \`C:\\Users\\\`). Replace with relative paths.`
    );
  }

  if (
    path.basename(htmlFile).toLowerCase() === "index.html" &&
    !referencedHtmlPages.has(path.resolve(htmlFile))
  ) {
    warnings.push(
      `${relPath}: Not linked by any post's \`htmlPage\` field in \`src/content/posts/\` (will not appear in /html gallery or search).`
    );
  }
}

console.log(
  `[verify:content] Checked ${postFiles.length} post(s) and ${htmlFiles.length} standalone HTML file(s).`
);

for (const w of warnings) {
  console.warn(`  WARN: ${w}`);
}

if (errors.length > 0) {
  for (const e of errors) {
    console.error(`  ERROR: ${e}`);
  }
  process.exit(1);
}

console.log("[verify:content] OK");
