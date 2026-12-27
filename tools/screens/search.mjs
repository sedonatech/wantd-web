// Search always in reach (SED-1137), played in a real browser against
// made-up data: far down each page, open, type, close, and the very same
// spot again; the ways out; the bar's room in the longest languages. No
// network, no production.
//   node tools/screens/search.mjs [folder for pictures] [1/3]
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { serve } from "./server.mjs";
import { answer, SESSION, photo } from "./fixtures.mjs";

const { port, close } = await serve(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."));
const out = process.argv.slice(2).find((a) => a.includes("/") && !/^\d+\/\d+$/.test(a)); if (out) fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
let bad = 0;
const check = (name, ok, more = "") => { if (!ok) bad += 1; console.log((ok ? "ok   " : "FAIL ") + name + (ok ? "" : "  " + more)); };
const PHONE = { width: 390, height: 844 }, WIDE = { width: 1440, height: 900 };

async function open({ size = PHONE, start = "/feed/", lang = "en", signed = true, dark = false, still = false, fixtures = {} } = {}) {
  const context = await browser.newContext({ viewport: size, locale: "en-GB", colorScheme: dark ? "dark" : "light", hasTouch: size.width < 768, reducedMotion: still ? "reduce" : "no-preference", deviceScaleFactor: 2 });
  const errors = [], asked = [];
  await context.route("**/*", (route) => {
    const req = route.request(), u = req.url();
    if (u.startsWith("https://img.fixture.test/")) return route.fulfill({ status: 200, contentType: "image/svg+xml", body: photo(u) });
    let body = null; try { body = req.postDataJSON(); } catch (e) {}
    if (u.includes("/feed/start/picks")) return route.fulfill({ status: 200, contentType: "application/json", body: '{"done":true,"picks":[]}' });
    if (u.includes("/__api/search")) { asked.push(decodeURIComponent(/q=([^&]*)/.exec(u)[1])); if (u.includes("zzqq")) return route.fulfill({ status: 200, contentType: "application/json", body: '{"items":[]}' }); }
    const a = answer(req.method(), u, fixtures, body);
    if (a) return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(a) });
    if (u.startsWith(`http://127.0.0.1:${port}/`)) return route.continue();
    return route.abort();
  });
  if (signed) await context.addInitScript((s) => localStorage.setItem("wantd.account.v1", JSON.stringify(s)), SESSION);
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`http://127.0.0.1:${port}${start}${start.includes("?") ? "&" : "?"}lang=${lang}`);
  const wait = (ms) => page.waitForTimeout(ms);
  return { page, context, errors, asked, wait,
    pic: (name) => out && page.screenshot({ path: path.join(out, name + ".png") }),
    y: () => page.evaluate(() => Math.round(window.scrollY)),
    down: async (n) => { await page.evaluate((n) => window.scrollTo(0, n), n); await wait(250); },
    /// What stands on the screen: every card with its place.
    seen: () => page.evaluate(() => JSON.stringify([...document.querySelectorAll("main .card")].map((c) => [c.dataset.id, Math.round(c.getBoundingClientRect().top)]).filter((r) => r[1] > -300 && r[1] < innerHeight))),
    isOpen: () => page.evaluate(() => document.getElementById("dock").classList.contains("open")) };
}
// `N/M` plays a share of the scenes, so several runs go side by side.
const [part, parts] = ((process.argv.find((a) => /^\d+\/\d+$/.test(a)) || "1/1").split("/")).map(Number);
const jobs = []; let told = 0; const job = (run) => { if (told++ % parts === part - 1) jobs.push(run); };

