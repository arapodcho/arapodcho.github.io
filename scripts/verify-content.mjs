import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "src", "content", "posts");
const POSTS_EN_DIR = path.join(ROOT, "src", "content", "posts-en");
const WRONG_BLOG_DIR = path.join(ROOT, "src", "content", "blog");
const PUBLIC_DIR = path.join(ROOT, "public");
const PUBLIC_HTML_DIR = path.join(PUBLIC_DIR, "html");
const TAXONOMY_FILE = path.join(ROOT, "src", "data", "taxonomy.ts");
const CONFIG_FILE = path.join(ROOT, "astro-paper.config.ts");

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

function unquote(val) {
  const trimmed = val.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;

  const data = {};
  const lines = match[1].split(/\r?\n/);
  let currentListKey = null;

  for (const line of lines) {
    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentListKey) {
      if (!Array.isArray(data[currentListKey])) {
        data[currentListKey] = [];
      }
      data[currentListKey].push(unquote(listItem[1]));
      continue;
    }

    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) {
      if (line.trim() !== "") currentListKey = null;
      continue;
    }

    const key = kv[1];
    const rawVal = kv[2].trim();

    if (rawVal === "") {
      currentListKey = key;
      data[key] = [];
    } else if (rawVal.startsWith("[") && rawVal.endsWith("]")) {
      currentListKey = null;
      const inner = rawVal.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map(item => unquote(item)).filter(Boolean)
        : [];
    } else {
      currentListKey = null;
      data[key] = unquote(rawVal);
    }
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

// Privacy guardrail: block phone numbers and forbidden personal identifiers / internal emails.
// Patterns are constructed without storing plain-text PII in source.
const PRIVACY_CHECKS = [
  {
    label: "Korean mobile phone number",
    regex: /010[-\s]?\d{3,4}[-\s]?\d{4}/,
  },
  {
    label: "Restricted personal name (KO)",
    regex: new RegExp("\uCD5C\\s*\uC131\\s*\uC9C4"),
  },
  {
    label: "Restricted personal name (EN)",
    regex: new RegExp("sung[-\\s]?jin\\s+choi", "i"),
  },
  {
    label: "Restricted internal email",
    regex: new RegExp("sj717\\.choi@kt\\.com", "i"),
  },
  {
    label: "Restricted secondary email",
    regex: new RegExp("ncdream717@gmail\\.com", "i"),
  },
];

function checkPrivacy(relPath, content) {
  for (const check of PRIVACY_CHECKS) {
    if (check.regex.test(content)) {
      errors.push(
        `${relPath}: Privacy violation detected (${check.label}). Only \`arapodcho@gmail.com\` may be exposed.`
      );
    }
  }
}

// Editorial writing-style guardrail (DO / DON'T):
// Flags LLM clichés, blog/series meta-commentary, question/verb-ending headings,
// and sentence-style figure/table captions (should end in nouns or ~함/~음).
const AI_META_REGEX =
  /살펴보았습니다|살펴보겠습니다|알아보겠습니다|이번 \d+편에서는|앞선 \d|이어지는\s+\*{0,2}시리즈|지금까지\s+.*살펴|Take-home|패러다임을\s*뒤흔|게임\s*체인저|혁신적인|주목할\s*만|이\s*블로그의\s*작성\s*원칙/;
const VERB_HEADING_REGEX =
  /^#{2,4}\s+.*(\?|인가|할까|하는\s*법|이해하기|알아보기|정리하기|다루기|따라가기|들여다보기)\s*$/;
const VERB_CAPTION_REGEX =
  /(?:caption="[^"]*(?:합니다|입니다|됩니다|보세요|있습니다|없습니다)[^"]*"|<figcaption>[^<]*(?:합니다|입니다|됩니다|보세요|있습니다|없습니다)[^<]*<\/figcaption>)/;

