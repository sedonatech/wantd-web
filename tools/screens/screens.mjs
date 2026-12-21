// The screenshot run of the web app: every screen of screens.list.mjs, at
// every size, in light and dark, in English, French and Arabic, through the
// installed Google Chrome (headless), against this worktree served locally
// and fixture data (fixtures.mjs). Writes <out>/web/: the pictures,
// manifest.json, inventory.json, and run.json (what failed, how long).
//
//   node screens.mjs [--only id,id] [--sizes phone,tablet] [--themes light] [--langs en] [--jobs 6]
//   SCREENS_OUT=<dir>   where web/ is written (default tools/screens/out)
//   SCREENS_SITE=<dir>  another copy of the site to photograph (default this worktree),
//                       e.g. `git archive <commit> | tar -x -C <dir>` for a before/after
//
// A picture is the same from run to run (fixed clock, seeded Math.random,
// software raster, the element's own click): two runs differ at most by a
// few levels of antialiasing in scaled photos (4/255 measured).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { serve } from "./server.mjs";
import { answer, photo, SESSION, NOW } from "./fixtures.mjs";
import { SCREENS } from "./screens.list.mjs";
import { inventory } from "./inventory.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
// The site served: this worktree, or another copy of it (SCREENS_SITE), to
// photograph a version before a change beside the version after.
const ROOT = process.env.SCREENS_SITE ? path.resolve(process.env.SCREENS_SITE) : path.resolve(HERE, "../..");
const OUT = path.join(process.env.SCREENS_OUT ? path.resolve(process.env.SCREENS_OUT) : path.join(HERE, "out"), "web");

export const SIZES = { phone: { width: 390, height: 844 }, tablet: { width: 820, height: 1180 }, desktop: { width: 1440, height: 900 } };
export const THEMES = ["light", "dark"];
// The browser's language decides the page's (index.html); a local page also
// takes ?lang=. Both are set, so dates and money follow too.
export const LANGS = { en: "en-GB", fr: "fr-FR", ar: "ar" };

const arg = (name) => { const i = process.argv.indexOf("--" + name); return i > 0 ? process.argv[i + 1] : null; };
const pick = (name, all) => (arg(name) ? arg(name).split(",").filter((x) => all.includes(x)) : all);
const sizes = pick("sizes", Object.keys(SIZES)), themes = pick("themes", THEMES), langs = pick("langs", Object.keys(LANGS));
const only = arg("only") ? arg("only").split(",") : null;
const screens = SCREENS.filter((s) => !only || only.includes(s.screen));
const JOBS = Number(arg("jobs") || process.env.SCREENS_JOBS || 6);

/// What a screen's steps may do, each waiting for its target first.
function helpers(page) {
  const T = 8000;
  const named = (sel) => (e) => { e.message = sel + ": " + e.message; throw e; };
  return {
    wait: (sel) => page.locator(sel).first().waitFor({ state: "visible", timeout: T }).catch(named(sel)),
    waitGone: (sel) => page.locator(sel).first().waitFor({ state: "detached", timeout: T }).catch(() => {}),
    // The element's own click, where it stands: a pointer would first scroll
    // the page to it, a little differently from run to run.
    click: async (sel) => { const l = page.locator(sel).first(); await l.waitFor({ state: "visible", timeout: T }).catch(named(sel)); await l.evaluate((e) => e.click()).catch(named(sel)); },
    fill: async (sel, text) => { const l = page.locator(sel).first(); await l.waitFor({ state: "visible", timeout: T }).catch(named(sel)); await l.fill(text, { timeout: T }).catch(named(sel)); },
    page,
  };
}

/// Still: fonts in, photos decoded, every finite animation and transition
/// done (the sheets rise, the entrance fades in), two frames more.
async function settle(page, extra = 0) {
  await page.waitForTimeout(120 + extra);
  await page.evaluate(async () => {
    const until = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
    await until(document.fonts.ready, 3000);
    // The photos on screen (a lazy one further down never loads, nor needs to).
    const onScreen = (i) => { const r = i.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth; };
    await until(Promise.all([...document.images].filter((i) => !i.complete && onScreen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); }))), 4000);
    const finite = () => document.getAnimations().filter((a) => a.playState === "running" && a.effect && a.effect.getComputedTiming().iterations !== Infinity);
    for (let k = 0; k < 4 && finite().length; k++) await until(Promise.all(finite().map((a) => a.finished.catch(() => {}))), 4000);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
}

/// The photos as JPEG files, painted once by Chrome from fixtures.mjs's
/// drawings: a page decodes them as it would a shop's (the carousel's
/// createImageBitmap reads no SVG).
const photos = new Map();
let painter = null;
function jpegOf(browser, url) {
  if (!photos.has(url)) photos.set(url, (async () => {
    painter = painter || browser.newPage({ viewport: { width: 400, height: 400 } });
    const p = await painter;
    const run = (photos.queue || Promise.resolve()).then(async () => {
      await p.setContent(`<html><body style="margin:0">${photo(url)}</body></html>`);
      return p.screenshot({ type: "jpeg", quality: 90 });
    });
    photos.queue = run.catch(() => {});
    return run;
  })());
  return photos.get(url);
}

