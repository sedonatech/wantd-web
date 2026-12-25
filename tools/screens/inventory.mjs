// Every place in the web app's code that presents something over the page:
// each call of a block (openSheet, budgetSheet, the alert, the piece, a page
// of the entrance), each surface's root in the markup, each menu. Read from
// the source, never from a list kept by hand, so a new sheet shows up here
// the day it is written, covered or not.
import fs from "node:fs";
import path from "node:path";

/// The blocks a surface is presented through, and the kind of what they show.
export const BLOCKS = [
  { call: "openSheet", kind: "sheet" },
  { call: "budgetSheet", kind: "sheet" },
  { call: "K.budgetSheet", kind: "sheet" },
  { call: "K.openSheet", kind: "sheet" },
  { call: "K.alertBox", kind: "dialog" },
  { call: "alertBox", kind: "dialog" },
  { call: "K.alert", kind: "dialog" },
  { call: "openPiece", kind: "overlay" },
  { call: "openEntrance", kind: "overlay" },
  { call: "openEmailDoor", kind: "overlay" },
  { call: "enterPage", kind: "overlay" },
  { call: 'el("select"', name: "select", kind: "menu", bare: true },
];
/// The kind of what a root in the markup shows (a .layer, a .pop, a dialog).
const ROOT_KIND = { wSheet: "sheet", wAlert: "dialog", wEnter: "overlay", wStart: "overlay", piece: "overlay", wMenuBox: "menu" };
export const FILES = ["feed/index.html", "feed/wishes.js", "feed/friends.js", "feed/account.js", "feed/carousel.js", "feed/santa.js", "feed/legal.js"];

const NAMED = [
  /function\s+([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*$/,
  /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>\s*$/,
  /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?function\b[^(]*\([^)]*\)\s*$/,
  /^\s*(?:async\s+)?([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*$/,
];
const SAME_LINE = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>/;

/// The name of the function around `at` in `src`, walking out brace by
/// brace (an anonymous callback is crossed to the named one around it).
function enclosing(src, at) {
  const lineStart = src.lastIndexOf("\n", at - 1) + 1;
  const own = SAME_LINE.exec(src.slice(lineStart, at));
  if (own) return own[1];
  let depth = 0;
  for (let i = at - 1; i >= 0; i--) {
    const c = src[i];
    if (c === "}") depth += 1;
    else if (c === "{") {
      if (depth > 0) { depth -= 1; continue; }
      const ls = src.lastIndexOf("\n", i - 1) + 1;
      const head = src.slice(ls, i);
      for (const re of NAMED) { const m = re.exec(head); if (m && !["if", "for", "while", "switch", "catch"].includes(m[1])) return m[1]; }
      if (/^\s*<script/.test(head) || /<\/script>/.test(head)) return "(top level)";
    }
  }
  return "(top level)";
}

/// The JavaScript of a file: an HTML page's scripts, the rest blanked so
/// line numbers and offsets stay the file's own.
export function codeOf(file, text) {
  if (!file.endsWith(".html")) return text;
  let out = "", last = 0;
  const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(text))) {
    const start = m.index + m[0].indexOf(">") + 1;
    out += text.slice(last, start).replace(/[^\n]/g, " ") + m[1];
    last = start + m[1].length;
  }
  return out + text.slice(last).replace(/[^\n]/g, " ");
}

export function sites(root) {
  const found = [];
  for (const rel of FILES) {
    const file = path.join(root, rel);
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, "utf8");
    const src = codeOf(rel, text);
    const counts = new Map();
    const hits = [];
    for (const b of BLOCKS) {
      const esc = b.call.replace(/[.()"]/g, (c) => "\\" + c);
      const re = new RegExp("(?<![\\w$.])" + esc + (b.bare ? "" : "\\("), "g");
      let m;
      while ((m = re.exec(src))) {
        const ls = src.lastIndexOf("\n", m.index - 1) + 1;
        const before = src.slice(ls, m.index);
        if (/\/\/|^\s*\*/.test(before)) continue;                      // a comment
        if (/function\s*$/.test(before) || /function\s+$/.test(before.trimEnd() + " ")) continue;
        if (/\bfunction\s+$/.test(before)) continue;                   // its definition
        hits.push({ at: m.index, b });
      }
    }
    hits.sort((x, y) => x.at - y.at);
    for (const { at, b } of hits) {
      const line = src.slice(0, at).split("\n").length;
      const fn = enclosing(src, at);
      const base = path.basename(rel) + "#" + fn;
      const n = (counts.get(base) || 0) + 1; counts.set(base, n);
      found.push({ file: rel, line, kind: b.kind, block: b.name || b.call, site: n === 1 ? base : base + ":" + n });
    }
    // The surfaces' roots in the markup: what every one of those calls shows.
    if (rel.endsWith(".html")) {
      for (const m of text.matchAll(/<(\w+)\b([^>]*)>/g)) {
        const attrs = m[2], id = (/\bid="([^"]*)"/.exec(attrs) || [])[1];
        const cls = ((/\bclass="([^"]*)"/.exec(attrs) || [])[1] || "").split(/\s+/);
        const line = text.slice(0, m.index).split("\n").length;
        if (m[1] === "select") { found.push({ file: rel, line, kind: "menu", block: "select", site: "select#" + id }); continue; }
        if (!id || !(cls.includes("layer") || cls.includes("pop") || /\brole="(dialog|alertdialog)"/.test(attrs))) continue;
        found.push({ file: rel, line, kind: ROOT_KIND[id] || "overlay", block: "markup", site: "root#" + id });
      }
    }
  }
  return found;
}

/// The inventory: every site, the screen that shows it, whether a picture was taken.
export function inventory(root, screens, shot) {
  const claims = new Map();
  for (const s of screens) for (const k of s.sites || []) if (!claims.has(k)) claims.set(k, s.screen);
  for (const s of screens) for (const k of s.roots || []) if (!claims.has("root#" + k)) claims.set("root#" + k, s.screen);
  return sites(root).map((x) => {
    const screen = claims.get(x.site) || null;
    return { file: x.file, line: x.line, kind: x.kind, site: x.site, screen, covered: !!(screen && shot.has(screen)) };
  });
}

// node inventory.mjs: the sites, one a line, for writing screens.list.mjs.
if (process.argv[1] && process.argv[1].endsWith("inventory.mjs")) {
  const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
  for (const s of sites(root)) console.log(`${s.file}:${s.line}\t${s.kind}\t${s.block}\t${s.site}`);
}