function checkWritingStyle(relPath, rawContent) {
  // Strip frontmatter before scanning body
  const body = rawContent.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
  const lines = body.split(/\r?\n/);
  let metaHits = 0;
  let headingHits = 0;
  let captionHits = 0;

  for (const line of lines) {
    if (AI_META_REGEX.test(line)) metaHits++;
    if (VERB_HEADING_REGEX.test(line.trim())) headingHits++;
    if (VERB_CAPTION_REGEX.test(line)) captionHits++;
  }

  if (metaHits > 0 || headingHits > 0 || captionHits > 0) {
    const parts = [];
    if (metaHits > 0) parts.push(`meta/AI-cliché=${metaHits}`);
    if (headingHits > 0) parts.push(`verb/question-heading=${headingHits}`);
    if (captionHits > 0) parts.push(`sentence-caption=${captionHits}`);
    warnings.push(
      `${relPath}: Editorial style check (${parts.join(", ")}). Prefer direct non-meta prose and noun/~함 endings for headings & captions.`
    );
  }
}

// 1. Guard against wrong legacy directory `src/content/blog`
if (fs.existsSync(WRONG_BLOG_DIR)) {
  errors.push(
    "Found deprecated directory `src/content/blog/`. Move all posts to `src/content/posts/`."
  );
}