async function shoot(browser, port, s, size, theme, lang) {
  const context = await browser.newContext({
    viewport: SIZES[size], deviceScaleFactor: 1, locale: LANGS[lang], colorScheme: theme,
    hasTouch: size !== "desktop", isMobile: false, timezoneId: "Europe/London",
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  const problems = [];
  page.on("pageerror", (e) => problems.push("page error: " + e.message));
  await page.clock.setFixedTime(NOW);
  const opts = s.fixtures || {};
  await context.route("**/*", (route) => {
    const req = route.request(), u = req.url();
    if (u.startsWith("https://img.fixture.test/")) return jpegOf(browser, u).then((body) => route.fulfill({ status: 200, contentType: "image/jpeg", headers: { "Access-Control-Allow-Origin": "*" }, body }));
    let sent = null; try { sent = req.postDataJSON(); } catch (e) {}
    const a = answer(req.method(), u, opts, sent);
    if (a) return route.fulfill({ status: 200, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*" }, body: JSON.stringify(a) });
    if (u.startsWith(`http://127.0.0.1:${port}/`)) return route.continue();
    return route.abort();   // never the network: shops, Google, Apple, the worker
  });
  // The same draw every run: the feed's order, the walls' deal.
  await context.addInitScript(() => { let a = 0x5eed; Math.random = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; });
  if (s.signedIn !== false) await context.addInitScript((session) => { if (!sessionStorage.getItem("screens.seeded")) { sessionStorage.setItem("screens.seeded", "1"); localStorage.setItem("wantd.account.v1", JSON.stringify(session)); } }, SESSION);
  const sep = s.start.includes("?") ? "&" : "?";
  const file = path.join(s.screen, `${size}-${theme}-${lang}.png`);
  try {
    await page.goto(`http://127.0.0.1:${port}${s.start}${sep}lang=${lang}`, { waitUntil: "load" });
    const h = helpers(page);
    if (s.ready) await h.wait(s.ready);
    if (s.open) await s.open(h);
    if (s.target) await h.wait(s.target);
    await settle(page, s.settleMs || 0);
    if (s.target && !s.hold) await h.wait(s.target);
    fs.mkdirSync(path.join(OUT, s.screen), { recursive: true });
    await page.screenshot({ path: path.join(OUT, file) });
    return { ok: true, file, problems };
  } catch (e) {
    // What was on screen when it went wrong, beside the pictures (never in the manifest).
    try { fs.mkdirSync(path.join(OUT, "_failed"), { recursive: true }); await page.screenshot({ path: path.join(OUT, "_failed", `${s.screen}-${size}-${theme}-${lang}.png`) }); } catch (e2) {}
    return { ok: false, error: String(e.message || e).split("\n")[0], problems };
  } finally {
    await context.close();
  }
}

async function main() {
  const t0 = Date.now();
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await serve(ROOT);
  // One way of drawing, every run: software raster, images decoded before
  // they are drawn, no font hinting nor subpixel text, sRGB.
  const browser = await chromium.launch({ channel: "chrome", headless: true, args: [
    "--disable-gpu", "--disable-checker-imaging", "--disable-partial-raster", "--disable-skia-runtime-opts",
    "--disable-lcd-text", "--font-render-hinting=none", "--force-color-profile=srgb", "--disable-threaded-animation", "--hide-scrollbars"] });
  const tasks = [];
  for (const s of screens) for (const size of sizes.filter((z) => !s.sizes || s.sizes.includes(z))) for (const theme of themes) for (const lang of langs) tasks.push({ s, size, theme, lang });
  const manifest = [], failures = [];
  let next = 0, done = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const { s, size, theme, lang } = tasks[next++];
      let r = await shoot(browser, srv.port, s, size, theme, lang);
      if (!r.ok) r = await shoot(browser, srv.port, s, size, theme, lang);   // once more: a slow machine, not a broken screen
      done += 1;
      if (r.ok) manifest.push(Object.assign({ platform: "web", screen: s.screen, title: s.title, kind: s.kind, size, theme, lang, file: r.file }, s.gap ? { gap: s.gap } : {}));
      else failures.push({ screen: s.screen, size, theme, lang, error: r.error, problems: r.problems });
      if (done % 25 === 0 || done === tasks.length) process.stdout.write(`  ${done}/${tasks.length}\n`);
    }
  };
  try { await Promise.all(Array.from({ length: Math.min(JOBS, tasks.length) }, worker)); }
  finally { await browser.close(); await srv.close(); }
  const order = (m) => [SCREENS.findIndex((s) => s.screen === m.screen), sizes.indexOf(m.size), themes.indexOf(m.theme), langs.indexOf(m.lang)];
  manifest.sort((a, b) => { const x = order(a), y = order(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; });
  const inv = inventory(ROOT, SCREENS, new Set(manifest.map((m) => m.screen)));
  fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 1) + "\n");
  fs.writeFileSync(path.join(OUT, "inventory.json"), JSON.stringify(inv, null, 1) + "\n");
  const seconds = Math.round((Date.now() - t0) / 1000);
  fs.writeFileSync(path.join(OUT, "run.json"), JSON.stringify({ seconds, pictures: manifest.length, asked: tasks.length, failures }, null, 1) + "\n");
  const uncovered = inv.filter((x) => !x.covered);
  console.log(`web screens: ${manifest.length}/${tasks.length} pictures in ${seconds}s -> ${OUT}`);
  console.log(`inventory: ${inv.length} presentation sites, ${inv.length - uncovered.length} covered, ${uncovered.length} not covered`);
  for (const f of failures) console.log(`  FAILED ${f.screen} ${f.size}/${f.theme}/${f.lang}: ${f.error}`);
  process.exitCode = failures.length ? 1 : 0;
}
main().catch((e) => { console.error(e); process.exitCode = 2; });
