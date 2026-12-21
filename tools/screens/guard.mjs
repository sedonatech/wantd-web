// The guard: fails when something is laid over the web app's page outside
// its blocks, when a presented surface takes its width from anywhere but the
// layer tokens, or when a presentation site of the code is neither
// photographed by the screenshot run nor explained (screens.list.mjs).
// Static, no browser: `node guard.mjs` (run.sh runs it first).
//
// The blocks (feed/index.html): a surface is a `.layer` root in the markup,
// registered once with `layer(root, card, { ... })` for its way out (scrim,
// a pull down on a phone, Escape); a sheet goes through openSheet. Their
// widths are the `--layer-*` tokens, their phone and big-screen rules the
// `.layer` and `.layer-card` classes. Anchored menus and notes are `.pop`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sites, codeOf, FILES } from "./inventory.mjs";
import { SCREENS, NOT_COVERED } from "./screens.list.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const PAGE = "feed/index.html";

// What may be fixed to the screen without being a layer, and why.
const FIXED_OK = {
  ".layer": "the block itself",
  "body.held": "the page held still under a layer, not a surface",
  ".bar": "the tab bar at the foot of a phone, part of the page",
};
// What may stand above the page (z-index 5 and up) without being a layer or a pop.
const RAISED_OK = { ".bar": "the sticky header of the page", ".backrail": "the way back that stays in its corner, part of the page, under the bar (SED-1136)" };
// The cards built in script rather than in the markup: their widths obey the tokens too.
const SCRIPT_CARDS = ["epage"];
const WIDTH_OK = /^(auto|none|100%|0|max-content|min-content|fit-content|var\(--layer-[\w-]+\)|var\(--pop-[\w-]+\))$/;
// The blocks' own rules, where the tokens are turned into widths.
const BLOCK_RULES = new Set([".layer", ".layer-card", ".pop"]);

const problems = [];
const fail = (file, line, msg) => problems.push(`${file}:${line}: ${msg}`);
const lineAt = (text, i) => text.slice(0, i).split("\n").length;

const html = fs.readFileSync(path.join(ROOT, PAGE), "utf8");

