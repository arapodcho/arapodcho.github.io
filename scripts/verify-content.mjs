import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "src", "content", "posts");
const WRONG_BLOG_DIR = path.join(ROOT, "src", "content", "blog");
const PUBLIC_DIR = path.join(ROOT, "public");
const PUBLIC_HTML_DIR = path.join(PUBLIC_DIR, "html");

const errors = [];
const warnings = [];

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
}

// 3. Validate standalone HTML pages in `public/html/`
const htmlFiles = walkFiles(PUBLIC_HTML_DIR, name => /\.html?$/i.test(name));

for (const htmlFile of htmlFiles) {
  const relPath = path.relative(ROOT, htmlFile).replace(/\\/g, "/");
  const content = fs.readFileSync(htmlFile, "utf8");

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