for (const [where, size] of [["phone", PHONE], ["wide", WIDE]]) {
  // ---- The feed, far down.
  job(async () => {
    const t = await open({ size }), n = (s) => `${where} feed: ${s}`;
    await t.page.locator("#riverWall .card").first().waitFor(); await t.wait(500);
    await t.down(1e6); await t.wait(400); const y0 = Math.min(3000, await t.y()); await t.down(y0);
    const y = await t.y(), was = await t.seen();
    check(n(`far down (${y})`), y > 500); await t.pic(`${where}-feed-1-closed`);
    const box = await t.page.locator("#searchToggle").boundingBox();
    check(n("the loupe is on the screen, 44 at least"), box && box.width >= 44 && box.height >= 44 && box.x + box.width <= size.width && box.y >= 0 && box.y + box.height <= size.height, JSON.stringify(box));
    await t.page.locator("#searchToggle").click(); await t.wait(700);
    check(n("the field has the cursor"), await t.page.evaluate(() => document.activeElement.id === "q"));
    check(n("the page under it did not move"), await t.y() === y && await t.seen() === was);
    check(n("the way to a member is offered"), await t.page.locator("#memberLink").isVisible()); await t.pic(`${where}-feed-2-open`);
    if (where === "phone") { const m = await t.page.locator("#memberLink").boundingBox(); check(n("in the middle, as in the app"), Math.abs(m.x + m.width / 2 - size.width / 2) <= 1, JSON.stringify(m)); }
    await t.page.keyboard.type("b"); await t.wait(400);
    check(n("one letter asks nothing"), !t.asked.length && await t.page.locator("#hunt").isHidden());
    await t.page.evaluate(() => { for (const w of ["ba", "bag"]) { q.value = w; q.dispatchEvent(new Event("input", { bubbles: true })); } }); await t.page.locator("#huntWall .card").first().waitFor(); await t.wait(500);
    check(n("one question for the word"), t.asked.join() === "bag", t.asked.join());
    check(n("the answer, read from its top, with the Filter"), await t.y() === 0 && await t.page.locator("#hunt #feedFilter").isVisible()); await t.pic(`${where}-feed-3-answer`);
    await t.page.locator("#huntWall .card .photo").first().click(); await t.wait(600);
    await t.page.keyboard.press("Escape"); await t.wait(600);
    check(n("Escape closes the piece, not the search"), await t.isOpen() && await t.page.locator("#huntWall .card").first().isVisible());
    await t.page.locator("#q").fill("zzqq"); await t.page.locator("#huntState .findstores").waitFor({ timeout: 5000 }).catch(() => {}); await t.wait(100);
    check(n("nothing found is said"), (await t.page.locator("#huntState").textContent()).includes("Nothing in the feed")); await t.pic(`${where}-feed-4-nothing`);
    await t.page.locator(where === "phone" ? "#searchToggle" : "#closeQ").click(); await t.wait(700);
    check(n(`closed, the same spot (${await t.y()})`), !(await t.isOpen()) && await t.y() === y && await t.seen() === was);
    check(n("her Filter is back over the river"), await t.page.locator("#river #feedFilter").count() === 1);
    await t.pic(`${where}-feed-5-back`);
    // Every way out of an empty field.
    for (const [way, act] of [["Escape", () => t.page.keyboard.press("Escape")], ["a touch on the page", () => t.page.mouse.click(where === "phone" ? 100 : 400, 300)], ["a scroll", () => t.page.evaluate(() => document.dispatchEvent(new WheelEvent("wheel", { bubbles: true })))]]) {
      await t.page.locator("#searchToggle").click(); await t.wait(150); await act(); await t.wait(600);
      check(n(`${way} closes, same spot, nothing opened`), !(await t.isOpen()) && await t.y() === y && !(await t.page.evaluate(() => location.search.includes("p="))));
    }
    await t.page.locator("#searchToggle").click(); await t.wait(500); await t.page.locator("#memberLink").click(); await t.wait(600);
    check(n("the way to a member opens the sheet"), await t.page.locator("#wSheetPanel input").isVisible() && !(await t.isOpen()));
    check(n("no error"), !t.errors.length, t.errors.join(" | "));
    await t.context.close();
  });
  // ---- Another tab chosen over the answer: the river is found as it was.
  job(async () => {
    const t = await open({ size }), n = (s) => `${where} tabs: ${s}`;
    await t.page.locator("#riverWall .card").first().waitFor(); await t.wait(400);
    await t.down(900); const y = await t.y(), was = await t.seen();
    await t.page.locator("#searchToggle").click(); await t.page.keyboard.type("coat"); await t.page.locator("#huntWall .card").first().waitFor(); await t.wait(300);
    await t.page.evaluate(() => go({ tab: "wishes" })); await t.wait(800);
    check(n("the search left with the page"), !(await t.isOpen()) && await t.page.locator("#hunt").isHidden() && await t.page.locator("#wishes").isVisible());
    await t.page.locator("#tabFeed").click(); await t.wait(800);
    check(n(`back on the feed, the same spot (${await t.y()})`), await t.y() === y && await t.seen() === was);
    // A budget set over the answer: the river below starts from its top.
    await t.page.locator("#searchToggle").click(); await t.page.keyboard.type("coat"); await t.page.locator("#huntWall .card").first().waitFor();
    await t.page.evaluate(() => applyFilter([0, 200], "")); await t.wait(500);
    const dear = await t.page.evaluate(() => search.results.length + ">" + document.querySelectorAll("#huntWall .card").length);
    await t.page.evaluate(() => closeSearch()); await t.wait(600);
    check(n(`a budget reaches the answer and the river (${dear})`), await t.y() === 0 && await t.page.locator("#riverWall .card").count() > 0 && Number(dear.split(">")[0]) > Number(dear.split(">")[1]));
    check(n("no error"), !t.errors.length, t.errors.join(" | "));
    await t.context.close();
  });
  // ---- Her own lists.
  job(async () => {
    const t = await open({ size, start: "/feed/?tab=wishes" }), n = (s) => `${where} wishlist: ${s}`;
    await t.page.locator("#wWall .card").first().waitFor(); await t.wait(400);
    await t.down(200); const y = await t.y(), was = await t.seen();
    await t.page.locator("#searchToggle").click(); await t.wait(600);
    check(n("her lists' own words"), await t.page.locator("#q").getAttribute("placeholder") === "Search your lists" && await t.page.locator("#memberLink").isHidden());
    const find = async (w) => { await t.page.locator("#q").fill(w); await t.wait(120); return t.page.evaluate(() => [...document.querySelectorAll("#huntWall .card")].map((c) => c.dataset.id).sort().join()); };
    check(n("a name"), await find("scarf") === "ME-A8", await find("scarf"));
    check(n("singular for plural, capitals, accents"), await find("SCARFS") === "ME-A8" && await find("polene") === "ME-A2" && await find("Sézane") === "ME-A5");
    check(n("the shop's address, two words"), await find("arket coat") === "ME-A1");
    await find("le"); await t.wait(400);
    const many = await t.page.locator("#huntWall .card").count();
    check(n(`counted (${many})`), await t.page.locator("#huntCount").textContent() === `${many} of your wants`); await t.pic(`${where}-wishlist-answer`);
    await find("zzqq"); check(n("nothing found is said"), await t.page.locator("#huntState").textContent() === "Nothing in your lists for that, yet.");
    check(n("nothing asked of the worker"), !t.asked.length);
    await t.page.keyboard.press("Escape"); await t.wait(600);
    check(n(`closed, the same spot (${await t.y()})`), !(await t.isOpen()) && await t.y() === y && await t.seen() === was);
    check(n("no error"), !t.errors.length, t.errors.join(" | "));
    await t.context.close();
  });
}
// ---- One click is enough, wherever it lands on the round, quick or slow.
for (const [where, size] of [["phone", PHONE], ["wide", WIDE]]) job(async () => {
  const t = await open({ size }); await t.page.locator("#riverWall .card").first().waitFor(); await t.wait(400); await t.down(900);
  const missed = [], stuck = [], b = await t.page.locator("#searchToggle").boundingBox(), y = await t.y();
  for (const delay of [0, 90, 260]) for (const [dx, dy] of [[0.5, 0.5], [0.12, 0.5], [0.88, 0.5], [0.5, 0.1], [0.5, 0.9], [0.22, 0.22], [0.78, 0.78]]) {
    await t.page.mouse.click(b.x + b.width * dx, b.y + b.height * dy, { delay }); await t.wait(520);
    if (!(await t.isOpen())) missed.push([delay, dx, dy].join());
    const c = await t.page.locator(where === "phone" ? "#searchToggle" : "#closeQ").boundingBox();
    await t.page.mouse.click(c.x + c.width / 2, c.y + c.height / 2, { delay }); await t.wait(520);
    if (await t.isOpen()) stuck.push([delay, dx, dy].join());
  }
  check(`${where}: 21 clicks all over the loupe, 21 times open`, !missed.length, missed.join(" ")); check(`${where}: 21 times closed by one click, same spot`, !stuck.length && await t.y() === y, stuck.join(" "));
  await t.context.close();
});
// ---- Friends: a member. A visitor: the feed everywhere but there.
job(async () => {
  const t = await open({ start: "/feed/?tab=friends" });
  await t.page.locator("#fPeople .fcard").first().waitFor(); await t.wait(300); await t.pic("phone-friends");
  await t.page.locator("#searchToggle").click(); await t.wait(500);
  check("friends: the loupe finds a member", await t.page.locator("#wSheetPanel input").isVisible() && await t.page.locator("#searchToggle").getAttribute("aria-label") === "Find someone");
  await t.context.close();
  const v = await open({ start: "/feed/?tab=wishes&bridge=1", signed: false }); await v.wait(900);
  await v.page.locator("#searchToggle").click(); await v.wait(300);
  check("a visitor on Wishlist searches the feed", await v.page.locator("#q").getAttribute("placeholder") === "Search the feed" && !v.errors.length, await v.page.evaluate(() => [meID(), searchPlace(), search.place, dock.className].join("/")) + v.errors.join(" | "));
  await v.context.close();
});
// ---- Room in every language, from the smallest phone.
job(async () => {
  const LANGS = "en ar ca cs da de el es es-419 fi fr he hi hr hu id it ja ko ms nb nl pl pt-BR pt-PT ro ru sk sv th tr uk vi zh-Hans zh-Hant".split(" ");
  const tight = [];
  for (const width of [320, 390, 768]) for (let i = 0; i < LANGS.length; i += 7) await Promise.all(LANGS.slice(i, i + 7).map(async (lang) => {
    const t = await open({ size: { width, height: 700 }, lang, still: true });
    await t.page.locator("#riverWall .card").first().waitFor();
    const r = await t.page.evaluate(async () => {
      const b = (id) => document.getElementById(id).getBoundingClientRect(), p = document.querySelector(".pill").getBoundingClientRect(), c = b("searchToggle");
      const rtl = document.documentElement.dir === "rtl", gap = rtl ? p.left - c.right : c.left - p.right;
      const inside = Math.min(p.left, c.left) >= 0 && Math.max(p.right, c.right) <= innerWidth, words = [...document.querySelectorAll(".pill button span")].map((s) => parseFloat(getComputedStyle(s).fontSize));
      const w0 = p.width; openSearch(); await new Promise((r) => setTimeout(r, 50));
      const f = b("finder"), x = b("searchToggle"), m = b("memberLink");
      return { gap: Math.round(gap), inside, open: f.left >= 0 && f.right <= innerWidth && x.right <= innerWidth + 0.5 && x.left >= -0.5 && f.width > 170, way: m.left >= 0 && m.right <= innerWidth + 0.5, font: Math.min(...words), f: [f.left, f.right, x.left, x.right, m.left, m.right].map(Math.round).join(), over: document.documentElement.scrollWidth > innerWidth };
    });
    if (Math.abs(r.gap - 8) > 1 || !r.inside || !r.open || !r.way || r.over || r.font < 11.5) tight.push(`${lang}@${width} ${JSON.stringify(r)}`);
    if (["ar", "de", "el"].includes(lang)) await t.pic(`lang-${lang}-${width}-open`);
    if (out && ["ar", "de", "el"].includes(lang)) { await t.page.evaluate(() => closeSearch()); await t.wait(50); await t.pic(`lang-${lang}-${width}-closed`); }
    await t.context.close();
  }));
  check("35 languages at 320, 390 and 768: all in the screen", !tight.length, "\n  " + tight.join("\n  "));
});
// ---- The movement, picture by picture, at night too.
if (out) for (const [name, size, dark] of [["phone", PHONE, false], ["phone-night", PHONE, true], ["wide", WIDE, false]]) job(async () => {
  const t = await open({ size, dark }); await t.page.locator("#riverWall .card").first().waitFor(); await t.wait(500); await t.down(700);
  await t.page.evaluate(() => { openSearch(); cancelAnimationFrame(dockAt.raf); });
  for (const o of [0, 0.15, 0.35, 0.5, 0.7, 0.85, 1]) {
    await t.page.evaluate((o) => { dockAt.o = o; paintDock(); document.getAnimations().forEach((a) => { a.pause(); a.currentTime = o * 380; }); }, o);
    await t.page.screenshot({ path: path.join(out, `film-${name}-${String(o * 100).padStart(3, "0")}.png`), clip: size.width < 768 ? { x: 0, y: 690, width: 390, height: 154 } : { x: 460, y: 0, width: 760, height: 110 } });
  }
  await t.context.close();
});
await Promise.all(jobs.map((run) => run().catch((e) => check("a scene broke", false, e.stack))));
await browser.close(); await close();
console.log(bad ? `${bad} FAILED` : "ALL GOOD");
process.exit(bad ? 1 : 0);