// ---- The markup: every dialog is a layer, every layer is registered.
const roots = [], cardClasses = new Set(["layer-card", ...SCRIPT_CARDS]), popClasses = new Set(["pop"]);
for (const m of html.matchAll(/<(\w+)\b([^>]*)>/g)) {
  const attrs = m[2];
  const cls = (/\bclass="([^"]*)"/.exec(attrs) || [])[1] || "", id = (/\bid="([^"]*)"/.exec(attrs) || [])[1] || "";
  const classes = cls.split(/\s+/).filter(Boolean);
  const modal = /\brole="(dialog|alertdialog)"|\baria-modal=/.test(attrs);
  if (modal && !classes.includes("layer")) fail(PAGE, lineAt(html, m.index), `#${id || m[1]} is a dialog but not a .layer: present it through the blocks (openSheet, or a .layer root registered with layer())`);
  if (classes.includes("layer")) { if (!id) fail(PAGE, lineAt(html, m.index), "a .layer needs an id"); else roots.push(id); }
  if (classes.includes("layer-card")) for (const c of classes) cardClasses.add(c);
  if (classes.includes("pop")) { if (!id) fail(PAGE, lineAt(html, m.index), "a .pop needs an id"); for (const c of classes) popClasses.add(c); }
}
const code = FILES.map((f) => [f, fs.existsSync(path.join(ROOT, f)) ? fs.readFileSync(path.join(ROOT, f), "utf8") : ""]);
const registered = new Set();
for (const [, text] of code) for (const m of text.matchAll(/\blayer\(\s*(?:\$\(\s*["'](\w+)["']\s*\)|document\.getElementById\(\s*["'](\w+)["']\s*\))/g)) registered.add(m[1] || m[2]);
for (const id of roots) if (!registered.has(id)) fail(PAGE, 1, `the layer #${id} is never registered with layer(): its way out (scrim, Escape, pull down) would be its own`);

// ---- The style: nothing fixed or raised outside the blocks; widths from the tokens.
const style = (/<style>([\s\S]*?)<\/style>/.exec(html) || [])[1] || "";
const styleAt = html.indexOf(style);
const rules = [];
(function parse(src, offset) {
  let i = 0;
  while (i < src.length) {
    const open = src.indexOf("{", i);
    if (open < 0) break;
    const head = src.slice(i, open).replace(/\/\*[\s\S]*?\*\//g, "").trim();
    let depth = 1, j = open + 1;
    while (j < src.length && depth) { if (src[j] === "{") depth++; else if (src[j] === "}") depth--; j++; }
    const body = src.slice(open + 1, j - 1);
    if (head.startsWith("@")) parse(body, offset + open + 1);
    else rules.push({ selectors: head.split(",").map((s) => s.trim()), body, at: offset + open });
    i = j;
  }
})(style, styleAt);
const layerSel = (s) => /\.layer\b/.test(s) || roots.some((id) => new RegExp("#" + id + "\\b").test(s));
for (const r of rules) {
  const line = lineAt(html, r.at);
  for (const d of r.body.replace(/\/\*[\s\S]*?\*\//g, "").split(";")) {
    const k = d.indexOf(":"); if (k < 0) continue;
    const prop = d.slice(0, k).trim(), value = d.slice(k + 1).trim();
    for (const sel of r.selectors) {
      if (prop === "position" && value === "fixed" && !FIXED_OK[sel]) fail(PAGE, line, `"${sel}" is fixed to the screen outside the blocks: make it a .layer (or a .pop for an anchored menu)`);
      if (prop === "z-index" && Number(value) >= 5 && !layerSel(sel) && !/\.pop\b/.test(sel) && !RAISED_OK[sel]) fail(PAGE, line, `"${sel}" stands above the page (z-index ${value}) outside the blocks: a .layer or a .pop`);
      if (/^(width|max-width|min-width)$/.test(prop) && !BLOCK_RULES.has(sel)) {
        const last = sel.split(/[\s>+~]+/).pop();
        const has = (set) => [...set].some((c) => new RegExp("\\." + c + "(?![\\w-])").test(last));
        const isCard = (layerSel(sel) || /\.layer-card\b/.test(sel)) && has(cardClasses);
        const isPop = has(popClasses);
        if ((isCard || isPop) && !WIDTH_OK.test(value)) fail(PAGE, line, `"${sel}" sets ${prop}: ${value}; a presented surface takes its width from the --layer-* tokens (or --pop-* for a menu), in one place`);
      }
    }
  }
}

// ---- The script: no surface of its own, no browser dialog.
const FORBIDDEN = [
  [/position\s*[:=]\s*["'`]?\s*fixed/, "a fixed position set from script"],
  [/\.style\.zIndex\b|z-index\s*:/, "a z-index set from script"],
  [/createElement\(\s*["'`]dialog/, "a <dialog> of its own"],
  [/\.showModal\(/, "a <dialog> of its own"],
  [/setAttribute\(\s*["'`]role["'`]\s*,\s*["'`](?:alert)?dialog/, "a dialog role of its own"],
  [/aria-modal/, "a modal of its own"],
  [/(?<![\w$.])(?:window\.)?(?:alert|confirm|prompt)\(/, "the browser's own alert, confirm or prompt"],
];
for (const [file, text] of code) {
  // A page is read for its scripts only (codeOf blanks the rest, lines kept).
  codeOf(file, text).split("\n").forEach((l, n) => {
    if (/layer-exempt:/.test(l)) return;
    const bare = l.replace(/\/\/.*$/, "");
    for (const [re, what] of FORBIDDEN) if (re.test(bare)) fail(file, n + 1, `${what}: present it through the blocks (openSheet, layer()), or say why not with a "layer-exempt:" comment on the line`);
  });
}

// ---- Coverage: every presentation site is photographed or explained.
const claimed = new Map();
for (const s of SCREENS) for (const k of (s.sites || []).concat((s.roots || []).map((r) => "root#" + r))) claimed.set(k, s.screen);
const found = sites(ROOT);
const known = new Set(found.map((x) => x.site));
for (const x of found) {
  if (claimed.has(x.site) || NOT_COVERED[x.site]) continue;
  fail(x.file, x.line, `${x.block} (${x.site}) presents something no screen photographs: add a screen to tools/screens/screens.list.mjs, or say why in NOT_COVERED`);
}
for (const k of [...claimed.keys(), ...Object.keys(NOT_COVERED)]) if (!known.has(k)) fail("tools/screens/screens.list.mjs", 1, `"${k}" names a presentation site the code no longer has`);
const ids = new Set();
for (const s of SCREENS) { if (ids.has(s.screen)) fail("tools/screens/screens.list.mjs", 1, `two screens are called "${s.screen}"`); ids.add(s.screen); }

if (problems.length) {
  console.error(`guard: ${problems.length} problem${problems.length === 1 ? "" : "s"}`);
  for (const p of problems) console.error("  " + p);
  process.exit(1);
}
console.log(`guard: ok (${roots.length} layers, ${rules.length} style rules, ${found.length} presentation sites, all photographed or explained)`);