// 2. Check site config privacy & SEO baseline
if (fs.existsSync(CONFIG_FILE)) {
  const configSrc = fs.readFileSync(CONFIG_FILE, "utf8");
  checkPrivacy("astro-paper.config.ts", configSrc);
  if (!/url:\s*["']https:\/\//.test(configSrc)) {
    errors.push(
      "astro-paper.config.ts: Missing valid `https://` `site.url` (required for sitemap, canonical URLs, robots.txt, and RSS)."
    );
  }
}

for (const seoRoute of ["src/pages/robots.txt.ts", "src/pages/rss.xml.ts"]) {
  if (!fs.existsSync(path.join(ROOT, seoRoute))) {
    errors.push(
      `${seoRoute}: Missing required SEO endpoint (${seoRoute === "src/pages/robots.txt.ts" ? "robots.txt" : "rss.xml"}).`
    );
  }
}

// 3. Check `src/content/` pages privacy
const contentPages = walkFiles(
  path.join(ROOT, "src", "content", "pages"),
  name => /\.(md|mdx)$/i.test(name)
);
for (const pagePath of contentPages) {
  const relPath = path.relative(ROOT, pagePath).replace(/\\/g, "/");
  checkPrivacy(relPath, fs.readFileSync(pagePath, "utf8"));
}

// 4. Validate posts in `src/content/posts/`
const referencedHtmlPages = new Set();
const seriesRegistry = new Map();
const seenTitles = new Map();
const seenDescriptions = new Map();
const subcategoryCounts = new Map();
const postFiles = walkFiles(POSTS_DIR, name => /\.(md|mdx)$/i.test(name));

for (const filePath of postFiles) {
  const relPath = path.relative(ROOT, filePath).replace(/\\/g, "/");
  const raw = fs.readFileSync(filePath, "utf8");
  const fm = parseFrontmatter(raw);

  checkPrivacy(relPath, raw);
  checkWritingStyle(relPath, raw);

  if (!fm) {
    errors.push(`${relPath}: Missing YAML frontmatter block.`);
    continue;
  }

  for (const requiredKey of ["title", "pubDatetime", "description"]) {
    if (!fm[requiredKey]) {
      errors.push(
        `${relPath}: Missing required frontmatter field \`${requiredKey}\`.`
      );
    }
  }

  // SEO guardrails: uniqueness, length bounds, and optional canonicalURL format
  if (fm.title) {
    if (seenTitles.has(fm.title)) {
      errors.push(
        `${relPath}: Duplicate \`title\` (already used by ${seenTitles.get(fm.title)}). Every post needs a unique SEO title.`
      );
    } else {
      seenTitles.set(fm.title, relPath);
    }
    if (fm.title.length < 10 || fm.title.length > 80) {
      warnings.push(
        `${relPath}: \`title\` length is ${fm.title.length} chars (recommended 10–80 chars for search snippets).`
      );
    }
  }

  if (fm.description) {
    if (seenDescriptions.has(fm.description)) {
      warnings.push(
        `${relPath}: Duplicate \`description\` (already used by ${seenDescriptions.get(fm.description)}).`
      );
    } else {
      seenDescriptions.set(fm.description, relPath);
    }
    if (fm.description.length < 30 || fm.description.length > 200) {
      warnings.push(
        `${relPath}: \`description\` length is ${fm.description.length} chars (recommended 30–200 chars for search snippets).`
      );
    }
  }

  if (fm.canonicalURL && !/^https?:\/\//i.test(fm.canonicalURL)) {
    errors.push(
      `${relPath}: Invalid \`canonicalURL: "${fm.canonicalURL}"\`. Must start with \`http://\` or \`https://\`.`
    );
  }

  if (taxonomyMap.size > 0) {
    if (!fm.category) {
      errors.push(
        `${relPath}: Missing required \`category\` field. Choose one of: ${[...taxonomyMap.keys()].join(", ")}.`
      );
    } else if (!taxonomyMap.has(fm.category)) {
      errors.push(
        `${relPath}: Invalid \`category: "${fm.category}"\`. Must be one of: ${[...taxonomyMap.keys()].join(", ")}.`
      );
    } else if (!fm.subcategory) {
      errors.push(
        `${relPath}: Missing required \`subcategory\` field for category "${fm.category}". Valid options: ${[...taxonomyMap.get(fm.category)].join(", ")}.`
      );
    } else {
      const validSubs = taxonomyMap.get(fm.category);
      if (!validSubs.has(fm.subcategory)) {
        errors.push(
          `${relPath}: Invalid \`subcategory: "${fm.subcategory}"\` for category "${fm.category}". Valid options: ${[...validSubs].join(", ")} (or add it to src/data/taxonomy.ts).`
        );
      } else {
        const subKey = `${fm.category}/${fm.subcategory}`;
        subcategoryCounts.set(subKey, (subcategoryCounts.get(subKey) ?? 0) + 1);
      }
    }
  }

  // Visual-guide harness: recommend top summary box
  if (!Array.isArray(fm.summary) || fm.summary.length < 2) {
    warnings.push(
      `${relPath}: Missing or short \`summary\` array. Add 3–4 executive takeaways so \`SummaryBox.astro\` renders at the top of the post.`
    );
  }

  // Series integrity check
  if (fm.series) {
    if (!fm.seriesTitle) {
      errors.push(
        `${relPath}: \`series: "${fm.series}"\` requires \`seriesTitle\`.`
      );
    }
    const orderNum = Number(fm.seriesOrder);
    if (!fm.seriesOrder || !Number.isInteger(orderNum) || orderNum < 1) {
      errors.push(
        `${relPath}: \`series: "${fm.series}"\` requires a positive integer \`seriesOrder\`.`
      );
    } else {
      if (!seriesRegistry.has(fm.series)) {
        seriesRegistry.set(fm.series, {
          title: fm.seriesTitle || "",
          orders: new Map(),
        });
      }
      const entry = seriesRegistry.get(fm.series);
      if (fm.seriesTitle && entry.title && entry.title !== fm.seriesTitle) {
        errors.push(
          `${relPath}: Mismatched \`seriesTitle: "${fm.seriesTitle}"\` for series "${fm.series}" (expected "${entry.title}").`
        );
      }
      if (entry.orders.has(orderNum)) {
        errors.push(
          `${relPath}: Duplicate \`seriesOrder: ${orderNum}\` in series "${fm.series}" (already used by ${entry.orders.get(orderNum)}).`
        );
      } else {
        entry.orders.set(orderNum, relPath);
      }
    }
  }

  if (fm.contentType === "html-standalone" && !fm.htmlPage) {
    errors.push(
      `${relPath}: \`contentType: html-standalone\` requires \`htmlPage\` (e.g. "html/<slug>/index.html").`
    );
  }

  if (fm.htmlPage) {
    const normalized = String(fm.htmlPage).replace(/^\/+/, "");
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

// 4.5. Check subcategory density so the left sidebar and /topics/ stay scannable as posts grow
for (const [subKey, count] of subcategoryCounts.entries()) {
  if (count > 12) {
    warnings.push(
      `taxonomy (${subKey}): ${count} posts in one subcategory (>12). Consider splitting or adding a new subcategory in src/data/taxonomy.ts to keep the left sidebar scannable.`
    );
  }
}

// 4.6. Validate English posts in `src/content/posts-en/` and 1:1 KO/EN slug parity
const postFilesEn = walkFiles(POSTS_EN_DIR, name => /\.(md|mdx)$/i.test(name));
const koSlugSet = new Set(
  postFiles.map(fp => path.relative(POSTS_DIR, fp).replace(/\\/g, "/"))
);
const enSlugSet = new Set(
  postFilesEn.map(fp => path.relative(POSTS_EN_DIR, fp).replace(/\\/g, "/"))
);
const seenEnTitles = new Map();

for (const filePath of postFilesEn) {
  const relPath = path.relative(ROOT, filePath).replace(/\\/g, "/");
  const raw = fs.readFileSync(filePath, "utf8");
  const fm = parseFrontmatter(raw);

  checkPrivacy(relPath, raw);

  if (!fm) {
    errors.push(`${relPath}: Missing YAML frontmatter block.`);
    continue;
  }

  for (const requiredKey of ["title", "pubDatetime", "description", "category", "subcategory"]) {
    if (!fm[requiredKey]) {
      errors.push(`${relPath}: Missing required frontmatter field \`${requiredKey}\`.`);
    }
  }

  if (fm.title) {
    if (seenEnTitles.has(fm.title)) {
      errors.push(`${relPath}: Duplicate English \`title\` (already used by ${seenEnTitles.get(fm.title)}).`);
    } else {
      seenEnTitles.set(fm.title, relPath);
    }
  }

  if (fm.htmlPage) {
    const normalized = String(fm.htmlPage).replace(/^\/+/, "");
    const targetPath = path.join(PUBLIC_DIR, normalized);
    referencedHtmlPages.add(path.resolve(targetPath));
    if (!fs.existsSync(targetPath)) {
      errors.push(`${relPath}: \`htmlPage\` points to missing file \`public/${normalized}\`.`);
    }
  }

  if (/\.mdx$/i.test(filePath)) {
    checkCssContrast(relPath, raw);
  }
}

if (postFilesEn.length > 0) {
  for (const slug of koSlugSet) {
    if (!enSlugSet.has(slug)) {
      warnings.push(`src/content/posts-en/${slug}: Missing English counterpart for Korean post \`${slug}\`.`);
    }
  }
}

// 5. Validate standalone HTML pages in `public/html/`
const htmlFiles = walkFiles(PUBLIC_HTML_DIR, name => /\.html?$/i.test(name));

for (const htmlFile of htmlFiles) {
  const relPath = path.relative(ROOT, htmlFile).replace(/\\/g, "/");
  const content = fs.readFileSync(htmlFile, "utf8");

  checkPrivacy(relPath, content);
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
  `[verify:content] Taxonomy: ${taxonomyMap.size} domain(s), ${[...taxonomyMap.values()].reduce((acc, s) => acc + s.size, 0)} subcategory(ies).`
);
console.log(
  `[verify:content] Checked ${postFiles.length} KO post(s), ${postFilesEn.length} EN post(s), ${contentPages.length} page(s), and ${htmlFiles.length} standalone HTML file(s).`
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
