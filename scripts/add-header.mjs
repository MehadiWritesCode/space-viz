// scripts/add-header.mjs
import fs from "node:fs";
import path from "node:path";

const YEAR = "2026";
const AUTHOR = "Md. Mehadi Hasan";

const HEADER_LINES = [
  `space-viz - An interactive astrophysics visualization`,
  `Copyright (C) ${YEAR} ${AUTHOR}`,
  ``,
  `SPDX-License-Identifier: AGPL-3.0-only`,
  ``,
  `Licensed under the GNU AGPL-3.0-only, with additional terms under`,
  `Section 7 of the AGPL-3.0. See LICENSE and NOTICE for details.`,
  ``,
  `Original Author: ${AUTHOR}`,
];

// JS / TS style: /* ... */
const JS_HEADER =
  "/*\n" +
  HEADER_LINES.map((l) => (l ? ` * ${l}` : " *")).join("\n") +
  "\n */\n";

// HTML style: <!-- ... -->
const HTML_HEADER =
  "<!--\n" +
  HEADER_LINES.map((l) => (l ? `  ${l}` : "")).join("\n") +
  "\n-->\n";

// Kon folder scan korbe (public add korlam, html shaadharonoto ekhane thake)
const TARGET_DIRS = ["app", "components", "data", "public", "scripts"];

// Kon extension-e header dibe
const JS_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"]);
const HTML_EXTENSIONS = new Set([".html", ".htm"]);

// Eigulo skip korbe
const IGNORE_DIRS = new Set([
  "node_modules",
  ".next",
  "dist",
  "build",
  ".git",
  "out",
]);
const IGNORE_FILES = new Set(["next-env.d.ts"]);

const MARKER = "SPDX-License-Identifier";

let added = 0;
let skipped = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (!IGNORE_DIRS.has(entry.name)) walk(full);
      continue;
    }

    if (IGNORE_FILES.has(entry.name)) continue;
    if (entry.name.endsWith(".d.ts")) continue;

    const ext = path.extname(entry.name).toLowerCase();
    if (JS_EXTENSIONS.has(ext)) processJs(full);
    else if (HTML_EXTENSIONS.has(ext)) processHtml(full);
  }
}

function processJs(file) {
  const content = fs.readFileSync(file, "utf8");

  // Already header thakle skip
  if (content.includes(MARKER)) {
    skipped++;
    return;
  }

  let newContent;

  // "use client" / "use server" thakle seta shobar upore thakte hobe
  const directiveMatch = content.match(
    /^(\s*["']use (?:client|server)["'];?\s*\n)/,
  );

  if (directiveMatch) {
    const directive = directiveMatch[1];
    newContent =
      directive +
      JS_HEADER +
      "\n" +
      content.slice(directive.length).replace(/^\n+/, "");
  } else if (content.startsWith("#!")) {
    // shebang line thakle seta prothome rakhbo
    const idx = content.indexOf("\n") + 1;
    newContent = content.slice(0, idx) + JS_HEADER + "\n" + content.slice(idx);
  } else {
    newContent = JS_HEADER + "\n" + content;
  }

  write(file, newContent);
}

function processHtml(file) {
  const content = fs.readFileSync(file, "utf8");

  if (content.includes(MARKER)) {
    skipped++;
    return;
  }

  let newContent;

  // <!DOCTYPE ...> thakle seta prothome thakbe, header tar pore
  const doctypeMatch = content.match(/^\s*<!doctype[^>]*>\s*\n?/i);

  if (doctypeMatch) {
    const doctype = doctypeMatch[0].replace(/\s*$/, "\n");
    newContent = doctype + HTML_HEADER + content.slice(doctypeMatch[0].length);
  } else {
    newContent = HTML_HEADER + content;
  }

  write(file, newContent);
}

function write(file, newContent) {
  fs.writeFileSync(file, newContent, "utf8");
  added++;
  console.log("Added:", file);
}

for (const dir of TARGET_DIRS) {
  if (fs.existsSync(dir)) walk(dir);
}

console.log(
  `\nDone. Added: ${added}, Skipped (already had header): ${skipped}`,
);
